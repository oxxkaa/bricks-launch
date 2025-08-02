"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CreateTokenModal } from "@/components/create-token-modal"

const userTokens = [
  {
    name: "BRICKSY",
    symbol: "BRICKSY",
    fees: "0.8",
    image: "/placeholder.svg?height=40&width=40",
  },
  {
    name: "BuildToken",
    symbol: "BUILD",
    fees: "1.2",
    image: "/placeholder.svg?height=40&width=40",
  },
  {
    name: "LaunchPad",
    symbol: "LAUNCH",
    fees: "0.45",
    image: "/placeholder.svg?height=40&width=40",
  },
]

export default function ClaimFeesPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const totalFees = userTokens.reduce((sum, token) => sum + Number.parseFloat(token.fees), 0).toFixed(2)

  const handleClaim = async () => {
    setIsLoading(true)
    // Simuler une transaction
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
    // Ici on ajouterait la logique de claim réelle
    alert("Fees claimed successfully!")
  }

  return (
    <div className="min-h-screen bg-stone-900">
      <Header onCreateToken={() => setIsCreateModalOpen(true)} />

      <main className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Section Claim Fees - Gauche */}
          <div className="flex justify-center">
            <Card className="bg-stone-800 border-stone-600 w-full max-w-md h-full flex flex-col">
              <CardHeader className="text-center">
                <CardTitle className="text-3xl font-bold text-amber-200 mb-2">Claim Fees</CardTitle>
                <p className="text-stone-400">Your accumulated deployment fees</p>
              </CardHeader>

              <CardContent className="space-y-6 flex-1 flex flex-col justify-between">
                <div className="space-y-6">
                  {/* Montant claimable */}
                  <div className="text-center bg-stone-700 rounded-xl p-6">
                    <div className="text-stone-400 text-sm mb-2">Available to claim</div>
                    <div className="text-4xl font-bold text-amber-200 mb-2">{totalFees} ETH</div>
                    <div className="text-stone-500 text-sm">≈ ${(Number.parseFloat(totalFees) * 2500).toFixed(2)}</div>
                  </div>

                  {/* Détails des fees */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-stone-400">Tokens Deployed:</span>
                      <span className="text-amber-200">{userTokens.length}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-stone-400">Total Deployment Fees:</span>
                      <span className="text-amber-200">{totalFees} ETH</span>
                    </div>
                    <div className="border-t border-stone-600 pt-2">
                      <div className="flex justify-between items-center font-semibold">
                        <span className="text-stone-300">Available:</span>
                        <span className="text-amber-200">{totalFees} ETH</span>
                      </div>
                    </div>
                  </div>

                  {/* Status */}
                  <div className="flex items-center justify-center">
                    <Badge className="bg-amber-200 text-stone-900">Ready to Claim</Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Bouton Claim */}
                  <Button
                    onClick={handleClaim}
                    disabled={isLoading || Number.parseFloat(totalFees) === 0}
                    className="w-full bg-amber-200 hover:bg-amber-300 text-stone-900 font-bold py-3 text-lg"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-stone-900 mr-2"></div>
                        Claiming...
                      </div>
                    ) : (
                      `Claim ${totalFees} ETH`
                    )}
                  </Button>

                  {/* Info */}
                  <div className="text-center text-xs text-stone-500">
                    Fees are earned from token deployments on BricksFi
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Section Tokens Créés - Droite */}
          <div className="flex flex-col h-full">
            <h2 className="text-2xl font-bold text-amber-200 mb-6">Your Created Tokens</h2>

            <Card className="bg-stone-800 border-stone-600 flex-1 flex flex-col">
              <CardContent className="p-0 flex-1 flex flex-col">
                <div className="grid grid-cols-2 gap-4 p-4 border-b border-stone-600 text-amber-200 font-semibold text-sm">
                  <div>TOKEN</div>
                  <div className="text-right">FEES EARNED</div>
                </div>

                <div className="flex-1">
                  {userTokens.length > 0 ? (
                    userTokens.map((token, index) => (
                      <div
                        key={index}
                        className="grid grid-cols-2 gap-4 p-4 border-b border-stone-600 last:border-b-0 hover:bg-stone-750 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <img
                            src={token.image || "/placeholder.svg"}
                            alt={token.name}
                            className="w-10 h-10 rounded-lg"
                          />
                          <div>
                            <div className="text-amber-200 font-semibold">{token.name}</div>
                            <div className="text-stone-400 text-sm">{token.symbol}</div>
                          </div>
                        </div>

                        <div className="flex items-center justify-end">
                          <span className="text-amber-200 font-semibold">{token.fees} ETH</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center flex-1 flex items-center justify-center flex-col">
                      <div className="text-stone-400 mb-4">No tokens created yet</div>
                      <Button
                        onClick={() => (window.location.href = "/")}
                        className="bg-amber-200 hover:bg-amber-300 text-stone-900"
                      >
                        Create Your First Token
                      </Button>
                    </div>
                  )}
                </div>

                {userTokens.length > 0 && (
                  <div className="p-4 bg-stone-750 mt-auto border-t border-stone-600">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-stone-400">Total Tokens:</span>
                      <span className="text-amber-200 font-semibold">{userTokens.length}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm mt-1">
                      <span className="text-stone-400">Total Fees Earned:</span>
                      <span className="text-amber-200 font-semibold">{totalFees} ETH</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />

      <CreateTokenModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  )
}
