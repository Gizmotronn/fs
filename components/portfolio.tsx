"use client"

import { useState } from "react"

const projects = [
  {
    id: 1,
    title: "CollabLab",
    description: "Peer-review platform for collaborative research",
    tags: ["Open Science", "Resources"],
    image: "/research-collaboration-platform.png",
  },
  {
    id: 2,
    title: "OreViz",
    description: "Advanced visualization suite for geological data",
    tags: ["Resources"],
    image: "/data-visualization-dashboard.png",
  },
  {
    id: 3,
    title: "SatLink",
    description: "Decentralized satellite data sharing network",
    tags: ["Space Hardware", "Open Science"],
    image: "/satellite-network-infrastructure.jpg",
  },
  {
    id: 4,
    title: "ResearchDAO",
    description: "Community-governed research funding protocol",
    tags: ["Open Science"],
    image: "/decentralized-funding-platform.jpg",
  },
  {
    id: 5,
    title: "DataMesh",
    description: "Distributed data management for research teams",
    tags: ["Resources"],
    image: "/distributed-data-storage.jpg",
  },
  {
    id: 6,
    title: "OrbitSync",
    description: "Real-time satellite telemetry streaming service",
    tags: ["Space Hardware"],
    image: "/satellite-telemetry-tracking.jpg",
  },
]

const tags = ["All", "Open Science", "Resources", "Space Hardware"]

export default function Portfolio() {
  const [activeTag, setActiveTag] = useState("All")

  const filteredProjects = activeTag === "All" ? projects : projects.filter((p) => p.tags.includes(activeTag))

  return (
    <section id="portfolio" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#268BCC] to-[#1a5a8a] mb-4">
            Our Work
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl">
            Pioneering tools and infrastructure advancing open science and decentralized research
          </p>
        </div>

        {/* Tag Filter */}
        <div className="flex flex-wrap gap-3 mb-12">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                activeTag === tag
                  ? "bg-gradient-to-r from-[#268BCC] to-blue-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-blue-50 border border-gray-200"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg hover:border-[#268BCC] transition duration-300"
            >
              <div className="relative h-48 bg-gray-200 overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#268BCC] mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gradient-to-r from-blue-50 to-blue-100 text-[#268BCC] text-sm font-semibold rounded-full border border-blue-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
