import { ClaimState } from '../api/types';

interface Props {
  claimState: ClaimState;
  error: string | null;
  onReset: () => void;
}

const stateMessages: Record<string, string> = {
  signing: 'Waiting for wallet signature...',
  authorizing: 'Verifying with backend...',
  claiming: 'Recording claim...',
  success: 'Claim successful!',
};

export default function ClaimFlow({ claimState, error, onReset }: Props) {
  if (claimState === 'idle') return null;

  if (claimState === 'error') {
    return (
      <div className="claim-status error">
        <span>{error ?? 'An error occurred'}</span>
        <button className="btn-claim" onClick={onReset}>Try Again</button>
      </div>
    );
  }

  return (
    <div className={`claim-status ${claimState}`}>
      <span>{stateMessages[claimState]}</span>
      {claimState === 'success' && (
        <button className="btn-claim" onClick={onReset} style={{ marginLeft: '1rem' }}>
          Done
        </button>
      )}
    </div>
  );
}
