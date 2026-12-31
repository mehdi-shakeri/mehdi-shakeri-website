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
  // Booking link for students. When it is a Google Calendar or Calendly address,
  // the calendar appears directly on /students. If empty, bookingUrl is used.
  studentBookingUrl: "",
  // Put the PDF in public/ and write its path here, e.g. "/mehdi-shakeri-cv.pdf".
  // Use a version without your referees' phone numbers and emails.
  cvPdf: "",
};

export const meetingHref =
  site.bookingUrl ||
  `mailto:${site.email}?subject=${encodeURIComponent("Meeting request")}`;

export const studentBookingUrl = site.studentBookingUrl || site.bookingUrl;

const studentEmailTemplate = `Hello Mehdi,

My name:
Course or project:
What I need help with:
Three times that work for me:

Thank you`;

/** Opens an email that students only need to fill in. */
export const studentEmailHref = `mailto:${site.email}?subject=${encodeURIComponent(
  "Student meeting request",
)}&body=${encodeURIComponent(studentEmailTemplate.replaceAll("\n", "\r\n"))}`;

/**
 * Address for showing a booking calendar inside the page, or null when the
 * service does not allow it (short calendar.app.google links, for example).
 */
export function bookingEmbedUrl(address: string): string | null {
  if (!URL.canParse(address)) return null;
  const url = new URL(address);
  if (
    url.hostname === "calendar.google.com" &&
    url.pathname.includes("/appointments/")
  ) {
    url.searchParams.set("gv", "true");
    return url.href;
  }
  return url.hostname === "calendly.com" ? url.href : null;
}
