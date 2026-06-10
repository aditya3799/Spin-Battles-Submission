# SpinBattles Frontend

A minimal React + TypeScript frontend for the SpinBattles battle reward system. Connects to the existing Rust/Axum backend API to let players view their SBR token balance, browse pending battle rewards, claim rewards via wallet signature verification, and view claim history.

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build tool**: Vite 5
- **Wallet integration**: `@solana/wallet-adapter-react` with Phantom wallet support
- **Styling**: Vanilla CSS (minimal, functional)

## Prerequisites

1. **Node.js** ≥ 18
2. **Phantom wallet** browser extension installed
3. Both backend services must be running:

```bash
# Terminal 1 — Game Server (port 8081)
cd game-server
cargo run

# Terminal 2 — Backend API (port 8080)
cd backend
cp .env.example .env
cargo run --bin keygen
# Paste BACKEND_SIGNER_PRIVATE_KEY into .env
cargo run
```

Verify backends are reachable:
```bash
curl http://localhost:8081/health
curl http://localhost:8080/health
```

## Setup & Run

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in a browser with the Phantom wallet extension.

## Architecture

```
src/
├── api/             # Typed API client layer
│   ├── client.ts    # Base HTTP client (timeout, error parsing)
│   ├── types.ts     # TypeScript interfaces matching Rust structs
│   ├── walletApi.ts # Balance endpoint
│   └── rewardsApi.ts# Pending, sign, claim, history endpoints
├── hooks/           # React hooks for data fetching
│   ├── useBalance.ts
│   ├── usePendingRewards.ts
│   ├── useClaimReward.ts     # Multi-step claim flow orchestration
│   └── useRewardHistory.ts
├── components/      # UI components
│   ├── WalletProvider.tsx    # Solana adapter context
│   ├── ConnectWallet.tsx     # Wallet connect/disconnect
│   ├── BalanceDisplay.tsx
│   ├── PendingRewards.tsx
│   ├── ClaimFlow.tsx         # Claim state machine display
│   ├── RewardHistory.tsx
│   └── ErrorBanner.tsx
├── App.tsx          # Main layout + state management
└── App.css          # Minimal dark-theme CSS
```

## Key Decisions

1. **React + Vite** chosen for speed and simplicity — no routing needed for a single-dashboard view.
2. **Structured API layer** (`api/client.ts`) centralises all HTTP concerns: timeouts, JSON parsing, and error extraction from the backend's `{ success: false, error: "..." }` response format.
3. **Data hooks lifted to App level** — `usePendingRewards` and `useRewardHistory` are called once in `AppContent` and data is passed as props, avoiding duplicate fetches.
4. **Claim flow state machine** — `useClaimReward` manages the 3-step flow (signing → authorizing → claiming) with clear state transitions and error handling at each step.
5. **Mock transaction signatures** — since the on-chain program deployment is not part of this assessment track, the claim step generates a valid 64-byte base58 signature to satisfy the backend's validation.

## What I Would Improve With More Time

- Add polling or WebSocket support for live reward updates
- Implement retry logic with exponential backoff in the API client
- Add unit tests for hooks and integration tests against the backend
- Support additional wallets beyond Phantom (Solflare, Backpack, etc.)
- Add a proper toast notification system instead of inline error banners
-imporve the ui more to make it more interactive and provide a good user experince
