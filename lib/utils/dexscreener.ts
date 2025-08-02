// Utilitaires pour DexScreener

export function logDexScreenerDebug(tokenAddress: string, poolAddress: string | undefined, dexData: unknown) {
  console.group(`🔍 DexScreener Debug - ${tokenAddress}`);
  console.log('Token Address:', tokenAddress);
  console.log('Pool Address from getTokenPair():', poolAddress);
  console.log('DexScreener Data:', dexData);
  
  if (poolAddress) {
    // Log des URLs utilisées
    console.log('API URLs tested:');
    console.log(`- Base: https://api.dexscreener.com/latest/dex/pairs/base/${poolAddress}`);
    console.log(`- Ethereum: https://api.dexscreener.com/latest/dex/pairs/ethereum/${poolAddress}`);
  }
  
  console.groupEnd();
}

export function getDexScreenerUrl(poolAddress: string, chainId: 'base' | 'ethereum' = 'base'): string {
  return `https://api.dexscreener.com/latest/dex/pairs/${chainId}/${poolAddress}`;
}

export function getDexScreenerWebUrl(poolAddress: string, chainId: 'base' | 'ethereum' = 'base'): string {
  return `https://dexscreener.com/${chainId}/${poolAddress}`;
}