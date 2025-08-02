'use client';

import { getDefaultConfig, darkTheme } from '@rainbow-me/rainbowkit';
import {
  argentWallet,
  trustWallet,
  ledgerWallet,
  metaMaskWallet,
  walletConnectWallet,
  coinbaseWallet,
  braveWallet,
  injectedWallet,
  rabbyWallet,
  zerionWallet,
  rainbowWallet,
  okxWallet,
  phantomWallet,
  bitgetWallet,
  imTokenWallet,
  oneKeyWallet,
} from '@rainbow-me/rainbowkit/wallets';
import { mainnet, base } from 'wagmi/chains';
import { QueryClient } from '@tanstack/react-query';
import { WagmiProvider } from 'wagmi';
import { QueryClientProvider } from '@tanstack/react-query';

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'YOUR_PROJECT_ID';

export const config = getDefaultConfig({
  appName: 'Wraps Finance',
  projectId,
  wallets: [
    {
      groupName: 'Popular',
      wallets: [
        metaMaskWallet,
        walletConnectWallet,
        coinbaseWallet,
        rainbowWallet,
      ],
    },
    {
      groupName: 'More Wallets',
      wallets: [
        trustWallet,
        argentWallet,
        ledgerWallet,
        braveWallet,
        rabbyWallet,
        zerionWallet,
        okxWallet,
        phantomWallet,
        bitgetWallet,
        imTokenWallet,
        oneKeyWallet,
        injectedWallet,
      ],
    },
  ],
  chains: [mainnet, base],
  ssr: true,
});

export const customTheme = darkTheme({
  accentColor: '#facc15', // yellow-400
  accentColorForeground: '#000000', // black text on yellow
  borderRadius: 'large',
  fontStack: 'system',
  overlayBlur: 'small',
});

// Custom theme override
customTheme.colors.modalBackground = '#09090b'; // zinc-950
customTheme.colors.modalBorder = '#27272a'; // zinc-800
customTheme.colors.generalBorder = '#27272a'; // zinc-800
customTheme.colors.modalText = '#fafafa'; // zinc-50
customTheme.colors.modalTextSecondary = '#a1a1aa'; // zinc-400
customTheme.colors.profileAction = '#18181b'; // zinc-900
customTheme.colors.profileActionHover = '#27272a'; // zinc-800
customTheme.colors.profileForeground = '#fafafa'; // zinc-50
customTheme.colors.selectedOptionBorder = '#facc15'; // yellow-400
customTheme.colors.standby = '#71717a'; // zinc-500

// Créer une instance de QueryClient pour React Query
export const queryClient = new QueryClient();

// Exporter les providers nécessaires
export { WagmiProvider, QueryClientProvider }; 