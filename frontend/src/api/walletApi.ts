import { apiGet } from "./client";
import type { BalanceResponse } from "./types";

/**
 * Fetch the SOL balance for the given wallet address.
 */
export function getBalance(address: string): Promise<BalanceResponse> {
  return apiGet<BalanceResponse>(`/api/wallet/${encodeURIComponent(address)}/balance`);
}
