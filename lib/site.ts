export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.deetc.in"
).replace(/\/$/, "");

export const SITE_NAME = "DEETC";

export const SITE_DESCRIPTION =
  "DEETC is a lab equipment manufacturer and systems integrator delivering turnkey laboratories, high-end scientific instruments and smart infrastructure for semiconductor, advanced materials, environmental, hydrogen energy, forensic, automation and government applications across India.";

export const SITE_KEYWORDS = [
  "lab equipment manufacturer India",
  "turnkey laboratory solutions",
  "scientific research equipment",
  "semiconductor lab equipment",
  "hydrogen energy testing",
  "forensic laboratory systems",
  "environmental testing equipment",
  "lab automation",
  "smart infrastructure",
  "DEETC",
  "Dee Technocrates & Consultants",
  "Kanpur",
];

export function absoluteUrl(path = "/") {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
