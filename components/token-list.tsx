"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

import { Copy, Loader2, Globe, MessageCircle } from "lucide-react"
import { useReadContract } from "wagmi"
import { CONTRACTS, FACTORY_ABI, isValidFactoryAddress, type TokenInfo } from "@/lib/contracts"
import { useTokenMetadata } from "@/lib/hooks/useTokenMetadata"
import { useDexScreenerData } from "@/lib/hooks/useDexScreenerData"
import { formatEther } from "viem"

// Composant pour un token individuel avec métadonnées
function TokenRow({ token, index }: { token: TokenInfo; index: number }) {
  const { metadata, loading } = useTokenMetadata(token.metadata);
  const { dexData, loading: dexLoading, poolAddress } = useDexScreenerData(token.tokenAddress);
  
  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatMarketCap = (marketCapWei: bigint, dexMarketCap?: number) => {
    // Utiliser les données DexScreener si disponibles, sinon les données blockchain
    if (dexMarketCap && dexMarketCap > 0) {
      if (dexMarketCap >= 1000000) {
        return `$${(dexMarketCap / 1000000).toFixed(1)}M`;
      } else if (dexMarketCap >= 1000) {
        return `$${(dexMarketCap / 1000).toFixed(1)}K`;
      } else {
        return `$${dexMarketCap.toFixed(0)}`;
      }
    }
    
    // Fallback vers les données blockchain
    const marketCapEth = parseFloat(formatEther(marketCapWei));
    if (marketCapEth >= 1000000) {
      return `$${(marketCapEth / 1000000).toFixed(1)}M`;
    } else if (marketCapEth >= 1000) {
      return `$${(marketCapEth / 1000).toFixed(1)}K`;
    } else {
      return `$${marketCapEth.toFixed(2)}`;
    }
  };

  const formatPriceChange = (change: number) => {
    if (change > 0) {
      return `+${change.toFixed(2)}%`;
    } else {
      return `${change.toFixed(2)}%`;
    }
  };

  const copyToClipboard = (text: string) => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text)
        .then(() => {
          console.log('Address copied!');
        })
        .catch(err => {
          console.error('Copy failed:', err);
        });
    }
  };

  // Icône Twitter/X custom
  const TwitterIcon = () => (
    <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );

  return (
    <div
      key={index}
      className="grid grid-cols-5 gap-4 p-4 border-b border-stone-600 last:border-b-0 hover:bg-stone-750 transition-colors"
    >
      <div className="flex items-center space-x-3">
        {loading ? (
          <div className="w-10 h-10 rounded-lg bg-stone-700 flex items-center justify-center">
            <Loader2 className="w-4 h-4 animate-spin text-amber-200" />
          </div>
        ) : (
          <div className="w-10 h-10 rounded-lg bg-stone-700 flex items-center justify-center overflow-hidden">
            {metadata?.image ? (
              <img 
                src={metadata.image} 
                alt={token.name} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `<span class="text-amber-200 text-xs font-semibold">${token.symbol.slice(0, 2)}</span>`;
                  }
                }}
              />
            ) : (
              <span className="text-amber-200 text-xs font-semibold">{token.symbol.slice(0, 2)}</span>
            )}
          </div>
        )}
        <div>
          <div className="text-amber-200 font-semibold">{token.name}</div>
          <div className="text-stone-400 text-sm">{token.symbol}</div>
        </div>
      </div>

      <div className="flex items-center">
        <div className="w-3 h-3 bg-amber-200 rounded-full mr-2"></div>
        <span className="text-stone-300 text-sm">{formatAddress(token.tokenAddress)}</span>
        <button 
          onClick={() => copyToClipboard(token.tokenAddress)}
          className="ml-3 p-0.5 rounded-full hover:bg-stone-700 transition-colors"
          title="Copy contract address"
        >
          <Copy className="w-3 h-3 text-amber-200" />
        </button>
      </div>
      
      {/* MARKETCAP Column */}
      <div className="flex items-center">
        <div className="flex flex-col">
          <span className="text-amber-200 font-semibold">
            {formatMarketCap(token.marketCapInETH, dexData?.marketCap)}
          </span>
          {dexData && (
            <div className="flex items-center space-x-2 text-xs">
              <span className="text-stone-400">
                ${parseFloat(dexData.priceUsd).toFixed(6)}
              </span>
              {dexData.priceChange?.h24 !== undefined && (
                <span className={`${
                  dexData.priceChange.h24 >= 0 ? 'text-green-400' : 'text-red-400'
                }`}>
                  {formatPriceChange(dexData.priceChange.h24)}
                </span>
              )}
            </div>
          )}
          {dexLoading && (
            <div className="text-xs text-stone-500">Loading price...</div>
          )}
        </div>
      </div>

      {/* SOCIAL Column */}
      <div className="flex items-center space-x-2">
        {metadata?.website && (
          <a 
            href={metadata.website} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-stone-400 hover:text-amber-200 transition-colors"
            title="Website"
          >
            <Globe className="w-3 h-3" />
          </a>
        )}
        {metadata?.twitter && (
          <a 
            href={`https://twitter.com/${metadata.twitter.replace('@', '')}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-stone-400 hover:text-amber-200 transition-colors"
            title="Twitter/X"
          >
            <TwitterIcon />
          </a>
        )}
        {metadata?.telegram && (
          <a 
            href={`https://t.me/${metadata.telegram.replace('@', '')}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-stone-400 hover:text-amber-200 transition-colors"
            title="Telegram"
          >
            <MessageCircle className="w-3 h-3" />
          </a>
        )}
        {!metadata?.website && !metadata?.twitter && !metadata?.telegram && (
          <span className="text-stone-500">-</span>
        )}
      </div>

      {/* LINKS Column */}
      <div className="flex items-center">
        <a 
          href={dexData?.url || `https://dexscreener.com/base/${poolAddress || token.tokenAddress}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-white hover:text-amber-200 transition-colors"
          title="View on DexScreener"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 252 300" focusable="false" className="inline-block">
            <path d="M151.818 106.866c9.177-4.576 20.854-11.312 32.545-20.541 2.465 5.119 2.735 9.586 1.465 13.193-.9 2.542-2.596 4.753-4.826 6.512-2.415 1.901-5.431 3.285-8.765 4.033-6.326 1.425-13.712.593-20.419-3.197m1.591 46.886l12.148 7.017c-24.804 13.902-31.547 39.716-39.557 64.859-8.009-25.143-14.753-50.957-39.556-64.859l12.148-7.017a5.95 5.95 0 003.84-5.845c-1.113-23.547 5.245-33.96 13.821-40.498 3.076-2.342 6.434-3.518 9.747-3.518s6.671 1.176 9.748 3.518c8.576 6.538 14.934 16.951 13.821 40.498a5.95 5.95 0 003.84 5.845zM126 0c14.042.377 28.119 3.103 40.336 8.406 8.46 3.677 16.354 8.534 23.502 14.342 3.228 2.622 5.886 5.155 8.814 8.071 7.897.273 19.438-8.5 24.796-16.709-9.221 30.23-51.299 65.929-80.43 79.589-.012-.005-.02-.012-.029-.018-5.228-3.992-11.108-5.988-16.989-5.988s-11.76 1.996-16.988 5.988c-.009.005-.017.014-.029.018-29.132-13.66-71.209-49.359-80.43-79.589 5.357 8.209 16.898 16.982 24.795 16.709 2.929-2.915 5.587-5.449 8.814-8.071C69.31 16.94 77.204 12.083 85.664 8.406 97.882 3.103 111.959.377 126 0m-25.818 106.866c-9.176-4.576-20.854-11.312-32.544-20.541-2.465 5.119-2.735 9.586-1.466 13.193.901 2.542 2.597 4.753 4.826 6.512 2.416 1.901 5.432 3.285 8.766 4.033 6.326 1.425 13.711.593 20.418-3.197"></path>
            <path d="M197.167 75.016c6.436-6.495 12.107-13.684 16.667-20.099l2.316 4.359c7.456 14.917 11.33 29.774 11.33 46.494l-.016 26.532.14 13.754c.54 33.766 7.846 67.929 24.396 99.193l-34.627-27.922-24.501 39.759-25.74-24.231L126 299.604l-41.132-66.748-25.739 24.231-24.501-39.759L0 245.25c16.55-31.264 23.856-65.427 24.397-99.193l.14-13.754-.016-26.532c0-16.721 3.873-31.578 11.331-46.494l2.315-4.359c4.56 6.415 10.23 13.603 16.667 20.099l-2.01 4.175c-3.905 8.109-5.198 17.176-2.156 25.799 1.961 5.554 5.54 10.317 10.154 13.953 4.48 3.531 9.782 5.911 15.333 7.161 3.616.814 7.3 1.149 10.96 1.035-.854 4.841-1.227 9.862-1.251 14.978L53.2 160.984l25.206 14.129a41.926 41.926 0 015.734 3.869c20.781 18.658 33.275 73.855 41.861 100.816 8.587-26.961 21.08-82.158 41.862-100.816a41.865 41.865 0 015.734-3.869l25.206-14.129-32.665-18.866c-.024-5.116-.397-10.137-1.251-14.978 3.66.114 7.344-.221 10.96-1.035 5.551-1.25 10.854-3.63 15.333-7.161 4.613-3.636 8.193-8.399 10.153-13.953 3.043-8.623 1.749-17.689-2.155-25.799l-2.01-4.175z"></path>
          </svg>
        </a>
      </div>
    </div>
  );
}

interface TokenListProps {
  onCreateToken: () => void
}

export function TokenList({ onCreateToken }: TokenListProps) {
  const [currentPage, setCurrentPage] = useState(0);
  
  // Lire les tokens depuis le contrat
  const { 
    data: tokens, 
    isLoading, 
    error,
    refetch 
  } = useReadContract({
    address: isValidFactoryAddress() ? CONTRACTS.FACTORY as `0x${string}` : undefined,
    abi: FACTORY_ABI,
    functionName: 'getDeploysByPage',
    args: [BigInt(currentPage), BigInt(0)], // 0 = newest first
    query: {
      enabled: isValidFactoryAddress(),
      refetchInterval: 30000, // Refetch every 30 seconds
    }
  }) as { data: TokenInfo[] | undefined, isLoading: boolean, error: Error | null, refetch: () => void };

  // Lire le nombre total de tokens
  const { data: tokenCount } = useReadContract({
    address: isValidFactoryAddress() ? CONTRACTS.FACTORY as `0x${string}` : undefined,
    abi: FACTORY_ABI,
    functionName: 'tokenCount',
    query: {
      enabled: isValidFactoryAddress(),
    }
  }) as { data: bigint | undefined };

  const totalTokens = tokenCount ? Number(tokenCount) : 0;
  const itemsPerPage = 50;
  const totalPages = Math.ceil(totalTokens / itemsPerPage);

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-amber-200">Newest Tokens launched:</h2>
        <Button onClick={onCreateToken} className="bg-amber-200 hover:bg-amber-300 text-stone-900 font-semibold px-8">
          Create Token
        </Button>
      </div>

      <Card className="bg-stone-800 border-stone-600">
        <CardContent className="p-0">
          <div className="grid grid-cols-5 gap-4 p-4 border-b border-stone-600 text-amber-200 font-semibold text-sm">
            <div>TOKEN</div>
                            <div>CONTRACT</div>
            <div>MARKETCAP</div>
            <div>SOCIAL</div>
            <div>LINKS</div>
          </div>

          {/* Gestion des erreurs et états */}
          {!isValidFactoryAddress() ? (
            <div className="grid grid-cols-5 gap-4 p-8">
              <div className="col-span-5 text-center">
                <p className="text-stone-400">
                  Factory contract not configured. Please set NEXT_PUBLIC_FACTORY_ADDRESS in .env.local
                </p>
              </div>
            </div>
          ) : error ? (
            <div className="grid grid-cols-5 gap-4 p-8">
              <div className="col-span-5 text-center">
                <p className="text-red-400 mb-4">Error loading tokens</p>
                <Button 
                  onClick={() => refetch()} 
                  variant="outline" 
                  className="text-amber-200 border-amber-200"
                >
                  Retry
                </Button>
              </div>
            </div>
          ) : isLoading ? (
            <div className="grid grid-cols-5 gap-4 p-8">
              <div className="col-span-5 text-center">
                <Loader2 className="w-8 h-8 animate-spin text-amber-200 mx-auto mb-4" />
                <p className="text-stone-400">Loading tokens...</p>
              </div>
            </div>
          ) : !tokens || tokens.length === 0 ? (
            <div className="grid grid-cols-5 gap-4 p-8">
              <div className="col-span-5 text-center">
                <p className="text-stone-400">No tokens deployed yet</p>
              </div>
            </div>
          ) : (
            tokens.map((token, index) => (
              <TokenRow key={`${token.tokenAddress}-${index}`} token={token} index={index} />
            ))
          )}

          {/* Pagination */}
          {tokens && tokens.length > 0 && totalPages > 1 && (
          <div className="p-4 text-center">
            <div className="flex items-center justify-center space-x-8">
                <button 
                  onClick={handlePrevPage}
                  disabled={currentPage === 0}
                  className={`text-2xl font-bold cursor-pointer transition-colors ${
                    currentPage === 0 
                      ? 'text-stone-600 cursor-not-allowed' 
                      : 'text-amber-200 hover:text-amber-300'
                  }`}
                >
                  &lt;
                </button>
                <span className="text-stone-400 text-sm">
                  Page {currentPage + 1} of {totalPages}
                </span>
                <button 
                  onClick={handleNextPage}
                  disabled={currentPage >= totalPages - 1}
                  className={`text-2xl font-bold cursor-pointer transition-colors ${
                    currentPage >= totalPages - 1 
                      ? 'text-stone-600 cursor-not-allowed' 
                      : 'text-amber-200 hover:text-amber-300'
                  }`}
                >
                  &gt;
                </button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
