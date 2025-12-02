"use client"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex flex-col items-center justify-center px-4 py-12">
      <div className="text-center max-w-2xl mx-auto flex-grow flex flex-col justify-center">
        <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#268BCC] to-[#E60005] mb-6">
          Under Construction
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-12">
          We're building something amazing.
        </p>
        <a
          href="https://starsailors.space"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-4 bg-gradient-to-r from-[#268BCC] to-[#E60005] text-white font-semibold text-lg rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition duration-300 mb-16"
        >
          Play Star Sailors
        </a>

        {/* Powered By Section */}
        <div className="mt-8">
          <p className="text-sm font-semibold text-gray-500 tracking-widest mb-6">
            POWERED BY
          </p>
          <div className="flex items-center justify-center gap-12 mb-12">
            {/* Swiss Logo with embossed effect */}
            <div className="relative">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Swiss_new.svg/2560px-Swiss_new.svg.png"
                alt="Swiss"
                className="h-12 md:h-16 w-auto opacity-90 filter drop-shadow-[2px_2px_4px_rgba(0,0,0,0.15)] brightness-95"
                style={{
                  filter: 'drop-shadow(2px 2px 3px rgba(0,0,0,0.2)) drop-shadow(-1px -1px 2px rgba(255,255,255,0.8))'
                }}
              />
            </div>
            
            {/* Star Alliance Logo with embossed effect */}
            <div className="relative">
              <img
                src="https://logos-world.net/wp-content/uploads/2023/01/Star-Alliance-Logo.png"
                alt="Star Alliance"
                className="h-12 md:h-16 w-auto opacity-90 filter drop-shadow-[2px_2px_4px_rgba(0,0,0,0.15)] brightness-95"
                style={{
                  filter: 'drop-shadow(2px 2px 3px rgba(0,0,0,0.2)) drop-shadow(-1px -1px 2px rgba(255,255,255,0.8))'
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full text-center py-6">
        <p className="text-lg md:text-xl font-light text-gray-600 tracking-wide">
          Together. Better. Connected.
        </p>
      </footer>
    </main>
  )
}
