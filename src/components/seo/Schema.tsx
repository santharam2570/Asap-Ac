import mark from "@/assets/brand/logo-mark.png";
import { branches, siteConfig, type Branch } from "@/config/site";
import { type SelectedBranchId } from "@/lib/branch";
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

const branchGeo: Record<string, { lat: number; lng: number; closes: string; street: string; postal: string }> = {
  coimbatore: {
    lat: 11.0254,
    lng: 77.0042,
    closes: "19:30",
    street: "Door No 385/A6, Jayem Arcade, Kamarajar Rd, Opp. RHR Hotel, Peelamedu",
    postal: "641004",
  },
  trichy: {
    lat: 10.7905,
    lng: 78.7047,
    closes: "20:00",
    street: "New Street, 6/75E, Williams Rd, Othakadai, Cantonment",
    postal: "620001",
  },
};

function localBusinessNode(branch: Branch) {
  const geo = branchGeo[branch.id];
  return {
    "@type": "LocalBusiness",
    name: `ASAP Academy - ${branch.name} Branch`,
    image: `${siteUrl}/icon.png`,
    "@id": `${siteUrl}/#${branch.id}`,
    url: `${siteUrl}/`,
    telephone: schemaPhone(branch.phone),
    address: postalAddress(geo?.street ?? branch.addressLines.join(", "), branch.city, geo?.postal ?? ""),
    geo: geo
      ? {
          "@type": "GeoCoordinates",
          latitude: geo.lat,
          longitude: geo.lng,
        }
      : undefined,
    openingHoursSpecification: openingHours(geo?.closes ?? "20:00"),
  };
}

/** EducationalOrganization + LocalBusiness for the selected branch only (or org-only in common mode). */
export function organizationGraph(branchId: SelectedBranchId = null) {
  const orgAddress =
    branchId === "trichy"
      ? postalAddress("New Street, 6/75E, Williams Rd, Othakadai, Cantonment", "Tiruchirappalli", "620001")
      : branchId === "coimbatore"
        ? postalAddress("Door No 385/A6, Jayem Arcade, Kamarajar Rd, Peelamedu", "Coimbatore", "641004")
        : {
            "@type": "PostalAddress",
            addressRegion: "Tamil Nadu",
            addressCountry: "IN",
          };

  const graph: object[] = [
    {
      "@type": "EducationalOrganization",
      "@id": `${siteUrl}/#organization`,
      name: siteConfig.name,
      url: `${siteUrl}/`,
      logo: absoluteUrl(mark.src),
      sameAs: Object.values(siteConfig.social),
      telephone: schemaPhone(siteConfig.contact.phone),
      address: orgAddress,
    },
  ];

  if (branchId) {
    const branch = branches.find((b) => b.id === branchId);
    if (branch) graph.push(localBusinessNode(branch));
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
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
            name: "ASAP Academy",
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

/** Sitewide organization schema. Branch LocalBusiness only when a branch is selected. */
export function OrganizationSchema({ branchId = null }: { branchId?: SelectedBranchId }) {
  return <JsonLd data={organizationGraph(branchId)} />;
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
