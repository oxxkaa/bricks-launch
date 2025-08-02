"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Upload, X } from "lucide-react"

export function CreateTokenForm() {
  const [formData, setFormData] = useState({
    name: "",
    symbol: "",
    description: "",
    totalSupply: "",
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
  }

  return (
    <div className="mt-12">
      <Card className="bg-gray-800 border-gray-700 max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-white text-center">Create Your Token</CardTitle>
          <p className="text-gray-400 text-center">Launch your token on BricksFi in minutes</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Token Logo */}
            <div>
              <Label className="text-white mb-2 block">Token Logo</Label>
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center">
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
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-400 mb-2">Upload your token logo</p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                      id="logo-upload"
                    />
                    <Label htmlFor="logo-upload" className="cursor-pointer">
                      <Badge className="bg-orange-600 hover:bg-orange-700">Choose File</Badge>
                    </Label>
                  </div>
                )}
              </div>
            </div>

            {/* Token Name & Symbol */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name" className="text-white mb-2 block">
                  Token Name *
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g., BricksCoin"
                  className="bg-gray-700 border-gray-600 text-white"
                  required
                />
              </div>
              <div>
                <Label htmlFor="symbol" className="text-white mb-2 block">
                  Token Symbol *
                </Label>
                <Input
                  id="symbol"
                  name="symbol"
                  value={formData.symbol}
                  onChange={handleInputChange}
                  placeholder="e.g., BRICK"
                  className="bg-gray-700 border-gray-600 text-white"
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <Label htmlFor="description" className="text-white mb-2 block">
                Description
              </Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe your token and its utility..."
                className="bg-gray-700 border-gray-600 text-white min-h-[100px]"
              />
            </div>

            {/* Total Supply */}
            <div>
              <Label htmlFor="totalSupply" className="text-white mb-2 block">
                Total Supply *
              </Label>
              <Input
                id="totalSupply"
                name="totalSupply"
                type="number"
                value={formData.totalSupply}
                onChange={handleInputChange}
                placeholder="e.g., 1000000000"
                className="bg-gray-700 border-gray-600 text-white"
                required
              />
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <h3 className="text-white font-semibold">Social Links (Optional)</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="website" className="text-white mb-2 block">
                    Website
                  </Label>
                  <Input
                    id="website"
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    placeholder="https://yourwebsite.com"
                    className="bg-gray-700 border-gray-600 text-white"
                  />
                </div>
                <div>
                  <Label htmlFor="twitter" className="text-white mb-2 block">
                    Twitter
                  </Label>
                  <Input
                    id="twitter"
                    name="twitter"
                    value={formData.twitter}
                    onChange={handleInputChange}
                    placeholder="@yourhandle"
                    className="bg-gray-700 border-gray-600 text-white"
                  />
                </div>
                <div>
                  <Label htmlFor="telegram" className="text-white mb-2 block">
                    Telegram
                  </Label>
                  <Input
                    id="telegram"
                    name="telegram"
                    value={formData.telegram}
                    onChange={handleInputChange}
                    placeholder="@yourtelegram"
                    className="bg-gray-700 border-gray-600 text-white"
                  />
                </div>
              </div>
            </div>

            {/* Creation Fee */}
            <div className="bg-gray-700 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-white font-semibold">Creation Fee</h4>
                  <p className="text-gray-400 text-sm">One-time fee to deploy your token</p>
                </div>
                <div className="text-right">
                  <div className="text-green-400 font-bold text-lg">0.1 ETH</div>
                  <div className="text-gray-400 text-sm">≈ $250</div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-3 text-lg"
            >
              🚀 Create Token
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
