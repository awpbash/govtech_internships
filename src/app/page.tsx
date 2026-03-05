import positions from "@/data/positions.json";
import { PositionExplorer } from "@/components/position-explorer";
import type { InternshipPosition } from "@/lib/types";

const typedPositions = positions as InternshipPosition[];

function getUniqueValues(key: keyof InternshipPosition): string[] {
  const values = new Set(
    typedPositions.map((p) => p[key] as string).filter(Boolean)
  );
  return Array.from(values).sort();
}

export default function Home() {
  const filterOptions = {
    roleCategories: getUniqueValues("roleCategory"),
    internshipLevels: getUniqueValues("internshipLevel"),
    internshipPeriods: getUniqueValues("internshipPeriod"),
    divisions: getUniqueValues("division"),
    workLocations: getUniqueValues("workLocation"),
  };

  return (
    <PositionExplorer
      positions={typedPositions}
      filterOptions={filterOptions}
    />
  );
}
