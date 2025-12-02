"use client"

export default function EventSection() {
  return (
    <section id="event" className="py-20 md:py-32 bg-gradient-to-br from-[#268BCC] via-blue-600 to-[#1a5a8a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="px-4 py-2 bg-[#E60005] bg-opacity-20 text-[#E60005] text-sm font-semibold rounded-full border border-[#E60005] border-opacity-30">
                Spring 2026
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight">DeSci Tallinn</h2>
            <p className="text-xl text-blue-100 max-w-lg">
              Join us in Tallinn for the premier global gathering of decentralized science enthusiasts, researchers, and
              builders. Connect, collaborate, and shape the future of open science.
            </p>
            <div className="flex gap-4 pt-4">
              <a
                href="https://tallinn.scroobl.es"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-white text-[#268BCC] rounded-lg font-semibold hover:bg-gray-100 hover:shadow-lg transition inline-block"
              >
                Learn More & Register
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#E60005] to-red-600 rounded-2xl opacity-15 blur-3xl"></div>
            <div className="relative bg-white bg-opacity-10 backdrop-blur border border-white border-opacity-20 rounded-2xl p-12">
              <div className="space-y-4 text-white">
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 18H5V8h14v13z" />
                  </svg>
                  <span className="text-lg">Spring 2026</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                  </svg>
                  <span className="text-lg">Tallinn, Estonia</span>
                </div>
                <p className="text-sm text-blue-100 pt-4 border-t border-white border-opacity-20">
                  The premier conference for decentralized science infrastructure, bringing together researchers,
                  developers, and innovators.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
