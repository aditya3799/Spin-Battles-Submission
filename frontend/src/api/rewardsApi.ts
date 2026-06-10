// ============================================================
// Rewards API
// ============================================================

import { apiGet, apiPost } from "./client";
import type {
  PendingRewardsResponse,
  SignClaimRequest,
  SignClaimResponse,
  RecordClaimRequest,
  RecordClaimResponse,
  HistoryResponse,
} from "./types";

/**
 * Fetch the list of unclaimed (pending) rewards for the given wallet address.
 */
export function getPendingRewards(
  address: string
): Promise<PendingRewardsResponse> {
  return apiGet<PendingRewardsResponse>(
    `/api/rewards/pending/${encodeURIComponent(address)}`
  );
}

/**
 * Request the backend to sign a reward claim (step 2 of the claim flow).
 */
export function signClaim(
  request: SignClaimRequest
): Promise<SignClaimResponse> {
  return apiPost<SignClaimResponse>("/api/rewards/sign", request);
}

/**
 * Record a completed on-chain claim transaction with the backend (step 3).
 */
export function recordClaim(
  request: RecordClaimRequest
): Promise<RecordClaimResponse> {
  return apiPost<RecordClaimResponse>("/api/rewards/claim", request);
}

/**
 * Fetch the full claim history for the given wallet address.
 */
export function getRewardHistory(
  address: string
): Promise<HistoryResponse> {
  return apiGet<HistoryResponse>(
    `/api/rewards/${encodeURIComponent(address)}/history`
  );
}
