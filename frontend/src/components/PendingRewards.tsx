import type { PendingReward } from '../api/types';

interface Props {
  rewards: PendingReward[];
  loading: boolean;
  error: string | null;
  onClaim: (battleId: string) => void;
  claimingBattleId: string | null;
}

export default function PendingRewards({ rewards, loading, error, onClaim, claimingBattleId }: Props) {
  return (
    <div className="section">
      <h2>Pending Rewards</h2>

      {loading && <p className="loading">Loading pending rewards…</p>}

      {error && <div className="error-banner"><span>{error}</span></div>}

      {!loading && !error && rewards.length === 0 && (
        <p className="empty-state">No pending rewards</p>
      )}

      {!loading && rewards.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Battle</th>
              <th>Battle ID</th>
              <th>Reward</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rewards.map((r) => (
              <tr key={r.battle_id}>
                <td>{r.battle_name}</td>
                <td>{r.battle_id}</td>
                <td>{r.reward} SBR</td>
                <td>
                  <button
                    className="btn-claim"
                    disabled={claimingBattleId === r.battle_id}
                    onClick={() => onClaim(r.battle_id)}
                  >
                    {claimingBattleId === r.battle_id ? 'Claiming…' : 'Claim'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
