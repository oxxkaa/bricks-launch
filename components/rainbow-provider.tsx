'use client';

import { RainbowKitProvider, darkTheme } from '@rainbow-me/rainbowkit';
import { config, WagmiProvider, QueryClientProvider, queryClient } from '@/lib/config/rainbow';

// Import des styles CSS de RainbowKit
import '@rainbow-me/rainbowkit/styles.css';

interface RainbowProviderProps {
  children: React.ReactNode;
}

export function RainbowProvider({ children }: RainbowProviderProps) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider 
          theme={darkTheme({
            accentColor: '#fbbf24', // amber-400
            accentColorForeground: '#1c1917', // stone-900
            borderRadius: 'medium',
            fontStack: 'system',
          })}
          showRecentTransactions={true}
          modalSize="compact"
          // Masquer le sélecteur de réseau
          chains={config.chains}
          initialChain={config.chains[0]}
        >
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}