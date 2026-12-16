import type { IconKey } from "@/components/ui/Icon";
import { areaPhrase, locationPhrase, type SelectedBranchId } from "@/lib/branch";

// TODO(client): replace sample stats and testimonials with real figures.
export const stats = [
  { value: "24+", label: "SAP courses" },
  { value: "5,000+", label: "Learners trained" },
  { value: "92%", label: "Placement assistance success" },
  { value: "15+", label: "Years of trainer experience" },
];

const featuresBase: { icon: IconKey; title: string; description: string }[] = [
  {
    icon: "award",
    title: "Certified SAP Trainers",
    description:
      "Learn from working implementation consultants with 10–15+ years of real project experience across Tamil Nadu corporate networks.",
  },
  {
    icon: "monitor",
    title: "Live S/4HANA Access",
    description:
      "Practice every configuration on a real enterprise SAP server with 24×7 sandbox access during your course duration.",
  },
  {
    icon: "project",
    title: "Real-time Projects",
    description: "Work on end-to-end implementation scenarios that mirror what you'll do on the job.",
  },
  {
    icon: "briefcase",
    title: "Placement Support",
    description:
      "Resume building, mock technical interviews, and direct interview referrals to our hiring partner network in Tamil Nadu.",
  },
  {
    icon: "calendar",
    title: "Flexible Batches",
    description: "Weekday, weekend and fast-track batches, online or in our classroom.",
  },
  {
    icon: "headset",
    title: "Lifetime Support",
    description: "Recorded sessions, study material and doubt clearing even after you finish.",
  },
];

export function getFeatures(branchId: SelectedBranchId = null) {
  const place = locationPhrase(branchId);
  return featuresBase.map((f) =>
    f.icon === "award"
      ? {
          ...f,
          description: branchId
            ? `Learn from working implementation consultants with 10–15+ years of real project experience across ${place} corporate networks.`
            : f.description,
        }
      : f,
  );
}

/** @deprecated Prefer getFeatures(branchId) for branch-aware copy. */
export const features = getFeatures(null);

export function getJourney(branchId: SelectedBranchId = null) {
  return [
    {
      step: "01",
      title: "Free Counselling",
      description: `Visit ${areaPhrase(branchId)} or speak with an SAP mentor to pick the right module.`,
    },
    {
      step: "02",
      title: "Live Training",
      description:
        "Attend instructor-led offline or online sessions with hands-on practice on a live SAP server.",
    },
    {
      step: "03",
      title: "Project & Certification",
      description: "Complete a real-time project and prepare for SAP global certification.",
    },
    { step: "04", title: "Get Placed", description: "Mock interviews, resume polish and referrals to land your SAP role." },
  ];
}

/** @deprecated Prefer getJourney(branchId). */
export const journey = getJourney(null);

export function getWhyAsap(branchId: SelectedBranchId = null) {
  const place = locationPhrase(branchId);
  return [
    {
      step: "01",
      title: "10-15+ Years Experienced SAP Consultants",
      description: branchId
        ? `Learn directly from working implementation leads who bring real corporate project scenarios into classroom and online sessions in ${place}.`
        : "Learn directly from working implementation leads who bring real corporate project scenarios into classroom and online sessions.",
    },
    {
      step: "02",
      title: "24/7 Live S/4HANA Sandbox Access",
      description:
        "Practice every financial configuration, procurement workflow, and custom ABAP program on a live enterprise SAP server.",
    },
    {
      step: "03",
      title: "Real-Time Implementation Projects",
      description: "Work on realistic end-to-end projects that mirror actual MNC client deployments.",
    },
    {
      step: "04",
      title: "End-to-End Placement Assistance",
      description:
        "Resume polish, mock technical interviews, and direct referrals to top hiring partners across Tamil Nadu and IT hubs.",
    },
  ];
}

/** @deprecated Prefer getWhyAsap(branchId). */
export const whyAsap = getWhyAsap(null);
export const testimonials = [
  {
    name: "Priya Ramesh",
    role: "SAP FICO Consultant",
    course: "SAP FICO",
    quote:
      "Coming from a B.Com background, I was nervous about SAP. The trainers explained every configuration with real business examples. I cleared my interview within a month of finishing.",
  },
  {
    name: "Karthik Subramanian",
    role: "ABAP Developer",
    course: "SAP ABAP",
    quote:
      "The hands-on assignments and live server access made all the difference. The RAP and CDS sessions gave me an edge in S/4HANA project interviews.",
  },
  {
    name: "Divya Narayanan",
    role: "SuccessFactors Consultant",
    course: "SAP SuccessFactors",
    quote:
      "Flexible weekend batches let me upskill while working in HR. The Employee Central project was exactly what my current client uses.",
  },
];

export const faqs = [
  {
    q: "I'm a fresher. Which SAP course should I choose?",
    a: "It depends on your background. Commerce graduates usually do well in FICO, engineering graduates in MM, PP or ABAP, and HR/MBA graduates in HCM or SuccessFactors. Book a free counselling session and we'll recommend the best fit.",
  },
  {
    q: "Do you provide SAP server access?",
    a: "Yes. Every learner gets access to a live SAP S/4HANA system for hands-on practice throughout the course.",
  },
  {
    q: "Are classes online or offline?",
    a: "Both. You can join live online classes from anywhere or attend classroom sessions. All sessions are recorded for revision.",
  },
  {
    q: "Will I get a certificate?",
    a: "You receive an ASAP Academy course completion certificate, and we also prepare you for the official SAP global certification exam.",
  },
  {
    q: "Do you offer placement assistance?",
    a: "Yes. We provide resume preparation, mock interviews, interview question banks and referrals to our network of hiring partners.",
  },
  {
    q: "Can I attend a demo class before enrolling?",
    a: "Absolutely. Fill in the enquiry form or call us to book a free demo session with the trainer.",
  },
];
