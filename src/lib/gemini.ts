import type { InternshipPosition, MatchResult, MatchResponse } from "./types";

const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

const BATCH_SIZE = 30;

function buildPrompt(
  resumeText: string,
  positions: { id: string; title: string; description: string; prerequisites: string }[]
): string {
  const positionList = positions
    .map(
      (p) =>
        `ID: ${p.id}\nTitle: ${p.title}\nDescription: ${p.description}\nPrerequisites: ${p.prerequisites}`
    )
    .join("\n---\n");

  return `You are a strict, expert career advisor. Given a candidate's resume and a list of internship positions, score how well the candidate matches each position. Be STRICT and CRITICAL — only give high scores when there is strong, direct evidence of relevant skills and experience.

## Scoring Rubric (1-5) — BE HARSH:
- 5: Exceptional match — candidate has DIRECT, HANDS-ON experience with the SPECIFIC technologies/skills listed in prerequisites AND relevant domain experience. Reserve this for near-perfect fits only.
- 4: Strong match — candidate has most of the required technical skills with demonstrated project experience, but may lack 1-2 prerequisites or domain familiarity.
- 3: Moderate match — candidate has SOME directly relevant skills (at least 2-3 concrete matches) but is missing significant prerequisites. General programming ability alone is NOT enough for a 3.
- 2: Weak match — candidate has only tangential or loosely related skills. Having "willingness to learn" or general academic background without specific technical overlap warrants a 2.
- 1: Poor match — almost no overlap between the candidate's demonstrated skills and the position's requirements. Different field/domain entirely.

## Instructions:
- Score EVERY position listed below
- For each position, identify ONLY specific, concrete skills from the resume that DIRECTLY match the position's prerequisites — no vague or inferred skills
- Be calibrated and STRICT: a typical candidate should score 1-2 on most positions outside their specialization. Only 2-4 positions should score 4+. A score of 5 should be rare.
- Do NOT inflate scores — having a CS degree alone does not make someone a 3+ for every tech role
- matchedSkills must be specific skills EXPLICITLY mentioned in the resume that align with the role (e.g. "Python", "React", "SQL", "Kubernetes") — do NOT infer or assume skills not stated

## Resume:
${resumeText.slice(0, 8000)}

## Positions:
${positionList}

Return a JSON object with this exact structure:
{
  "matches": [
    {
      "positionId": "the-position-id",
      "score": 3,
      "reasoning": "One sentence explaining the match.",
      "matchedSkills": ["skill1", "skill2"]
    }
  ]
}`;
}

async function callGemini(
  prompt: string,
  apiKey: string
): Promise<MatchResult[]> {
  const res = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json",
      },
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Gemini API error: ${res.status} ${err}`);
  }

  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("No response from Gemini");

  const parsed = JSON.parse(text);
  return parsed.matches || [];
}

export async function matchResumeToPositions(
  resumeText: string,
  positions: InternshipPosition[],
  apiKey: string
): Promise<MatchResponse> {
  const summaries = positions.map((p) => ({
    id: p.id,
    title: p.projectTitle,
    description: p.projectDescription.slice(0, 300),
    prerequisites: p.prerequisites.slice(0, 300),
  }));

  // Batch positions
  const batches: typeof summaries[] = [];
  for (let i = 0; i < summaries.length; i += BATCH_SIZE) {
    batches.push(summaries.slice(i, i + BATCH_SIZE));
  }

  // Call Gemini in parallel for each batch
  const batchResults = await Promise.all(
    batches.map((batch) => callGemini(buildPrompt(resumeText, batch), apiKey))
  );

  const allMatches = batchResults.flat();

  return {
    resumeSummary: `Matched ${allMatches.length} positions`,
    matches: allMatches,
  };
}
