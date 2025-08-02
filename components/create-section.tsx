import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function CreateSection() {
  return (
    <div className="mt-16">
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute top-6 left-6">
          <Badge className="bg-green-600 text-white">🔗 ETH Supported</Badge>
        </div>

        <div className="relative z-10 max-w-2xl">
          <p className="text-black/80 text-lg mb-2">Join the BricksFi Ecosystem</p>
          <h2 className="text-5xl md:text-6xl font-bold text-black mb-8">CREATE A TOKEN</h2>

          <Button className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-3">Create</Button>
        </div>

        {/* Character illustration placeholder */}
        <div className="absolute right-8 bottom-0 w-32 h-32 bg-black/10 rounded-full flex items-center justify-center">
          <span className="text-4xl">🧱</span>
        </div>
      </div>
    </div>
  )
}
