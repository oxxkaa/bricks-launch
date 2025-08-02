export function PromoBanner() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-gradient-to-r from-amber-200 to-amber-300 rounded-xl p-8">
        <div className="text-center">
          <h3 className="text-stone-900 text-3xl font-bold mb-4">🚀 Ready to Launch Your Token?</h3>
          <p className="text-stone-800 text-lg mb-6">
            Join thousands of successful projects already launched on BricksFi. Create, deploy, and manage your token
            with ease.
          </p>
          <div className="flex items-center justify-center space-x-8 text-stone-700">
            <div className="text-center">
              <div className="text-2xl font-bold">1000+</div>
              <div className="text-sm">Tokens Launched</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">$50M+</div>
              <div className="text-sm">Total Volume</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm">Support</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
