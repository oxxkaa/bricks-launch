"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Upload, X } from "lucide-react"

interface CreateTokenModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CreateTokenModal({ isOpen, onClose }: CreateTokenModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    symbol: "",
    website: "",
    twitter: "",
    telegram: "",
    logo: null as File | null,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    setFormData((prev) => ({ ...prev, logo: file }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Token creation data:", formData)
    // Ici on ajouterait la logique de création du token
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <Card className="bg-stone-800 border-stone-600">
          <CardHeader className="relative">
            <Button
              onClick={onClose}
              variant="ghost"
              size="sm"
              className="absolute right-4 top-4 text-stone-400 hover:text-amber-200"
            >
              <X className="w-5 h-5" />
            </Button>
            <CardTitle className="text-2xl font-bold text-amber-200 text-center">Create Your Token</CardTitle>
            <p className="text-stone-400 text-center">Launch your token on BricksFi in minutes</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Token Logo */}
              <div>
                <Label className="text-amber-200 mb-2 block">Token Logo</Label>
                <div className="border-2 border-dashed border-stone-600 rounded-lg p-6 text-center">
                  {formData.logo ? (
                    <div className="flex items-center justify-center space-x-4">
                      <img
                        src={URL.createObjectURL(formData.logo) || "/placeholder.svg"}
                        alt="Token logo"
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setFormData((prev) => ({ ...prev, logo: null }))}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <div>
                      <Upload className="w-8 h-8 text-stone-400 mx-auto mb-2" />
                      <p className="text-stone-400 mb-2">Upload your token logo</p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                        id="logo-upload"
                      />
                      <Label htmlFor="logo-upload" className="cursor-pointer">
                        <Badge className="bg-amber-200 hover:bg-amber-300 text-stone-900">Choose File</Badge>
                      </Label>
                    </div>
                  )}
                </div>
              </div>

              {/* Token Name & Symbol */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name" className="text-amber-200 mb-2 block">
                    Token Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., BricksCoin"
                    className="bg-stone-700 border-stone-600 text-amber-200"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="symbol" className="text-amber-200 mb-2 block">
                    Token Symbol *
                  </Label>
                  <Input
                    id="symbol"
                    name="symbol"
                    value={formData.symbol}
                    onChange={handleInputChange}
                    placeholder="e.g., BRICK"
                    className="bg-stone-700 border-stone-600 text-amber-200"
                    required
                  />
                </div>
              </div>

              {/* Social Links */}
              <div className="space-y-4">
                <h3 className="text-amber-200 font-semibold">Social Links (Optional)</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="website" className="text-amber-200 mb-2 block">
                      Website
                    </Label>
                    <Input
                      id="website"
                      name="website"
                      value={formData.website}
                      onChange={handleInputChange}
                      placeholder="https://yourwebsite.com"
                      className="bg-stone-700 border-stone-600 text-amber-200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="twitter" className="text-amber-200 mb-2 block">
                      Twitter
                    </Label>
                    <Input
                      id="twitter"
                      name="twitter"
                      value={formData.twitter}
                      onChange={handleInputChange}
                      placeholder="@yourhandle"
                      className="bg-stone-700 border-stone-600 text-amber-200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="telegram" className="text-amber-200 mb-2 block">
                      Telegram
                    </Label>
                    <Input
                      id="telegram"
                      name="telegram"
                      value={formData.telegram}
                      onChange={handleInputChange}
                      placeholder="@yourtelegram"
                      className="bg-stone-700 border-stone-600 text-amber-200"
                    />
                  </div>
                </div>
              </div>

              {/* Creation Fee */}
              <div className="bg-stone-700 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-amber-200 font-semibold">Creation Fee</h4>
                    <p className="text-stone-400 text-sm">One-time fee to deploy your token</p>
                  </div>
                  <div className="text-right">
                    <div className="text-amber-200 font-bold text-lg">0.1 ETH</div>
                    <div className="text-stone-400 text-sm">≈ $250</div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-amber-200 hover:bg-amber-300 text-stone-900 font-bold py-3 text-lg"
              >
                🚀 Create Token
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
