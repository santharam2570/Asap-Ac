/** City-specific SEO matrix for indexable course landing pages. */

export type CourseCityId = "coimbatore" | "trichy";

export interface CourseCitySeo {
  slug: string;
  city: CourseCityId;
  /** Meta title — keep ≤ 60 characters (served as absolute `<title>`). */
  title: string;
  /** Meta description — target 145–160 characters. */
  description: string;
  /** Primary H1 on the page. */
  h1: string;
}

export const courseCitySeoEntries: CourseCitySeo[] = [
  {
    slug: "sap-fico",
    city: "coimbatore",
    title: "SAP FICO Course in Coimbatore | Live S/4HANA Finance",
    description:
      "Master SAP S/4HANA Finance in Peelamedu, Coimbatore. 100% placement support, live server sandbox, real-world ledger integration. Book demo session!",
    h1: "SAP FICO Training in Coimbatore",
  },
  {
    slug: "sap-fico",
    city: "trichy",
    title: "SAP FICO Course in Trichy | S/4HANA Finance Training",
    description:
      "Certified SAP FICO training in Cantonment, Trichy. Gain hands-on GL, AP/AR, Asset Accounting & Controlling expertise. Real industrial project scenarios.",
    h1: "SAP FICO Training in Trichy",
  },
  {
    slug: "sap-mm",
    city: "coimbatore",
    title: "SAP MM Course in Coimbatore | S/4HANA Sourcing & Proc",
    description:
      "Master SAP MM & S/4HANA Sourcing & Procurement in Coimbatore. Hands-on inventory, MRP & vendor evaluation training for manufacturing engineers. Enroll now!",
    h1: "SAP MM Training in Coimbatore",
  },
  {
    slug: "sap-mm",
    city: "trichy",
    title: "SAP MM Course in Trichy | Procurement & Inventory Hub",
    description:
      "Industry-aligned SAP MM training in Cantonment, Trichy. Practical purchase order workflows, stock transfers, and BHEL vendor-side logistics. Join a demo!",
    h1: "SAP MM Training in Trichy",
  },
  {
    slug: "sap-sd",
    city: "coimbatore",
    title: "SAP SD Course in Coimbatore | Order-to-Cash Training",
    description:
      "Best SAP SD training in Peelamedu, Coimbatore. Master Pricing, Shipping, Billing & GST compliance on SAP S/4HANA. Real-time discrete manufacturing cases.",
    h1: "SAP SD Training in Coimbatore",
  },
  {
    slug: "sap-sd",
    city: "trichy",
    title: "SAP SD Course in Trichy | S/4HANA Sales & Distribution",
    description:
      "Professional SAP SD course in Trichy. End-to-end Order-to-Cash (O2C) implementation, enterprise structures & sales logistics. 100% placement support.",
    h1: "SAP SD Training in Trichy",
  },
  {
    slug: "sap-abap",
    city: "coimbatore",
    title: "SAP ABAP on HANA & RAP Course in Coimbatore",
    description:
      "Learn SAP ABAP on HANA, CDS Views & RAP in Coimbatore. Transform into an enterprise developer with real-time enterprise debugging. Book free demo!",
    h1: "SAP ABAP & RAP Training in Coimbatore",
  },
  {
    slug: "sap-abap",
    city: "trichy",
    title: "SAP ABAP & RAP Course in Trichy | Modern Core ABAP",
    description:
      "Industry-vetted SAP ABAP on HANA & RESTful Application Programming in Trichy. Clean core coding, OData services, CDS models. Free sandbox access!",
    h1: "SAP ABAP & RAP Training in Trichy",
  },
  {
    slug: "sap-successfactors",
    city: "coimbatore",
    title: "SAP SuccessFactors Course in Coimbatore | Cloud HCM",
    description:
      "Master SAP SuccessFactors Employee Central, PMGM & Recruiting in Peelamedu, Coimbatore. Cloud HCM implementation training with live tenant exposure.",
    h1: "SAP SuccessFactors Training in Coimbatore",
  },
  {
    slug: "sap-successfactors",
    city: "trichy",
    title: "SAP SuccessFactors Course in Trichy | Cloud HR Tech",
    description:
      "Enterprise SAP SuccessFactors Cloud HCM training in Cantonment, Trichy. Modernize global payroll, onboarding & workforce analytics. 100% placement drive.",
    h1: "SAP SuccessFactors Training in Trichy",
  },
  {
    slug: "sap-btp",
    city: "coimbatore",
    title: "SAP BTP Course in Coimbatore | Cloud Extension & Int",
    description:
      "Advanced SAP BTP Training in Coimbatore. Hands-on Cloud Foundry, SAP Integration Suite, CAPM, and enterprise side-by-side extensions. Live demo ready!",
    h1: "SAP BTP Training in Coimbatore",
  },
  {
    slug: "sap-btp",
    city: "trichy",
    title: "SAP BTP Training in Trichy | SAP Cloud Platform Hub",
    description:
      "Master SAP BTP Integration Suite & Extension Suite in Trichy. Cloud migration, OData, API Management & AI core foundations. Enterprise mentor-led.",
    h1: "SAP BTP Training in Trichy",
  },
];

const seoByKey = new Map<string, CourseCitySeo>(
  courseCitySeoEntries.map((entry) => [`${entry.slug}/${entry.city}`, entry]),
);

export function getCourseCitySeo(slug: string, city: string): CourseCitySeo | undefined {
  return seoByKey.get(`${slug}/${city}`);
}

/** All city landing pages for a course slug (empty if none). */
export function getCourseCitySeoList(slug: string): CourseCitySeo[] {
  return courseCitySeoEntries.filter((entry) => entry.slug === slug);
}

export function isCourseCityId(value: string): value is CourseCityId {
  return value === "coimbatore" || value === "trichy";
}
