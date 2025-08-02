'use client';

import { useHalvingCountdown } from '@/lib/hooks/useHalvingCountdown';
import { useReadContract } from 'wagmi';
import { CONTRACTS, FACTORY_ABI, isValidFactoryAddress } from '@/lib/contracts';
import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export function TokenStats() {
  const { 
    timeRemaining, 
    isActive, 
    blocksRemaining,
    currentReward 
  } = useHalvingCountdown();

  const [copied, setCopied] = useState(false);

  // Récupérer l'adresse du platformCoin
  const { data: platformCoinAddress } = useReadContract({
    address: isValidFactoryAddress() ? CONTRACTS.FACTORY as `0x${string}` : undefined,
    abi: FACTORY_ABI,
    functionName: 'platformCoin',
    query: {
      enabled: isValidFactoryAddress(),
    }
  });

  // Calculer les différentes unités de temps
  const days = Math.floor(timeRemaining / (24 * 3600));
  const hours = Math.floor((timeRemaining % (24 * 3600)) / 3600);
  const minutes = Math.floor((timeRemaining % 3600) / 60);
  const seconds = timeRemaining % 60;

  // Fonction pour copier l'adresse
  const copyAddress = async () => {
    if (platformCoinAddress && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(platformCoinAddress as string);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (error) {
        console.error('Failed to copy address:', error);
      }
    }
  };

  return (
    <div 
      className="text-center mb-16 py-12 bg-top bg-no-repeat relative rounded-3xl min-h-[500px]"
      style={{ 
        backgroundImage: "url('/hero.png')",
        backgroundSize: "contain"
      }}
    >
      {/* Box avec l'adresse du platformCoin */}
      {platformCoinAddress && platformCoinAddress !== '0x0000000000000000000000000000000000000000' && (
        <div 
          onClick={copyAddress}
          className="bg-stone-800 border border-stone-600 rounded-lg px-4 py-3 mb-6 inline-flex items-center space-x-2 cursor-pointer hover:bg-stone-700 transition-colors max-w-md mx-auto"
          title="Click to copy address"
        >
          <span className="text-amber-200 font-mono text-sm truncate">
            {(platformCoinAddress as string).slice(0, 6)}...{(platformCoinAddress as string).slice(-4)}
          </span>
          <div className="flex-shrink-0">
            {copied ? (
              <Check className="w-4 h-4 text-green-400" />
            ) : (
              <Copy className="w-4 h-4 text-stone-400 hover:text-amber-200 transition-colors" />
            )}
          </div>
        </div>
      )}
      
      <div className="flex flex-col items-center">
        {isActive ? (
          <>
            <p className="text-lg text-stone-400 mb-2">Next Halving In:</p>
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="bg-stone-800 rounded-lg px-3 py-1.5 min-w-[65px]">
                <div className="text-amber-200 text-2xl font-bold">{days.toString().padStart(2, '0')}</div>
                <div className="text-stone-500 text-xs">Days</div>
              </div>
              <div className="bg-stone-800 rounded-lg px-3 py-1.5 min-w-[65px]">
                <div className="text-amber-200 text-2xl font-bold">{hours.toString().padStart(2, '0')}</div>
                <div className="text-stone-500 text-xs">Hours</div>
              </div>
              <div className="bg-stone-800 rounded-lg px-3 py-1.5 min-w-[65px]">
                <div className="text-amber-200 text-2xl font-bold">{minutes.toString().padStart(2, '0')}</div>
                <div className="text-stone-500 text-xs">Minutes</div>
              </div>
              <div className="bg-stone-800 rounded-lg px-3 py-1.5 min-w-[65px]">
                <div className="text-amber-200 text-2xl font-bold">{seconds.toString().padStart(2, '0')}</div>
                <div className="text-stone-500 text-xs">Seconds</div>
              </div>
            </div>
            
            {/* Informations supplémentaires */}
            <div className="flex items-center justify-center gap-6 text-sm text-stone-400">
              <div className="flex flex-col items-center">
                <span className="text-amber-200 font-semibold">{blocksRemaining}</span>
                <span>Blocks Left</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-amber-200 font-semibold">
                  {currentReward > 0 ? `${(currentReward / 1e18).toFixed(2)}` : '0'}
                </span>
                <span>Reward Tokens</span>
              </div>
            </div>
          </>
        ) : (
          <>
            <p className="text-lg text-stone-400 mb-4">Halving System</p>
            <div className="bg-stone-800 rounded-lg px-6 py-4">
              <div className="text-amber-200 text-xl font-bold">Not Active</div>
              <div className="text-stone-500 text-sm mt-1">Deploy platform token to start</div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
