import { branches, siteConfig, type Branch } from "@/config/site";

export const BRANCH_COOKIE = "asap-branch";

export type BranchId = "trichy" | "coimbatore";
export type SelectedBranchId = BranchId | null;

export const BRANCH_IDS: BranchId[] = ["trichy", "coimbatore"];

export const branchLabels: Record<BranchId, string> = {
  trichy: "Trichy",
  coimbatore: "Coimbatore",
};

export function isBranchId(value: string | undefined | null): value is BranchId {
  return value === "trichy" || value === "coimbatore";
}

export function parseBranchId(value: string | undefined | null): SelectedBranchId {
  return isBranchId(value) ? value : null;
}

export function getBranch(id: BranchId): Branch {
  const branch = branches.find((b) => b.id === id);
  if (!branch) throw new Error(`Unknown branch: ${id}`);
  return branch;
}

export function getBranchOrNull(id: SelectedBranchId): Branch | null {
  return id ? getBranch(id) : null;
}

/** Branches to render in lists/maps. Empty when no selection (common mode). */
export function getVisibleBranches(id: SelectedBranchId): Branch[] {
  return id ? [getBranch(id)] : [];
}

export function whatsappHrefFor(branch: Branch): string {
  return `https://wa.me/${branch.phoneHref.replace(/\D/g, "")}`;
}

export function contactForBranch(id: SelectedBranchId) {
  if (!id) {
    return {
      phone: siteConfig.contact.phone as string | null,
      phoneHref: siteConfig.contact.phoneHref as string | null,
      whatsappHref: `https://wa.me/${siteConfig.contact.phoneHref.replace(/\D/g, "")}` as string | null,
      email: siteConfig.contact.email,
    };
  }
  const branch = getBranch(id);
  return {
    phone: branch.phone,
    phoneHref: branch.phoneHref,
    whatsappHref: whatsappHrefFor(branch),
    email: siteConfig.contact.email,
  };
}

export function branchShortName(id: BranchId): string {
  return branchLabels[id];
}

export function locationPhrase(id: SelectedBranchId): string {
  if (!id) return "Tamil Nadu";
  return branchLabels[id];
}

export function locationPhraseLong(id: SelectedBranchId): string {
  if (!id) return "Tamil Nadu";
  if (id === "trichy") return "Tiruchirappalli (Trichy)";
  return "Coimbatore";
}

export function areaPhrase(id: SelectedBranchId): string {
  if (!id) return "our training centres";
  if (id === "trichy") return "our Trichy (Cantonment) branch";
  return "our Coimbatore (Peelamedu) branch";
}

/** Short centre label without the leading "our ". */
export function centreLabel(id: SelectedBranchId): string {
  if (!id) return "our training centres";
  if (id === "trichy") return "Trichy (Cantonment)";
  return "Coimbatore (Peelamedu)";
}

export function siteDescription(id: SelectedBranchId): string {
  if (!id) {
    return "ASAP Academy offers industry-focused SAP training: FICO, MM, SD, ABAP, S/4HANA, SuccessFactors, BTP and more. Learn from certified consultants with live projects and placement support.";
  }
  const place = locationPhraseLong(id);
  return `ASAP Academy offers industry-focused SAP training in ${place}: FICO, MM, SD, ABAP, S/4HANA, SuccessFactors, BTP and more. Learn from certified consultants with live projects and placement support.`;
}

export function siteKeywords(id: SelectedBranchId): string[] {
  const base = [
    "SAP training",
    "SAP course",
    "SAP FICO training",
    "SAP MM training",
    "SAP SD training",
    "SAP ABAP training",
    "SAP S/4HANA course",
    "SuccessFactors training",
    "SAP BTP training",
  ];
  if (!id) return [...base, "SAP training Tamil Nadu", "SAP institute Tamil Nadu"];
  if (id === "trichy") {
    return [...base, "SAP training Trichy", "SAP training Tiruchirappalli", "SAP institute Trichy"];
  }
  return [...base, "SAP training Coimbatore", "SAP institute Coimbatore", "SAP academy Peelamedu"];
}

