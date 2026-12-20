import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Returns age as "7 yrs", "7+ yrs", "8 yrs" etc.
 * "+" is added only when the child is within 4 months of their next birthday.
 */
export function formatAge(dob: string | null | undefined, suffix = " yrs"): string {
  if (!dob) return "—";
  const birth = new Date(dob);
  const now = new Date();

  // Check whether this year's birthday has already occurred
  const birthdayThisYear = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
  const birthdayPassed = now >= birthdayThisYear;

  // Completed years
  const years = now.getFullYear() - birth.getFullYear() - (birthdayPassed ? 0 : 1);

  // Next upcoming birthday
  const nextBirthday = birthdayPassed
    ? new Date(now.getFullYear() + 1, birth.getMonth(), birth.getDate())
    : birthdayThisYear;

  // Show "+" only when within 4 months of next birthday
  const fourMonthsBefore = new Date(nextBirthday);
  fourMonthsBefore.setMonth(fourMonthsBefore.getMonth() - 4);
  const showPlus = now >= fourMonthsBefore;

  return `${years}${showPlus ? "+" : ""}${suffix}`;
}

const TERM_ORDER: Record<string, number> = {
  christmas: 0,
  lent: 1,
  trinity: 2,
};

/** Sort school terms by session and the academic sequence Christmas → Lent → Trinity. */
export function sortTermsChronologically<T extends { name?: string | null; academic_year?: string | null }>(terms: T[]): T[] {
  return [...terms].sort((a, b) => {
    const yearA = Number.parseInt(String(a.academic_year || "").split("/")[0], 10) || 0;
    const yearB = Number.parseInt(String(b.academic_year || "").split("/")[0], 10) || 0;
    if (yearA !== yearB) return yearA - yearB;
    const nameA = String(a.name || "").toLowerCase();
    const nameB = String(b.name || "").toLowerCase();
    const rankA = Object.entries(TERM_ORDER).find(([term]) => nameA.includes(term))?.[1] ?? 99;
    const rankB = Object.entries(TERM_ORDER).find(([term]) => nameB.includes(term))?.[1] ?? 99;
    return rankA - rankB;
  });
}

export function getClassReportMode(className?: string | null, storedFormat?: string | null): "comment" | "hybrid" | "score" {
  const name = String(className || "").trim().toUpperCase();
  if (name === "EXPLORERS" || name === "MAGNIFICENT") return "comment";
  if (name === "DISCOVERERS" || name === "NOBLE") return "hybrid";
  return storedFormat === "comment" || storedFormat === "hybrid" ? storedFormat : "score";
}
