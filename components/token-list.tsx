"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Copy } from "lucide-react"

const tokens = [
  {
    name: "BRICKSY",
    symbol: "BRICKSY",
    creator: "0x7b60...3607",
    contract: "0x0846...be78",
    image: "/placeholder.svg?height=40&width=40",
    marketcap: "$1.2M",
  },
  {
    name: "BuildToken",
    symbol: "BUILD",
    creator: "0x9c21...4f89",
    contract: "0x1234...5678",
    image: "/placeholder.svg?height=40&width=40",
    marketcap: "$850K",
  },
  {
    name: "LaunchPad",
    symbol: "LAUNCH",
    creator: "0x5d43...8901",
    contract: "0xabcd...efgh",
    image: "/placeholder.svg?height=40&width=40",
    marketcap: "$3.5M",
  },
]

interface TokenListProps {
  onCreateToken: () => void
}

export function TokenList({ onCreateToken }: TokenListProps) {
  const copyToClipboard = (text: string) => {
    // Vérifier si le navigateur est disponible (côté client uniquement)
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text)
        .then(() => {
          // On pourrait ajouter un toast ou une notification ici
          console.log('Adresse copiée !')
        })
        .catch(err => {
          console.error('Erreur lors de la copie :', err)
          // Méthode de secours si l'API clipboard échoue
          fallbackCopyToClipboard(text)
        })
    } else {
      // Méthode de secours pour les navigateurs qui ne supportent pas l'API clipboard
      fallbackCopyToClipboard(text)
    }
  }

  // Méthode alternative pour copier du texte
  const fallbackCopyToClipboard = (text: string) => {
    try {
      const textArea = document.createElement('textarea')
      textArea.value = text
      textArea.style.position = 'fixed'
      textArea.style.left = '-999999px'
      textArea.style.top = '-999999px'
      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      console.log('Adresse copiée (méthode alternative) !')
    } catch (err) {
      console.error('La copie a échoué :', err)
    }
  }

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold text-amber-200 mb-6">Newest Tokens launched:</h2>

      <div className="flex items-center justify-end mb-6">
        <Button onClick={onCreateToken} className="bg-amber-200 hover:bg-amber-300 text-stone-900 font-semibold px-8">
          Create Token
        </Button>
      </div>

      <Card className="bg-stone-800 border-stone-600">
        <CardContent className="p-0">
          <div className="grid grid-cols-4 gap-4 p-4 border-b border-stone-600 text-amber-200 font-semibold text-sm">
            <div>TOKEN</div>
            <div>CREATOR</div>
            <div>MARKETCAP</div>
            <div>SOCIALS</div>
          </div>

          {tokens.map((token, index) => (
            <div
              key={index}
              className="grid grid-cols-4 gap-4 p-4 border-b border-stone-600 last:border-b-0 hover:bg-stone-750 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <img src={token.image || "/placeholder.svg"} alt={token.name} className="w-10 h-10 rounded-lg" />
                <div>
                  <div className="text-amber-200 font-semibold">{token.name}</div>
                  <div className="text-stone-400 text-sm">{token.symbol}</div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-3 h-3 bg-amber-200 rounded-full mr-2"></div>
                <span className="text-stone-300 text-sm">{token.creator}</span>
                <button 
                  onClick={() => copyToClipboard(token.creator)}
                  className="ml-3 p-0.5 rounded-full hover:bg-stone-700 transition-colors"
                  title="Copier l'adresse du créateur"
                >
                  <Copy className="w-3 h-3 text-amber-200" />
                </button>
              </div>
              
              <div className="flex items-center">
                <span className="text-amber-200 font-semibold">{token.marketcap}</span>
              </div>

              <div className="flex items-center">
                <span className="text-stone-500">-</span>
              </div>
            </div>
          ))}

          <div className="p-4 text-center">
            <div className="flex items-center justify-center space-x-8">
              <button className="text-amber-200 hover:text-amber-300 text-2xl font-bold cursor-pointer">&lt;</button>
              <button className="text-amber-200 hover:text-amber-300 text-2xl font-bold cursor-pointer">&gt;</button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
