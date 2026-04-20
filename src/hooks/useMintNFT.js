import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import contractABI from '../constants/contractABI.json';
import contractAddress from '../constants/contractAddress.json';

export function useMintNFT() {
  const { data: hash, error: writeError, isPending: isWritePending, writeContract } = useWriteContract();

  const { isLoading: isConfirming, isSuccess: isConfirmed, error: confirmError } = useWaitForTransactionReceipt({
    hash,
  });

  const mint = async (tokenURI) => {
    writeContract({
      address: contractAddress.address,
      abi: contractABI,
      functionName: 'mintCertificate',
      args: [tokenURI],
    });
  };

  return {
    mint,
    isPending: isWritePending || isConfirming,
    isSuccess: isConfirmed,
    txHash: hash,
    error: writeError || confirmError
  };
}
