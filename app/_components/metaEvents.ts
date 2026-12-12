type Fbq = (
  command: "track",
  event: string,
  params?: Record<string, string>
) => void;

/**
 * Tell Meta an enquiry was saved. Only the course is sent: never pass the
 * person's name, email, phone or message here.
 */
export function trackLead(courseTitle?: string) {
  const { fbq } = window as Window & { fbq?: Fbq };
  // Missing when an ad blocker or the visitor's browser stops the pixel.
  fbq?.("track", "Lead", courseTitle ? { content_name: courseTitle } : undefined);
}
