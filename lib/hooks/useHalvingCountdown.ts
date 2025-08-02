import { useState, useEffect } from 'react';
import { useReadContract } from 'wagmi';
import { CONTRACTS, FACTORY_ABI, isValidFactoryAddress } from '@/lib/contracts';

const BLOCK_TIME_SECONDS = 10; // 1 bloc = 10 secondes
const HALVING_RESET_TIME = 500; // 500 secondes = 50 blocs

export function useHalvingCountdown() {
  const [timeRemaining, setTimeRemaining] = useState<number>(0);
  const [isActive, setIsActive] = useState<boolean>(false);

  // Récupérer les blocs restants depuis le contrat
  const { 
    data: blocksUntilHalving, 
    refetch: refetchBlocks 
  } = useReadContract({
    address: isValidFactoryAddress() ? CONTRACTS.FACTORY as `0x${string}` : undefined,
    abi: FACTORY_ABI,
    functionName: 'getBlocksUntilNextHalving',
    query: {
      enabled: isValidFactoryAddress(),
      refetchInterval: 30000, // Refetch toutes les 30 secondes
    }
  }) as { data: bigint | undefined, refetch: () => void };

  // Récupérer la récompense actuelle pour vérifier si le système est actif
  const { data: currentReward } = useReadContract({
    address: isValidFactoryAddress() ? CONTRACTS.FACTORY as `0x${string}` : undefined,
    abi: FACTORY_ABI,
    functionName: 'getCurrentDeploymentReward',
    query: {
      enabled: isValidFactoryAddress(),
      refetchInterval: 30000,
    }
  }) as { data: bigint | undefined };

  // Convertir les blocs en secondes et gérer le compte à rebours
  useEffect(() => {
    if (!blocksUntilHalving) {
      setIsActive(false);
      return;
    }

    const blocks = Number(blocksUntilHalving);
    const hasReward = currentReward && currentReward > BigInt(0);
    
    // Le système est actif s'il y a une récompense ou des blocs restants
    setIsActive(hasReward || blocks > 0);
    
    if (!isActive && !hasReward) {
      setTimeRemaining(0);
      return;
    }

    // Si on vient de finir un halving (0 blocs), réinitialiser à 500 secondes
    if (blocks === 0) {
      setTimeRemaining(HALVING_RESET_TIME);
    } else {
      // Convertir les blocs en secondes
      const secondsFromBlocks = blocks * BLOCK_TIME_SECONDS;
      setTimeRemaining(secondsFromBlocks);
    }
  }, [blocksUntilHalving, currentReward, isActive]);

  // Compte à rebours en temps réel
  useEffect(() => {
    if (!isActive || timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          // Quand le timer atteint 0, refetch les données du contrat
          refetchBlocks();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining, isActive, refetchBlocks]);

  // Formater le temps en MM:SS
  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // Calculer le pourcentage de progression (pour une barre de progression)
  const getProgress = (): number => {
    if (!isActive) return 0;
    return ((HALVING_RESET_TIME - timeRemaining) / HALVING_RESET_TIME) * 100;
  };

  return {
    timeRemaining,
    formattedTime: formatTime(timeRemaining),
    isActive,
    progress: getProgress(),
    blocksRemaining: blocksUntilHalving ? Number(blocksUntilHalving) : 0,
    currentReward: currentReward ? Number(currentReward) : 0,
  };
}