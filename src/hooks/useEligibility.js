import { useReadContract, useAccount } from 'wagmi';
import contractABI from '../constants/contractABI.json';
import contractAddress from '../constants/contractAddress.json';

export function useEligibility() {
  const { address } = useAccount();

  const { data: isEligible, isLoading: isEligibleLoading } = useReadContract({
    address: contractAddress.address,
    abi: contractABI,
    functionName: 'isEligibleToMint',
    args: address ? [address] : undefined,
    query: { enabled: !!address }
  });

  const { data: hasMinted, isLoading: hasMintedLoading } = useReadContract({
    address: contractAddress.address,
    abi: contractABI,
    functionName: 'hasMinted',
    args: address ? [address] : undefined,
    query: { enabled: !!address }
  });

  return {
    isEligible: !!isEligible,
    hasMinted: !!hasMinted,
    isLoading: isEligibleLoading || hasMintedLoading
  };
}
