import React from 'react'
import { Zap, Sparkles } from 'lucide-react'

const HeroSection = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white overflow-hidden relative">



      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '700ms' }}
        ></div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-12">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-blue-400/30 bg-blue-950/40 backdrop-blur-sm mb-12">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <span className="text-gray-200 text-sm font-medium">
            Top-tier IT Service Provider
          </span>
        </div>

        {/* Main Layout */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 mt-8">

          {/* Left Content */}
          <div className="flex-1 max-w-2xl">
            <h1 className="text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Inavsys IT<br />Consultants
            </h1>

            <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-xl">
              Transforming businesses through innovative technology solutions.
              We deliver cutting-edge IT consulting, automation, and digital
              transformation services.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-16">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center gap-2 group">
                Get Started
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>

              <button className="px-8 py-4 bg-slate-800/50 border border-slate-700 rounded-full font-semibold text-lg hover:bg-slate-800 hover:border-slate-600 transition-all duration-300">
                Our Services
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-12">
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-1">500+</div>
                <div className="text-gray-400">Projects</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-1">200+</div>
                <div className="text-gray-400">Clients</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-1">15+</div>
                <div className="text-gray-400">Years</div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex-1 relative h-[600px] w-full max-w-xl">

            {/* Performance Card */}
            <div className="absolute top-0 right-0 w-64 bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 border border-slate-700/50 shadow-xl animate-float-delayed z-20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <span className="text-lg font-semibold text-white">Performance</span>
              </div>
              <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full animate-pulse"></div>
              </div>
            </div>

            {/* Center Card */}
            <div className="absolute top-40 left-1/2 -translate-x-1/2 w-40 h-40 bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500 rounded-3xl flex items-center justify-center shadow-2xl animate-float animate-pulse-glow z-10">
              <Zap className="w-20 h-20 text-white drop-shadow-lg" strokeWidth={2.5} />
            </div>

            {/* Cloud Card */}
            {/* Cloud Card */}
            <div className="absolute bottom-16 left-0 w-72 bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 border border-slate-700/50 shadow-xl animate-float-slow z-20">
              <div className="text-gray-400 text-sm mb-3">Cloud Solutions</div>
              <div className="space-y-3">
                <div className="h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full w-4/5"></div>
                <div className="h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full w-3/5"></div>
                <div className="h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full w-4/5"></div>
              </div>
            </div>

            {/* Floating Icons */}
            <div className="absolute top-24 left-8 w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg animate-float-delayed z-0">
              <Sparkles className="w-7 h-7 text-white" />
            </div>

            <div
              className="absolute top-80 right-20 w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg animate-float-slow z-0"
            >
              <Sparkles className="w-8 h-8 text-white" />
            </div>

            <div className="absolute bottom-4 left-1/2 w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg animate-float z-20">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cyan-400/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-cyan-400 rounded-full"></div>
        </div>
      </div>
    </div>
  )
}

export default HeroSection
