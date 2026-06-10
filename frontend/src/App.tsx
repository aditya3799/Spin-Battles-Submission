import { useState, useCallback } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import WalletProvider from './components/WalletProvider';
import ConnectWallet from './components/ConnectWallet';
import BalanceDisplay from './components/BalanceDisplay';
import PendingRewards from './components/PendingRewards';
import ClaimFlow from './components/ClaimFlow';
import RewardHistory from './components/RewardHistory';
import ErrorBanner from './components/ErrorBanner';
import { useClaimReward } from './hooks/useClaimReward';
import { usePendingRewards } from './hooks/usePendingRewards';
import { useRewardHistory } from './hooks/useRewardHistory';

function AppContent() {
  const { publicKey, signMessage, connected } = useWallet();
  const address = publicKey?.toBase58() ?? null;

  // Centralised data hooks — called once, data passed to components as props
  const {
    rewards,
    loading: rewardsLoading,
    error: rewardsError,
    refresh: refreshRewards,
  } = usePendingRewards(address);

  const {
    history,
    loading: historyLoading,
    error: historyError,
    refresh: refreshHistory,
  } = useRewardHistory(address);

  const { claimReward, claimState, error: claimError, reset } = useClaimReward(address, signMessage);

  const [claimingBattleId, setClaimingBattleId] = useState<string | null>(null);
  const [appError, setAppError] = useState<string | null>(null);

  const handleClaim = useCallback(async (battleId: string) => {
    setClaimingBattleId(battleId);
    setAppError(null);
    const success = await claimReward(battleId);
    if (success) {
      refreshRewards();
      refreshHistory();
    }
    setClaimingBattleId(null);
  }, [claimReward, refreshRewards, refreshHistory]);

  const handleReset = useCallback(() => {
    reset();
    setClaimingBattleId(null);
  }, [reset]);

  return (
    <div className="app-container">
      <header className="header">
        <h1>SpinBattles</h1>
        <ConnectWallet />
      </header>

      <ErrorBanner message={appError} onDismiss={() => setAppError(null)} />

      {connected ? (
        <>
          <BalanceDisplay address={address} />

          <PendingRewards
            rewards={rewards}
            loading={rewardsLoading}
            error={rewardsError}
            onClaim={handleClaim}
            claimingBattleId={claimingBattleId}
          />

          <ClaimFlow
            claimState={claimState}
            error={claimError}
            onReset={handleReset}
          />

          <RewardHistory
            history={history}
            loading={historyLoading}
            error={historyError}
          />
        </>
      ) : (
        <div className="connect-prompt">
          <p>Connect your Solana wallet to view your rewards</p>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <WalletProvider>
      <AppContent />
    </WalletProvider>
  );
}
