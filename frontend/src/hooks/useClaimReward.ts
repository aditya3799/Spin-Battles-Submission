// ============================================================
// useClaimReward — orchestrates the full reward claim flow
// ============================================================

import { useState, useCallback } from "react";
import bs58 from "bs58";
import { signClaim, recordClaim } from "../api/rewardsApi";
import type { ClaimState } from "../api/types";

interface UseClaimRewardReturn {
  claimReward: (battleId: string) => Promise<boolean>;
  claimState: ClaimState;
  error: string | null;
  reset: () => void;
}

const VERIFY_MESSAGE = "Verify wallet ownership";

/**
 * Generate a mock transaction signature (64 random bytes, base58-encoded).
 */
function generateMockTxSignature(): string {
  const bytes = new Uint8Array(64);
  crypto.getRandomValues(bytes);
  return bs58.encode(bytes);
}

export function useClaimReward(
  address: string | null,
  signMessage: ((message: Uint8Array) => Promise<Uint8Array>) | undefined
): UseClaimRewardReturn {
  const [claimState, setClaimState] = useState<ClaimState>("idle");
  const [error, setError] = useState<string | null>(null);

  const reset = useCallback(() => {
    setClaimState("idle");
    setError(null);
  }, []);

  const claimReward = useCallback(
    async (battleId: string): Promise<boolean> => {
      if (!address) {
        setClaimState("error");
        setError("Wallet not connected");
        return false;
      }

      if (!signMessage) {
        setClaimState("error");
        setError("Wallet does not support message signing");
        return false;
      }

      try {
        // Step 1 — Ask the wallet to sign a verification message
        setClaimState("signing");
        setError(null);

        const messageBytes = new TextEncoder().encode(VERIFY_MESSAGE);
        const signatureBytes = await signMessage(messageBytes);
        const walletSignature = bs58.encode(signatureBytes);

        // Step 2 — Send the signature to the backend for authorization
        setClaimState("authorizing");

        const signResponse = await signClaim({
          address,
          wallet_signature: walletSignature,
          wallet_message: VERIFY_MESSAGE,
          battle_id: battleId,
        });

        // Step 3 — "Submit" a mock on-chain tx and record it with the backend
        setClaimState("claiming");

        const mockTxSignature = generateMockTxSignature();

        await recordClaim({
          address,
          battle_id: battleId,
          amount: signResponse.amount_lamports,
          tx_signature: mockTxSignature,
        });

        setClaimState("success");
        return true;
      } catch (err: unknown) {
        setClaimState("error");
        const message =
          err instanceof Error ? err.message : "Claim failed";
        setError(message);
        return false;
      }
    },
    [address, signMessage]
  );

  return { claimReward, claimState, error, reset };
}
