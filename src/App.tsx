import { BookOpen } from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-amber-50 flex flex-col items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center border-2 border-orange-100">
        <div className="bg-orange-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-orange-200">
          <BookOpen className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-orange-600 mb-2">Bible App</h1>
        <p className="text-amber-700 text-sm mb-6">PWA ready — Bible data loading soon</p>
        <div className="flex gap-3 justify-center">
          <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">React 19</span>
          <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">TypeScript</span>
          <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">PWA</span>
        </div>
      </div>
    </div>
  )
}

export default App