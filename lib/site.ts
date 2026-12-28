/**
 * Site-wide details. Edit this file to change links shown across the site.
 * Leave a value empty ("") to hide the matching link or button.
 */
export const site = {
  name: "Mehdi Shakeri",
  email: "mehdish12@gmail.com",
  location: "Regina, Saskatchewan, Canada",
  linkedin: "https://www.linkedin.com/in/mehdi-shakeri-76666373",
  github: "https://github.com/mehdi-shakeri",
  // e.g. https://scholar.google.com/citations?user=...
  scholar: "",
  // Calendly or Google Calendar appointment link. Until it is set, the meeting
  // button opens an email instead.
  bookingUrl: "",
  // Put the PDF in public/ and write its path here, e.g. "/mehdi-shakeri-cv.pdf".
  // Use a version without your referees' phone numbers and emails.
  cvPdf: "",
};

export const meetingHref =
  site.bookingUrl ||
  `mailto:${site.email}?subject=${encodeURIComponent("Meeting request")}`;
