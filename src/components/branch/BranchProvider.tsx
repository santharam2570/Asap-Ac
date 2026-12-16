"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { branches, type Branch } from "@/config/site";
import {
  BRANCH_COOKIE,
  branchLabels,
  contactForBranch,
  getVisibleBranches,
  type BranchId,
  type SelectedBranchId,
} from "@/lib/branch";

type BranchContact = ReturnType<typeof contactForBranch>;

interface BranchContextValue {
  branchId: SelectedBranchId;
  branch: Branch | null;
  visibleBranches: Branch[];
  contact: BranchContact;
  label: string | null;
  setBranch: (id: SelectedBranchId) => void;
  isPending: boolean;
  modalOpen: boolean;
  /** Set when the modal was opened by a course click; navigate here after selection. */
  pendingHref: string | null;
  openBranchModal: () => void;
  closeBranchModal: () => void;
  /** Open modal (or navigate immediately if a branch is already selected). */
  requestCourseNavigation: (href: string) => void;
}

const BranchContext = createContext<BranchContextValue | null>(null);

/** Clear any leftover cookie so reloads never restore a branch. */
function clearStoredBranch() {
  if (typeof document === "undefined") return;
  document.cookie = `${BRANCH_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
  try {
    sessionStorage.removeItem("asap-branch-modal-auto-shown");
  } catch {
    /* ignore */
  }
}

export function BranchProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  // Always start on the common website — selection lives only in memory for this visit.
  const [branchId, setBranchId] = useState<SelectedBranchId>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  useEffect(() => {
    clearStoredBranch();
  }, []);

  const openBranchModal = useCallback(() => {
    setPendingHref(null);
    setModalOpen(true);
  }, []);

  const closeBranchModal = useCallback(() => {
    setModalOpen(false);
    setPendingHref(null);
  }, []);

  const requestCourseNavigation = useCallback(
    (href: string) => {
      if (branchId) {
        router.push(href);
        return;
      }
      setPendingHref(href);
      setModalOpen(true);
    },
    [branchId, router],
  );

  const setBranch = useCallback(
    (id: SelectedBranchId) => {
      setBranchId(id);
      if (!id) return;
      setModalOpen(false);
      const href = pendingHref;
      setPendingHref(null);
      if (href) router.push(href);
    },
    [pendingHref, router],
  );

  const value = useMemo<BranchContextValue>(() => {
    const branch = branchId ? (branches.find((b) => b.id === branchId) ?? null) : null;
    return {
      branchId,
      branch,
      visibleBranches: getVisibleBranches(branchId),
      contact: contactForBranch(branchId),
      label: branchId ? branchLabels[branchId as BranchId] : null,
      setBranch,
      isPending: false,
      modalOpen,
      pendingHref,
      openBranchModal,
      closeBranchModal,
      requestCourseNavigation,
    };
  }, [
    branchId,
    setBranch,
    modalOpen,
    pendingHref,
    openBranchModal,
    closeBranchModal,
    requestCourseNavigation,
  ]);

  return <BranchContext.Provider value={value}>{children}</BranchContext.Provider>;
}

export function useBranch() {
  const ctx = useContext(BranchContext);
  if (!ctx) throw new Error("useBranch must be used within BranchProvider");
  return ctx;
}
