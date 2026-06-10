
export interface BalanceResponse {
  success: boolean;
  address: string;
  /** Token balance in lamports — string to avoid u64 precision loss */
  balance: string;
  /** Human-readable balance (e.g. "1234.56 SBR") */
  balance_ui: string;
}

// ---- Rewards: Requests ----

export interface SignClaimRequest {
  address: string;
  wallet_signature: string;
  wallet_message: string;
  battle_id: string;
}

export interface RecordClaimRequest {
  address: string;
  battle_id: string;
  /** Amount as a string (u64 lamports) */
  amount: string;
  tx_signature: string;
}

// ---- Rewards: Responses ----

export interface SignClaimResponse {
  success: boolean;
  signature: string;
  signer_pubkey: string;
  battle_id: string;
  /** Reward amount as string */
  amount: string;
  /** Lamports as string */
  amount_lamports: string;
  /** Unix timestamp (seconds) when the signature expires */
  expires_at: number;
  usage: string;
}

export interface RecordClaimResponse {
  success: boolean;
  tx_signature: string;
  status: string;
  message: string;
}

export interface PendingReward {
  battle_id: string;
  battle_name: string;
  /** Reward amount display string */
  reward: string;
  /** Lamports as string */
  reward_lamports: string;
  /** Unix timestamp (seconds) */
  timestamp: number;
  status: string;
}

export interface PendingRewardsResponse {
  success: boolean;
  address: string;
  pending_rewards: PendingReward[];
}

export interface ClaimRecord {
  address: string;
  battle_id: string;
  /** Amount as string */
  amount: string;
  tx_signature: string;
  /** Unix timestamp (seconds) */
  timestamp: number;
  status: string;
}

export interface HistoryResponse {
  success: boolean;
  address: string;
  history: ClaimRecord[];
}

// ---- Errors ----

export interface ApiErrorBody {
  success: false;
  error: string;
}

// ---- Claim flow state ----

export type ClaimState =
  | "idle"
  | "signing"
  | "authorizing"
  | "claiming"
  | "success"
  | "error";
