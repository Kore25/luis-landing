// Language-independent profile data. Translated copy lives in app/[lang]/dictionaries.

export const profile = {
  name: "Luis Carlos De La Torre Flores",
  shortName: "Luis De La Torre",
  initials: "LT",
  currentRole: "Software Engineer III · Wizeline",
  email: "me@ldelatorre.com",
  // Set these to a full URL to show them in the contact section; null hides the row.
  linkedin: "https://www.linkedin.com/in/luis-carlos-de-la-torre-flores-7303b3b0/" as string | null,
  github: null as string | null,
  // Put the PDF in /public with this name. Use a public version without your home address and phone.
  cvUrl: "/cv.pdf",
  cvFileName: "Luis-De-La-Torre-CV.pdf",
  // Put a square photo in /public (e.g. /luis.jpg) and set the path here; null shows initials.
  photo: "/luis.jpg" as string | null,
  companies: ["Wizeline", "Azenta", "Realtor", "Banco Azteca", "Herbalife", "Paystand", "Clip"],
};

/** URL-safe id part for a company name, e.g. "Banco Azteca" -> "banco-azteca". */
export function slug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
