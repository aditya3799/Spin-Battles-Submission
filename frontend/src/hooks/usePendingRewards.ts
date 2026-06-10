// ============================================================
// usePendingRewards — fetches unclaimed rewards for a wallet
// ============================================================

import { useState, useEffect, useCallback } from "react";
import { getPendingRewards } from "../api/rewardsApi";
import type { PendingReward } from "../api/types";

interface UsePendingRewardsReturn {
  rewards: PendingReward[];
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

export function usePendingRewards(
  address: string | null
): UsePendingRewardsReturn {
  const [rewards, setRewards] = useState<PendingReward[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRewards = useCallback(async (addr: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await getPendingRewards(addr);
      setRewards(res.pending_rewards);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to fetch pending rewards";
      setError(message);
      setRewards([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!address) {
      setRewards([]);
      setError(null);
      setLoading(false);
      return;
    }

    fetchRewards(address);
  }, [address, fetchRewards]);

  const refresh = useCallback(() => {
    if (address) {
      fetchRewards(address);
    }
  }, [address, fetchRewards]);

  return { rewards, loading, error, refresh };
}
