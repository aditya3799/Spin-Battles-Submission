import { useBalance } from '../hooks/useBalance';

interface Props {
  address: string | null;
}

export default function BalanceDisplay({ address }: Props) {
  const { balanceUi, loading, error } = useBalance(address);

  if (!address) return null;

  if (loading) return <div className="loading">Loading balance...</div>;

  if (error) return <div className="error-banner"><span>{error}</span></div>;

  return (
    <div className="section">
      <h2>Balance</h2>
      <p>{balanceUi ?? '—'}</p>
    </div>
  );
}
