import type { Category } from "@/types/course";

export const categories: Category[] = [
  {
    id: "s4hana",
    name: "SAP S/4HANA Courses",
    description:
      "The intelligent ERP core: fundamentals, navigation, and migration. Ideal starting point for freshers in Coimbatore and Trichy.",
    icon: "layers",
  },
  {
    id: "finance",
    name: "SAP Financial Accounting Courses",
    description:
      "Financial accounting, controlling, and S/4HANA Finance. Most in-demand module for commerce graduates.",
    icon: "finance",
  },
  {
    id: "logistics",
    name: "SAP Logistics Modules",
    description:
      "Procurement (MM), sales (SD), production, and warehousing configurations with live hands-on sandbox practice.",
    icon: "truck",
  },
  {
    id: "hr",
    name: "SAP Human Capital Courses",
    description: "On-premise HCM and cloud-based SAP SuccessFactors implementation training.",
    icon: "users",
  },
  {
    id: "technical",
    name: "SAP Technical Development Courses",
    description: "ABAP, RAP, Fiori/UI5, and system enhancements for engineering graduates.",
    icon: "code",
  },
  {
    id: "cloud",
    name: "SAP Cloud & Integration Courses",
    description: "SAP BTP, Integration Suite, Ariba, and cloud extensions.",
    icon: "cloud",
  },
  {
    id: "analytics",
    name: "SAP Data & Analytics Courses",
    description: "BW/4HANA, SAP Analytics Cloud, HANA modeling, and Datasphere.",
    icon: "chart",
  },
];
