import mark from "@/assets/brand/logo-mark.png";
import { branches, siteConfig, type Branch } from "@/config/site";
import type { Course } from "@/types/course";

const siteUrl = siteConfig.url.replace(/\/$/, "");

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

function absoluteUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/** "+91 83002 80860" → "+91-8300280860" */
function schemaPhone(display: string) {
  const digits = display.replace(/\D/g, "");
  if (digits.startsWith("91") && digits.length === 12) return `+91-${digits.slice(2)}`;
  return display;
}

function postalAddress(streetAddress: string, locality: string, postalCode: string) {
  return {
    "@type": "PostalAddress",
    streetAddress,
    addressLocality: locality,
    addressRegion: "Tamil Nadu",
    postalCode,
    addressCountry: "IN",
  };
}

function openingHours(closes: string) {
  return {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: WEEKDAYS,
    opens: "09:00",
    closes,
  };
}

const coimbatore = branches.find((b) => b.id === "coimbatore");
const trichy = branches.find((b) => b.id === "trichy");

/** EducationalOrganization + both branch LocalBusiness entries. */
export function organizationGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": `${siteUrl}/#organization`,
        name: siteConfig.name,
        url: `${siteUrl}/`,
        logo: absoluteUrl(mark.src),
        sameAs: Object.values(siteConfig.social),
        address: postalAddress(
          "Door No 385/A6, Jayem Arcade, Kamarajar Rd, Peelamedu",
          "Coimbatore",
          "641004",
        ),
      },
      {
        "@type": "LocalBusiness",
        name: "ASAP Academy - Coimbatore Branch",
        image: `${siteUrl}/icon.png`,
        "@id": `${siteUrl}/#coimbatore`,
        url: `${siteUrl}/`,
        telephone: schemaPhone(coimbatore?.phone ?? "+91 83002 80860"),
        address: postalAddress(
          "Door No 385/A6, Jayem Arcade, Kamarajar Rd, Opp. RHR Hotel, Peelamedu",
          "Coimbatore",
          "641004",
        ),
        geo: {
          "@type": "GeoCoordinates",
          latitude: 11.0254,
          longitude: 77.0042,
        },
        openingHoursSpecification: openingHours("19:30"),
      },
      {
        "@type": "LocalBusiness",
        name: "ASAP Academy - Trichy Branch",
        image: `${siteUrl}/icon.png`,
        "@id": `${siteUrl}/#trichy`,
        url: `${siteUrl}/`,
        telephone: schemaPhone(trichy?.phone ?? "+91 99527 73417"),
        address: postalAddress(
          "New Street, 6/75E, Williams Rd, Othakadai, Cantonment",
          "Tiruchirappalli",
          "620001",
        ),
        geo: {
          "@type": "GeoCoordinates",
          latitude: 10.7905,
          longitude: 78.7047,
        },
        openingHoursSpecification: openingHours("20:00"),
      },
    ],
  };
}

export function courseSchema(
  course: Course,
  overrides?: {
    name?: string;
    description?: string;
    path?: string;
    location?: Branch;
  },
) {
  const trainingName = `${course.title.replace(/\s+(course|training)$/i, "").trim()} Training`;
  const path = overrides?.path ?? `/courses/${course.slug}`;
  const branch = overrides?.location;

  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: overrides?.name ?? trainingName,
    description: overrides?.description ?? course.description,
    url: `${siteUrl}${path}`,
    provider: {
      "@type": "EducationalOrganization",
      name: siteConfig.name,
      sameAs: `${siteUrl}/`,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: ["Blended", "Online", "Onsite"],
      location: branch
        ? {
            "@type": "Place",
            name: `ASAP Academy ${branch.name} Branch`,
            address: {
              "@type": "PostalAddress",
              streetAddress: branch.addressLines.join(", "),
              addressLocality: branch.city,
              addressRegion: "Tamil Nadu",
              addressCountry: "IN",
            },
          }
        : {
            "@type": "Place",
            name: "ASAP Academy Coimbatore & Trichy Branches",
          },
    },
  };
}

export function faqPageSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Sitewide organization and branch schema. Rendered from the root layout. */
export function OrganizationSchema() {
  return <JsonLd data={organizationGraph()} />;
}

export function CourseSchema({
  course,
  name,
  description,
  path,
  location,
}: {
  course: Course;
  name?: string;
  description?: string;
  path?: string;
  location?: Branch;
}) {
  return <JsonLd data={courseSchema(course, { name, description, path, location })} />;
}

export function FaqSchema({ items }: { items: { q: string; a: string }[] }) {
  return <JsonLd data={faqPageSchema(items)} />;
}
