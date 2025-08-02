'use client';

import { useHalvingCountdown } from '@/lib/hooks/useHalvingCountdown';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, Zap, TrendingUp } from 'lucide-react';

export function HalvingCountdown() {
  const { 
    formattedTime, 
    isActive, 
    progress, 
    blocksRemaining,
    currentReward 
  } = useHalvingCountdown();

  if (!isActive) {
    return (
      <Card className="bg-stone-800 border-stone-600">
        <CardContent className="p-4">
          <div className="flex items-center justify-center text-stone-500">
            <Clock className="w-4 h-4 mr-2" />
            <span className="text-sm">Halving system not active</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-br from-amber-900/20 to-stone-800 border-amber-600/30">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center text-amber-200 text-lg">
          <Zap className="w-5 h-5 mr-2" />
          Next Halving
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Compte à rebours principal */}
        <div className="text-center">
          <div className="text-3xl font-bold text-amber-200 font-mono">
            {formattedTime}
          </div>
          <div className="text-sm text-stone-400 mt-1">
            {blocksRemaining} blocks remaining
          </div>
        </div>

        {/* Barre de progression */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-stone-400">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-stone-700 rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all duration-1000 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Informations supplémentaires */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-stone-300">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span>Current Reward</span>
          </div>
          <div className="text-amber-200 font-semibold">
            {currentReward > 0 ? `${(currentReward / 1e18).toFixed(2)}` : '0'} Tokens
          </div>
        </div>

        {/* Message d'encouragement */}
        <div className="text-center text-xs text-stone-500 italic">
          Deploy tokens to earn halving rewards! ⚡
        </div>
      </CardContent>
    </Card>
  );
}