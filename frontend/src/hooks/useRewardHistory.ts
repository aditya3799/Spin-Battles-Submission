// ============================================================
// useRewardHistory — fetches the claim history for a wallet
// ============================================================

import { useState, useEffect, useCallback } from "react";
import { getRewardHistory } from "../api/rewardsApi";
import type { ClaimRecord } from "../api/types";

interface UseRewardHistoryReturn {
  history: ClaimRecord[];
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

export function useRewardHistory(
  address: string | null
): UseRewardHistoryReturn {
  const [history, setHistory] = useState<ClaimRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchHistory = useCallback(async (addr: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await getRewardHistory(addr);
      setHistory(res.history);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to fetch reward history";
      setError(message);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!address) {
      setHistory([]);
      setError(null);
      setLoading(false);
      return;
    }

    fetchHistory(address);
  }, [address, fetchHistory]);

  const refresh = useCallback(() => {
    if (address) {
      fetchHistory(address);
    }
  }, [address, fetchHistory]);

  return { history, loading, error, refresh };
}
