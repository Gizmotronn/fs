"use client"

export default function Hero() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-white via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#268BCC] to-[#1a5a8a] leading-tight">
              Infrastructure for Open Science
            </h1>
            <p className="text-xl text-gray-600 max-w-lg">
              Decentralized tools for research collaboration, data visualization, and space technology that empower the
              scientific community.
            </p>
            <div className="flex gap-4 pt-4 flex-wrap">
              <button className="px-8 py-3 bg-gradient-to-r from-[#268BCC] to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200">
                Get Started
              </button>
              <button className="px-8 py-3 border-2 border-[#268BCC] text-[#268BCC] rounded-lg font-semibold hover:bg-blue-50 transition-all duration-200">
                Learn More
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <svg
  xmlns="http://www.w3.org/2000/svg"
  width="256"
  height="256"
  viewBox="0 0 512 512"
  fill="none"
>
  <path
    d="M32 320c32 32 80 48 128 48h256c35 0 64-29 64-64 0-17-7-33-19-45l-53-53c14-14 22-33 22-55v-8c0-9-7-16-16-16-14 0-27 4-38 12l-41 31c-1-28-16-54-39-70l-10-7c-6-4-15-2-19 5-7 12-18 22-30 28-5-22-20-41-40-52l-9-5c-8-4-17-1-22 7-8 13-20 23-34 29-7-21-23-38-43-47l-11-5c-10-4-21 3-22 14-2 18-9 36-21 51-8 10-13 23-13 36 0 20 8 39 22 53-27 10-49 30-60 56l-2 6c-3 8 0 17 7 22z"
    fill="#4B463F"
    stroke="#1E1E1E"
    strokeWidth="20"
    strokeLinejoin="round"
  />
  <path
    d="M128 368c0-31 25-56 56-56h40c31 0 56 25 56 56"
    fill="#8C6E63"
    stroke="#1E1E1E"
    strokeWidth="20"
    strokeLinejoin="round"
  />
  <path
    d="M288 320c22-54 66-88 120-88l64 64c12 12 19 28 19 45 0 35-29 64-64 64H320"
    fill="#F4D4BD"
    stroke="#1E1E1E"
    strokeWidth="20"
    strokeLinejoin="round"
  />
  <circle cx="360" cy="296" r="16" fill="#1E1E1E" />
  <circle cx="448" cy="336" r="20" fill="#1E1E1E" />

  {/* quills */}
  <rect x="176" y="256" width="20" height="40" rx="10" fill="#A98A76" />
  <rect x="216" y="232" width="20" height="40" rx="10" fill="#A98A76" />
  <rect x="256" y="248" width="20" height="40" rx="10" fill="#A98A76" />
  <rect x="296" y="216" width="20" height="40" rx="10" fill="#A98A76" />
  <rect x="152" y="216" width="20" height="40" rx="10" fill="#A98A76" />
  <rect x="112" y="240" width="20" height="40" rx="10" fill="#A98A76" />
</svg>
          </div>
        </div>
      </div>
    </section>
  )
}
