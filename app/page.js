'use client'
import { useEffect, useRef } from 'react'
import Head from 'next/head'

export default function Home() {
  const phoneRef = useRef(null)
  const desktopRef = useRef(null)
  const section1Ref = useRef(null)
  const section2Ref = useRef(null)
  const section3Ref = useRef(null)
  const section4Ref = useRef(null)

  useEffect(() => {
    // Load GSAP and ScrollTrigger
    const loadGSAP = async () => {
      // Load main GSAP
      await new Promise((resolve) => {
        const script = document.createElement('script')
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js'
        script.onload = resolve
        document.head.appendChild(script)
      })

      // Load ScrollTrigger
      await new Promise((resolve) => {
        const scrollScript = document.createElement('script')
        scrollScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js'
        scrollScript.onload = resolve
        document.head.appendChild(scrollScript)
      })

      // Initialize animations
      if (window.gsap && window.ScrollTrigger) {
        window.gsap.registerPlugin(window.ScrollTrigger)
        initAnimations()
      }
    }

    loadGSAP()

    function initAnimations() {
      const gsap = window.gsap
      const ScrollTrigger = window.ScrollTrigger

      // Create timeline for phone movement
      const phoneTimeline = gsap.timeline()
      
      // Phone: Hero -> Section 3 (left side)
      phoneTimeline.to(phoneRef.current, {
        scrollTrigger: {
          trigger: section3Ref.current,
          start: 'top 80%',
          end: 'top 20%',
          scrub: 1,
          markers: false
        },
        x: -600,
        y: 800,
        scale: 0.8,
        rotation: 10,
        ease: 'power2.inOut'
      })

      // Desktop: Hero -> Section 2 (right side)
      gsap.to(desktopRef.current, {
        scrollTrigger: {
          trigger: section2Ref.current,
          start: 'top 80%',
          end: 'top 20%',
          scrub: 1,
          markers: false
        },
        x: 100,
        y: 600,
        scale: 0.7,
        ease: 'power2.inOut'
      })

      // Desktop: Section 2 -> Section 3 (right side)
      gsap.to(desktopRef.current, {
        scrollTrigger: {
          trigger: section3Ref.current,
          start: 'top 80%',
          end: 'top 20%',
          scrub: 1,
          markers: false
        },
        x: 200,
        y: 1200,
        scale: 0.6,
        ease: 'power2.inOut'
      })

      // Desktop: Section 3 -> Section 4 (right side)
      gsap.to(desktopRef.current, {
        scrollTrigger: {
          trigger: section4Ref.current,
          start: 'top 80%',
          end: 'top 20%',
          scrub: 1,
          markers: false
        },
        x: 150,
        y: 1800,
        scale: 0.5,
        ease: 'power2.inOut'
      })

      // Refresh ScrollTrigger
      ScrollTrigger.refresh()
    }
  }, [])

  return (
    <>
      <Head>
        <title>GameLearn - Educational Games for Kids</title>
        <meta name="description" content="Fun educational games for children to learn subjects through play" />
      </Head>

      <div className="min-h-screen bg-white">
        {/* Fixed Navbar */}
        <nav className="fixed top-0 left-0 w-full bg-white shadow-lg z-50 px-4 md:px-8 py-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-green-500 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-xl">GL</span>
              </div>
              <span className="text-2xl font-bold" style={{color: '#7559DA'}}>GameLearn</span>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2 border-2 border-gray-300 rounded-lg text-gray-700 hover:border-gray-400 transition-colors">
                Login
              </button>
              <button className="px-6 py-2 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity" style={{backgroundColor: '#58cc02'}}>
                Sign Up
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section ref={section1Ref} className="pt-24 pb-16 px-4 md:px-8 relative overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-6">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight" style={{color: '#7559DA'}}>
                  Learn Through Play
                </h1>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  Transform your child's learning journey with interactive games that make education fun and engaging. 
                  From math puzzles to science adventures, we make learning an exciting quest.
                </p>
                <button className="px-8 py-4 text-lg font-semibold text-white rounded-lg hover:opacity-90 transition-opacity" style={{backgroundColor: '#58cc02'}}>
                  Start Learning Now
                </button>
              </div>

              {/* Right Mockups - Fixed positioned for animation */}
              <div className="relative h-96 md:h-[500px]">
                {/* Phone Mockup - will move to section 3 */}
                <div 
                  ref={phoneRef}
                  className="fixed top-32 right-16 w-32 md:w-40 h-64 md:h-80 bg-black rounded-3xl p-2 shadow-2xl z-30"
                  style={{transform: 'rotate(-10deg)'}}
                >
                  <div className="w-full h-full bg-gradient-to-b from-purple-400 to-green-400 rounded-3xl p-4 flex flex-col">
                    <div className="bg-white/20 rounded-xl p-3 mb-3">
                      <div className="text-white text-xs font-bold">Math Quest</div>
                      <div className="bg-white/30 rounded-lg mt-2 h-8"></div>
                    </div>
                    <div className="flex-1 bg-white/20 rounded-xl p-3">
                      <div className="grid grid-cols-2 gap-2 h-full">
                        <div className="bg-white/40 rounded-lg"></div>
                        <div className="bg-white/40 rounded-lg"></div>
                        <div className="bg-white/40 rounded-lg"></div>
                        <div className="bg-white/40 rounded-lg"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Desktop Mockup - will move through sections */}
                <div 
                  ref={desktopRef}
                  className="fixed top-40 right-0 w-64 md:w-80 h-40 md:h-48 bg-gray-800 rounded-t-xl shadow-2xl z-20"
                >
                  <div className="w-full h-full bg-gradient-to-r from-purple-500 to-green-400 rounded-t-xl p-4">
                    <div className="bg-white/20 rounded-lg h-8 mb-3"></div>
                    <div className="grid grid-cols-3 gap-3 h-20">
                      <div className="bg-white/30 rounded-lg"></div>
                      <div className="bg-white/30 rounded-lg"></div>
                      <div className="bg-white/30 rounded-lg"></div>
                    </div>
                  </div>
                  <div className="w-full h-4 bg-gray-800 rounded-b-xl relative">
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-2 bg-gray-600 rounded-t-lg"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2 - Interactive Learning */}
        <section ref={section2Ref} className="py-20 px-4 md:px-8 bg-gray-50 relative min-h-screen">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{color: '#7559DA'}}>
                  Interactive Learning
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  Our games adapt to your child's learning pace, providing personalized challenges that keep them engaged and motivated. 
                  Watch as complex concepts become simple through play-based learning.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full" style={{backgroundColor: '#58cc02'}}></div>
                    <span className="text-gray-700">Adaptive difficulty levels</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full" style={{backgroundColor: '#58cc02'}}></div>
                    <span className="text-gray-700">Real-time progress tracking</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full" style={{backgroundColor: '#58cc02'}}></div>
                    <span className="text-gray-700">Instant feedback system</span>
                  </div>
                </div>
              </div>
              <div className="h-64 md:h-80 relative flex items-center justify-center">
                <div className="text-gray-400 text-lg">Desktop mockup appears here on scroll</div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3 - Comprehensive Subjects */}
        <section ref={section3Ref} className="py-20 px-4 md:px-8 bg-white relative min-h-screen">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
              <div className="h-64 md:h-80 relative flex items-center justify-center">
                <div className="text-gray-400 text-lg">Phone mockup appears here</div>
              </div>
              
              <div className="text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{color: '#7559DA'}}>
                  Comprehensive Subjects
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  From mathematics and science to language arts and social studies, our comprehensive curriculum covers all essential subjects 
                  with age-appropriate games and activities.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-purple-100 rounded-lg p-4">
                    <div className="text-2xl mb-2">🔢</div>
                    <div className="font-semibold text-purple-700">Math</div>
                  </div>
                  <div className="bg-green-100 rounded-lg p-4">
                    <div className="text-2xl mb-2">🔬</div>
                    <div className="font-semibold text-green-700">Science</div>
                  </div>
                  <div className="bg-blue-100 rounded-lg p-4">
                    <div className="text-2xl mb-2">📚</div>
                    <div className="font-semibold text-blue-700">Reading</div>
                  </div>
                  <div className="bg-yellow-100 rounded-lg p-4">
                    <div className="text-2xl mb-2">🌍</div>
                    <div className="font-semibold text-yellow-700">Geography</div>
                  </div>
                </div>
              </div>

              <div className="h-64 md:h-80 relative flex items-center justify-center">
                <div className="text-gray-400 text-lg">Desktop mockup continues here</div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4 - Progress Tracking */}
        <section ref={section4Ref} className="py-20 px-4 md:px-8 bg-gray-50 relative min-h-screen">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{color: '#7559DA'}}>
                  Progress Tracking
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  Keep track of your child's learning journey with detailed progress reports and achievements. 
                  Celebrate milestones and identify areas for improvement with our comprehensive analytics dashboard.
                </p>
                <div className="space-y-6">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-gray-700">Math Skills</span>
                      <span className="text-sm text-gray-500">85%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="h-2 rounded-full" style={{backgroundColor: '#58cc02', width: '85%'}}></div>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-gray-700">Reading</span>
                      <span className="text-sm text-gray-500">92%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="h-2 rounded-full" style={{backgroundColor: '#58cc02', width: '92%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-64 md:h-80 relative flex items-center justify-center">
                <div className="text-gray-400 text-lg">Desktop mockup ends here</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 md:px-8 bg-gradient-to-r from-purple-600 to-green-500">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Learning?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of parents who have revolutionized their children's education through play
            </p>
            <button className="px-8 py-4 bg-white text-purple-600 font-semibold text-lg rounded-lg hover:bg-gray-100 transition-colors">
              Get Started Today
            </button>
          </div>
        </section>
      </div>
    </>
  )
}