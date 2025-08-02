"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { TokenStats } from "@/components/token-stats"
import { TokenList } from "@/components/token-list"
import { CreateTokenModal } from "@/components/create-token-modal"
import { PromoBanner } from "@/components/promo-banner"
import { Footer } from "@/components/footer"

export default function HomePage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-stone-900">
      <Header onCreateToken={() => setIsCreateModalOpen(true)} />
      <main className="container mx-auto px-4 py-16">
        <TokenStats />
        <TokenList onCreateToken={() => setIsCreateModalOpen(true)} />
      </main>
      <PromoBanner />
      <Footer />

      <CreateTokenModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  )
}
