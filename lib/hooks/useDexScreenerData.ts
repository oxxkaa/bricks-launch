import { useState, useEffect } from 'react';
import { useReadContract } from 'wagmi';
import { TOKEN_ABI } from '@/lib/contracts';
import { getDexScreenerUrl, getDexScreenerWebUrl, logDexScreenerDebug } from '@/lib/utils/dexscreener';

interface DexScreenerPair {
  chainId: string;
  dexId: string;
  url: string;
  pairAddress: string;
  baseToken: {
    address: string;
    name: string;
    symbol: string;
  };
  quoteToken: {
    address: string;
    name: string;
    symbol: string;
  };
  priceNative: string;
  priceUsd: string;
  txns: {
    m5: { buys: number; sells: number };
    h1: { buys: number; sells: number };
    h6: { buys: number; sells: number };
    h24: { buys: number; sells: number };
  };
  volume: {
    h24: number;
    h6: number;
    h1: number;
    m5: number;
  };
  priceChange: {
    m5: number;
    h1: number;
    h6: number;
    h24: number;
  };
  liquidity: {
    usd: number;
    base: number;
    quote: number;
  };
  fdv: number;
  marketCap: number;
}

interface DexScreenerResponse {
  schemaVersion: string;
  pairs: DexScreenerPair[] | null;
  pair: DexScreenerPair | null;
}

export function useDexScreenerData(tokenAddress: string) {
  const [dexData, setDexData] = useState<DexScreenerPair | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Récupérer l'adresse de la paire depuis le contrat Token
  const { data: pairData } = useReadContract({
    address: tokenAddress as `0x${string}`,
    abi: TOKEN_ABI,
    functionName: 'getTokenPair',
    query: {
      enabled: !!tokenAddress && tokenAddress !== '0x0000000000000000000000000000000000000000',
    }
  }) as { data: [string, string, string] | undefined };

  const poolAddress = pairData?.[0];

  useEffect(() => {
    if (!poolAddress || poolAddress === '0x0000000000000000000000000000000000000000') {
      setDexData(null);
      return;
    }

    async function fetchDexScreenerData() {
      try {
        setLoading(true);
        setError(null);
        
        if (!poolAddress) {
          setLoading(false);
          return;
        }
        
        // Essayer d'abord Base network
        let response = await fetch(getDexScreenerUrl(poolAddress, 'base'));
        let data: DexScreenerResponse | null = null;
        
        if (response.ok) {
          data = await response.json();
        }
        
        // Si pas de données sur Base, essayer Ethereum
        if (!data?.pairs && !data?.pair) {
          response = await fetch(getDexScreenerUrl(poolAddress, 'ethereum'));
          if (response.ok) {
            data = await response.json();
          }
        }
        
        if (!response.ok) {
          throw new Error(`DexScreener API error: ${response.status}`);
        }
        
        // Prendre la première paire ou la paire unique
        const pair = data?.pairs?.[0] || data?.pair || null;
        
        // Ajouter l'URL DexScreener web si la paire existe
        if (pair) {
          const chainId = pair.chainId === 'base' ? 'base' : 'ethereum';
          pair.url = getDexScreenerWebUrl(poolAddress, chainId as 'base' | 'ethereum');
        }
        
        setDexData(pair);
        
        // Debug logging en développement
        if (process.env.NODE_ENV === 'development') {
          logDexScreenerDebug(tokenAddress, poolAddress, pair);
        }
        
      } catch (err) {
        console.error('Error fetching DexScreener data:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
        setDexData(null);
      } finally {
        setLoading(false);
      }
    }

    fetchDexScreenerData();
  }, [poolAddress, tokenAddress]);

  return { 
    dexData, 
    loading, 
    error, 
    poolAddress 
  };
}