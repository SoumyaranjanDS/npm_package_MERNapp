import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-white text-black px-4 sm:px-8 md:px-16 lg:px-24 font-sans">
      <div className="w-full h-full flex flex-col items-center justify-center space-y-8 md:space-y-12 text-center py-20">
        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-6xl font-extrabold tracking-tighter leading-tight">
          MERN App
        </h1>
        
        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-500 max-w-3xl">
          Powered by Vite, React, Tailwind v4, Express & MongoDB.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-6 pt-5 md:pt-7">
          <button
            onClick={() => setCount((count) => count + 1)}
            className="rounded-lg border-2 border-black bg-black px-8 py-4 text-lg md:text-xl font-semibold text-white hover:bg-white hover:text-black transition-all duration-300 ease-in-out w-full sm:w-auto"
          >
            Count is {count}
          </button>
          
          <p className="text-base md:text-lg text-gray-400">
            Edit <code className="font-mono bg-gray-100 px-2 py-1 rounded-md text-black border border-gray-200">src/App.jsx</code> to test HMR
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
