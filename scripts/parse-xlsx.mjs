import XLSX from "xlsx";
import { writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const wb = XLSX.readFile(join(root, "govtechinternshipprojects2026-2.xlsx"));

const roleSheets = wb.SheetNames.filter((n) => n !== "Instructions");

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const positions = [];
let globalIdx = 0;

for (const sheetName of roleSheets) {
  const ws = wb.Sheets[sheetName];
  const rows = XLSX.utils.sheet_to_json(ws);

  for (const row of rows) {
    globalIdx++;
    const workLocation =
      row["Work Location"] || row["Work Location (FormSG)"] || "";

    positions.push({
      id: `${slugify(sheetName)}-${String(globalIdx).padStart(3, "0")}`,
      role: (row["Role"] || "").trim(),
      roleCategory: sheetName,
      internshipLevel: (row["Internship Level"] || "").trim(),
      internshipPeriod: (row["Internship Period"] || "").trim(),
      division: (row["Division"] || "").trim(),
      projectTitle: (row["Project Title"] || "").trim(),
      projectDescription: (row["Project Description"] || "").trim(),
      learningOutcomes: (
        row["Learning Outcomes from Project"] || ""
      ).trim(),
      prerequisites: (row["Prerequisites"] || "").trim(),
      workLocation: workLocation.trim(),
    });
  }
}

const outPath = join(root, "src", "data", "positions.json");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JSON.stringify(positions, null, 2));
console.log(`Wrote ${positions.length} positions to ${outPath}`);
