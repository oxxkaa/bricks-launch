export function TokenStats() {
  return (
    <div className="text-center mb-16 py-12">
      <div className="inline-flex items-center justify-center w-28 h-28 bg-gradient-to-br from-amber-200 to-amber-300 rounded-3xl mb-6 shadow-2xl">
        <span className="text-stone-900 font-bold text-4xl">B</span>
      </div>
      <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-amber-200 mb-4">$BRICKS</h1>
      
      <div className="flex flex-col items-center">
        <p className="text-lg text-stone-400 mb-2">Next Halving In:</p>
        <div className="flex items-center justify-center gap-3">
          <div className="bg-stone-800 rounded-lg px-3 py-1.5 min-w-[65px]">
            <div className="text-amber-200 text-2xl font-bold">42</div>
            <div className="text-stone-500 text-xs">Days</div>
          </div>
          <div className="bg-stone-800 rounded-lg px-3 py-1.5 min-w-[65px]">
            <div className="text-amber-200 text-2xl font-bold">12</div>
            <div className="text-stone-500 text-xs">Hours</div>
          </div>
          <div className="bg-stone-800 rounded-lg px-3 py-1.5 min-w-[65px]">
            <div className="text-amber-200 text-2xl font-bold">35</div>
            <div className="text-stone-500 text-xs">Minutes</div>
          </div>
          <div className="bg-stone-800 rounded-lg px-3 py-1.5 min-w-[65px]">
            <div className="text-amber-200 text-2xl font-bold">18</div>
            <div className="text-stone-500 text-xs">Seconds</div>
          </div>
        </div>
      </div>
    </div>
  )
}
