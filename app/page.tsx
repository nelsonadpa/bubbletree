import ScopeDeterminator from './components/ScopeDeterminator'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            SITI System
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Registry Intelligence Platform - Transform complex bureaucracy into simple steps
          </p>
        </header>

        <ScopeDeterminator />
      </div>
    </main>
  )
}
