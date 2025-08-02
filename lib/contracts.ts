// Configuration des contrats pour BricksFi

export const CONTRACTS = {
  // Base network addresses
  FACTORY: process.env.NEXT_PUBLIC_FACTORY_ADDRESS || "", // Doit être défini dans .env.local
  POSITION_MANAGER: "0x03a520b32C04BF3bEEf7BEb72E919cf822Ed34f1" as const,
  WETH: "0x4200000000000000000000000000000000000006" as const,
  SWAP_ROUTER: "0x2626664c2603336E57B271c5C0b26F421741e481" as const,
} as const;

// Fonction pour vérifier si l'adresse Factory est valide
export function isValidFactoryAddress(): boolean {
  return CONTRACTS.FACTORY !== "" && Boolean(CONTRACTS.FACTORY.match(/^0x[a-fA-F0-9]{40}$/));
}

// Interface pour les données de token
export interface TokenInfo {
  tokenAddress: string;
  name: string;
  symbol: string;
  deployer: string;
  time: bigint;
  metadata: string;
  marketCapInETH: bigint;
}

// ABI pour le contrat Factory
export const FACTORY_ABI = [
  {
    name: 'deployBricks',
    type: 'function',
    stateMutability: 'payable',
    inputs: [
      { name: '_name', type: 'string' },
      { name: '_symbol', type: 'string' },
      { name: '_metadata', type: 'string' }
    ],
    outputs: [],
  },
  {
    name: 'getDeploysByPage',
    type: 'function',
    stateMutability: 'view',
    inputs: [
      { name: 'page', type: 'uint256' },
      { name: 'order', type: 'uint256' }
    ],
    outputs: [
      {
        name: '',
        type: 'tuple[]',
        components: [
          { name: 'tokenAddress', type: 'address' },
          { name: 'name', type: 'string' },
          { name: 'symbol', type: 'string' },
          { name: 'deployer', type: 'address' },
          { name: 'time', type: 'uint256' },
          { name: 'metadata', type: 'string' },
          { name: 'marketCapInETH', type: 'uint256' }
        ]
      }
    ],
  },
  {
    name: 'tokenCount',
    type: 'function',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'getBlocksUntilNextHalving',
    type: 'function',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'getCurrentDeploymentReward',
    type: 'function',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'platformCoin',
    type: 'function',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ name: '', type: 'address' }],
  },
  {
    name: 'findPositionId',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'tokenAddress', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'collectFees',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [{ name: 'tokenId', type: 'uint256' }],
    outputs: [
      { name: 'amount0', type: 'uint256' },
      { name: 'amount1', type: 'uint256' }
    ],
  }
] as const;

// ABI pour le contrat Token
export const TOKEN_ABI = [
  {
    name: 'getTokenPair',
    type: 'function',
    stateMutability: 'view',
    inputs: [],
    outputs: [
      { name: 'pool', type: 'address' },
      { name: 'token', type: 'address' },
      { name: 'factory', type: 'address' }
    ],
  }
] as const;