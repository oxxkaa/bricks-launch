"use client"

import { Button } from "@/components/ui/button"
import { ConnectWalletButton } from "@/components/connect-wallet-button"
import Image from "next/image"

interface HeaderProps {
  onOpenClaimFees?: () => void;
}

export function Header({ onOpenClaimFees }: HeaderProps) {
  return (
    <header className="bg-stone-900 border-b border-stone-700">
      <div className="container mx-auto px-4 py-4">
        <div className="grid grid-cols-3 items-center">
          {/* Logo à gauche - Clickable */}
          <div
            className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => (window.location.href = "/")}
          >
            <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center">
              <Image 
                src="/bricks-logo.png" 
                alt="Bricks Logo" 
                width={40} 
                height={40}
                className="object-contain"
              />
            </div>
            <span className="text-amber-200 text-xl font-bold">BricksFi</span>
          </div>

          {/* Bouton centré au milieu */}
          <div className="flex justify-center">
            <Button
              className="bg-amber-200 hover:bg-amber-300 text-stone-900 font-semibold px-6 py-2"
              onClick={onOpenClaimFees}
            >
              Claim Fees
            </Button>
          </div>

          {/* Boutons à droite */}
          <div className="flex items-center justify-end">
            <ConnectWalletButton />
          </div>
        </div>
      </div>
    </header>
  )
}
