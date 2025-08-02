'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X } from "lucide-react";

import { isAddress } from "viem";

interface ClaimFeesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ClaimFeesModal({ isOpen, onClose }: ClaimFeesModalProps) {
  const [tokenAddress, setTokenAddress] = useState("");
  const [claimStatus, setClaimStatus] = useState<string>("");











  const handleClaimFees = async () => {
    // Ne fait rien pour le moment
    return;
  };

  const handleTokenAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTokenAddress(value);
    
    // Afficher le message quand une adresse valide est saisie
    if (value && isAddress(value)) {
      setClaimStatus("You have no tokens deployed yet");
    } else {
      setClaimStatus("");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg animate-in fade-in slide-in-from-bottom-4 duration-300">
        <Card className="bg-stone-800 border-stone-700">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl font-bold text-amber-200">
                Claim Fees
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="h-8 w-8 p-0 text-stone-400 hover:text-stone-200"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Token Address Input */}
            <div className="space-y-2">
              <Label htmlFor="tokenAddress" className="text-white font-medium">
                Token Address
              </Label>
              <Input
                id="tokenAddress"
                type="text"
                placeholder="0x..."
                value={tokenAddress}
                onChange={handleTokenAddressChange}
                className="bg-stone-700 border-stone-600 text-stone-100 placeholder:text-stone-400"
              />
              {tokenAddress && !isAddress(tokenAddress) && (
                <p className="text-red-400 text-sm">Please enter a valid Ethereum address</p>
              )}
            </div>

            {/* Status */}
            {claimStatus && (
              <div className={`p-3 rounded-lg text-sm font-medium ${
                claimStatus.includes("success") 
                  ? "bg-green-900/20 text-green-200 border border-green-800" 
                  : claimStatus.includes("Error") || claimStatus.includes("failed") || claimStatus.includes("not found")
                  ? "bg-red-900/20 text-red-200 border border-red-800"
                  : "bg-amber-900/20 text-amber-200 border border-amber-800"
              }`}>
                {claimStatus}
              </div>
            )}

            {/* Claim Button */}
            <Button
              onClick={handleClaimFees}
              disabled={true}
              className="w-full bg-amber-200 hover:bg-amber-300 text-stone-900 font-bold py-3 transition-all duration-200 opacity-50 cursor-not-allowed"
            >
              Claim Fees
            </Button>

            {/* Info */}
            <div className="bg-stone-700/50 rounded-lg p-4">
              <p className="text-stone-300 text-sm">
                <strong>Note:</strong> You can only claim fees for tokens you have created. 
                Enter the contract address of your token to claim accumulated trading fees.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}