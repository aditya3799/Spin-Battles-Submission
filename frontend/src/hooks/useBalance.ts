// ============================================================
// useBalance — fetches the SOL balance for a wallet address
// ============================================================

import { useState, useEffect, useCallback } from "react";
import { getBalance } from "../api/walletApi";

interface UseBalanceReturn {
  balance: string | null;
  balanceUi: string | null;
  loading: boolean;
  error: string | null;
}

export function useBalance(address: string | null): UseBalanceReturn {
  const [balance, setBalance] = useState<string | null>(null);
  const [balanceUi, setBalanceUi] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBalance = useCallback(async (addr: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await getBalance(addr);
      setBalance(res.balance);
      setBalanceUi(res.balance_ui);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to fetch balance";
      setError(message);
      setBalance(null);
      setBalanceUi(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!address) {
      setBalance(null);
      setBalanceUi(null);
      setError(null);
      setLoading(false);
      return;
    }

    fetchBalance(address);
  }, [address, fetchBalance]);

  return { balance, balanceUi, loading, error };
}
