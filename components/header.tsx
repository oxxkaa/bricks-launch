"use client"

import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { ConnectWalletButton } from "@/components/connect-wallet-button"

interface HeaderProps {
  onCreateToken?: () => void
}

export function Header({ onCreateToken }: HeaderProps) {
  return (
    <header className="bg-stone-900 border-b border-stone-700">
      <div className="container mx-auto px-4 py-4">
        <div className="grid grid-cols-3 items-center">
          {/* Logo à gauche - Clickable */}
          <div
            className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => (window.location.href = "/")}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-amber-200 to-amber-300 rounded-lg flex items-center justify-center">
              <span className="text-stone-900 font-bold text-lg">B</span>
            </div>
            <span className="text-amber-200 text-xl font-bold">BricksFi</span>
          </div>

          {/* Bouton centré au milieu */}
          <div className="flex justify-center">
            <Button
              className="bg-amber-200 hover:bg-amber-300 text-stone-900 font-semibold px-6 py-2"
              onClick={() => (window.location.href = "/claim-fees")}
            >
              Claim Fees
            </Button>
          </div>

          {/* Boutons à droite */}
          <div className="flex items-center justify-end space-x-3">
            <Button
              variant="outline"
              className="border-amber-200 text-amber-200 hover:bg-amber-200 hover:text-stone-900 bg-transparent"
              onClick={onCreateToken}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create
            </Button>
            <ConnectWalletButton />
          </div>
        </div>
      </div>
    </header>
  )
}
