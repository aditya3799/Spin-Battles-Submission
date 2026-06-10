import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

export default function ConnectWallet() {
  const { publicKey, connected } = useWallet();

  const truncatedAddress = publicKey
    ? `${publicKey.toBase58().slice(0, 4)}...${publicKey.toBase58().slice(-4)}`
    : null;

  return (
    <div className="wallet-header">
      <WalletMultiButton />
      {connected && truncatedAddress ? (
        <span>{truncatedAddress}</span>
      ) : (
        <span>Not connected</span>
      )}
    </div>
  );
}
