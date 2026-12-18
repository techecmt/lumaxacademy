export type Course = {
  id: string;
  title: string;
  image: string;
  targetAudience: string[];
  moduleCount: number;
  hours: string;
  featured: boolean;
  /** Portal full-certification code. Opens the online registration form when set. */
  registrationCode?: string;
  /** Direct registration form URL. Used when the course is not on the student portal form. */
  registrationUrl?: string;
};

export const courses: Course[] = [
  {
    id: "advanced-certificate-in-nursing-aide",
    title: "Advanced Certificate in Nursing Aide",
    image:
      "/course_featureimage/Advanced Certificate in Nursing Aide.png",
    targetAudience: [
      "healthcare support professionals",
      "Caregivers",
      "Healthcare support staff",
    ],
    moduleCount: 3,
    hours: "36 Hours",
    featured: true,
    registrationCode: "ACNA",
  },
  {
    id: "advanced-certificate-in-professional-caregiving",
    title: "Advanced Certificate in Professional Caregiving (Elderly, Autism & Child Care)",
    image:
      "/course_featureimage/Advanced Certificate in Professional Caregiving.png",
    targetAudience: [
      "healthcare support professionals",
      "Caregivers",
      "Healthcare support staff",
    ],
    moduleCount: 3,
    hours: "36 Hours",
    featured: true,
    registrationCode: "ACPC",
  },
  {
    id: "hospital-healthcare-administration",
    title: "Advanced Certificate in Hospital & Healthcare Administration",
    image:
      "/course_featureimage/Advanced Certificate in Hospital & Healthcare Administration.jpg",
    targetAudience: [
      "Hospital administrator assistants",
      "Healthcare operations staff",
      "Patient service coordinators",
      "Clinic front office teams",
    ],
    moduleCount: 3,
    hours: "36 Hours",
    featured: true,
    registrationCode: "ACHHA",
  },
  {
    id: "barista-arts",
    title: "Certificate in Barista Arts",
    image: "/course_featureimage/Certficate in Barista.jpg",
    targetAudience: [
      "Aspiring baristas",
      "Cafe service crew",
      "Coffee shop crew",
      "Food and beverage beginners",
    ],
    moduleCount: 3,
    hours: "36 Hours",
    featured: true,
    registrationCode: "CBA",
  },
  {
    id: "advanced-certificate-in-air-conditioning-installation-maintenance",
    title:
      "Advanced Certificate in Air-Conditioning Installation & Maintenance (Residential & Commercial)",
    image: "/heroimages/adv_certificate_aircon.png",
    targetAudience: [
      "Aspiring HVAC technicians",
      "Facilities and building maintenance staff",
      "Aircon servicing technicians upgrading skills",
      "Career switchers into M&E and building services",
    ],
    moduleCount: 3,
    hours: "36 Hours",
    featured: true,
    registrationUrl:
      "https://form.jotform.com/Edusphere2025/lumax-academy-course-registration",
  },
  {
    id: "certificate-in-beauty-hair-cosmetics",
    title: "Certificate in Beauty, Hair & Cosmetics",
    image: "/heroimages/salon_beauty_hero.png",
    targetAudience: [
      "Aspiring beauty therapists and makeup artists",
      "Aspiring hairstylists and salon assistants",
      "Beginners entering the beauty industry",
    ],
    moduleCount: 3,
    hours: "36 Hours",
    featured: true,
    registrationUrl:
      "https://form.jotform.com/Edusphere2025/lumax-academy-course-registration",
  },
  {
    id: "certificate-in-building-electrical-installation-wiring",
    title: "Certificate in Building Electrical Installation & Wiring",
    image: "/heroimages/electrical_hero.png",
    targetAudience: [
      "Building and facilities maintenance staff",
      "Workers with some electrical experience",
      "Career switchers into M&E and building services",
    ],
    moduleCount: 1,
    hours: "15 Hours",
    featured: true,
    registrationUrl:
      "https://form.jotform.com/Edusphere2025/lumax-academy-course-registration",
  },
];

export const featuredCourses = courses.filter((course) => course.featured);
export const allCourses = courses;
