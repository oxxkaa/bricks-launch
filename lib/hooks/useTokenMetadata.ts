import { useState, useEffect } from 'react';

interface TokenMetadata {
  name: string;
  symbol: string;
  description?: string;
  image: string;
  showName: boolean;
  twitter?: string;
  website?: string;
  telegram?: string;
}

export function useTokenMetadata(metadataUrl: string) {
  const [metadata, setMetadata] = useState<TokenMetadata | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!metadataUrl) {
      setLoading(false);
      return;
    }

    async function fetchMetadata() {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(metadataUrl);
        if (!response.ok) {
          throw new Error(`Failed to fetch metadata: ${response.status}`);
        }
        
        const data = await response.json();
        setMetadata(data);
      } catch (err) {
        console.error('Error fetching metadata:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }

    fetchMetadata();
  }, [metadataUrl]);

  return { metadata, loading, error };
}