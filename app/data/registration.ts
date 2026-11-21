import { courses, type Course } from "./coursedata";

export const REGISTRATION_FORM_URL =
  "https://onlineportal.lumaxacademy.com.sg/registration-form";

export type RegistrableCourse = Course &
  ({ registrationCode: string } | { registrationUrl: string });

export function registrationFormUrl(code?: string | null) {
  if (!code) return REGISTRATION_FORM_URL;
  return `${REGISTRATION_FORM_URL}?full_certification=${encodeURIComponent(code)}`;
}

export function courseRegistrationUrl(course: Pick<Course, "registrationCode" | "registrationUrl">) {
  if (course.registrationUrl) return course.registrationUrl;
  if (course.registrationCode) return registrationFormUrl(course.registrationCode);
  return null;
}

export function registrationFormUrlForCourse(courseId: string) {
  const course = courses.find((item) => item.id === courseId);
  return course ? courseRegistrationUrl(course) : null;
}

export const registrableCourses: RegistrableCourse[] = courses.filter(
  (course): course is RegistrableCourse =>
    Boolean(course.registrationCode || course.registrationUrl)
);
