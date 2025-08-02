import { NextRequest, NextResponse } from 'next/server';
import { createPublicClient, http } from 'viem';
import { base } from 'viem/chains';

// Client pour Base network
const publicClient = createPublicClient({
  chain: base,
  transport: http(),
});

// ABI pour la fonction findPositionId
const FACTORY_ABI = [
  {
    name: 'findPositionId',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'tokenAddress', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }],
  }
] as const;

export async function POST(request: NextRequest) {
  try {
    const { factoryAddress, tokenAddress } = await request.json();

    if (!factoryAddress || !tokenAddress) {
      return NextResponse.json(
        { error: 'Factory address and token address are required' },
        { status: 400 }
      );
    }

    console.log('Finding position ID for token:', tokenAddress);

    // Appeler findPositionId sur le contrat factory
    const positionId = await publicClient.readContract({
      address: factoryAddress as `0x${string}`,
      abi: FACTORY_ABI,
      functionName: 'findPositionId',
      args: [tokenAddress as `0x${string}`],
    });

    console.log('Position ID found:', positionId.toString());

    return NextResponse.json({ 
      positionId: positionId.toString() 
    });

  } catch (error) {
    console.error('Error finding position ID:', error);
    
    // Vérifier si c'est une erreur de "Position not found"
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    if (errorMessage.includes('Position not found')) {
      return NextResponse.json(
        { error: 'No liquidity position found for this token' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to find position ID', details: errorMessage },
      { status: 500 }
    );
  }
}