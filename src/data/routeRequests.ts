import type { GuideFaction } from "@/types/guide";

export type RouteRequestStatus = "Live" | "In Progress" | "Queued";

export interface RouteRequestItem {
  id: string;
  title: string;
  faction: GuideFaction;
  levelRange: string;
  notes?: string;
  requestedBy?: string;
  status: RouteRequestStatus;
  guideSlug?: string;
  submittedAt: string;
}

/**
 * Curated Community Request Queue displayed on /request.
 * Add entries with status "Live", "In Progress", or "Queued".
 * User-submitted requests from the form also appear live in the visitor's browser queue.
 */
export const communityRequestQueue: RouteRequestItem[] = [];
