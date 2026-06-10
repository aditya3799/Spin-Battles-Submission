import type { ClaimRecord } from '../api/types';

interface Props {
  history: ClaimRecord[];
  loading: boolean;
  error: string | null;
}

function truncateSig(sig: string): string {
  if (sig.length <= 16) return sig;
  return `${sig.slice(0, 8)}…${sig.slice(-8)}`;
}

function formatDate(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleString();
}

export default function RewardHistory({ history, loading, error }: Props) {
  return (
    <div className="section">
      <h2>Claim History</h2>

      {loading && <p className="loading">Loading claim history…</p>}

      {error && <div className="error-banner"><span>{error}</span></div>}

      {!loading && !error && history.length === 0 && (
        <p className="empty-state">No claim history</p>
      )}

      {!loading && history.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Battle ID</th>
              <th>Amount</th>
              <th>Tx Signature</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {history.map((record, idx) => (
              <tr key={`${record.tx_signature}-${idx}`}>
                <td>{record.battle_id}</td>
                <td>{record.amount}</td>
                <td title={record.tx_signature}>{truncateSig(record.tx_signature)}</td>
                <td>{formatDate(record.timestamp)}</td>
                <td>{record.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
