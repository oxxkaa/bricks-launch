import { MessageSquare, Globe, BookOpen } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-stone-900 border-t border-stone-700 mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:justify-between items-center">
          <div className="text-stone-500 mb-6 md:mb-0">
            <p>&copy; 2025 BricksFi. All rights reserved.</p>
          </div>
          
          <div className="flex items-center space-x-6">
            <a 
              href="https://t.me/bricksfinance_eth" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center text-stone-400 hover:text-stone-200 transition-colors"
            >
              <MessageSquare className="w-5 h-5 mb-1" />
              <span className="text-sm">Telegram</span>
            </a>
            <a 
              href="https://x.com/bricksfinance" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center text-stone-400 hover:text-stone-200 transition-colors"
            >
              <Globe className="w-5 h-5 mb-1" />
              <span className="text-sm">X</span>
            </a>
            <a 
              href="https://bricksfi.gitbook.io/bricksfi/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center text-stone-400 hover:text-stone-200 transition-colors"
            >
              <BookOpen className="w-5 h-5 mb-1" />
              <span className="text-sm">Docs</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
