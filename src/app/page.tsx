'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, BarChart3, Zap, Target, TrendingUp, Users, Settings, Workflow } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      {/* Subtle grid background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(255,255,255,.05)_25%,rgba(255,255,255,.05)_26%,transparent_27%,transparent_74%,rgba(255,255,255,.05)_75%,rgba(255,255,255,.05)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(255,255,255,.05)_25%,rgba(255,255,255,.05)_26%,transparent_27%,transparent_74%,rgba(255,255,255,.05)_75%,rgba(255,255,255,.05)_76%,transparent_77%,transparent)] bg-[length:50px_50px]"></div>
      </div>

      {/* Floating Navigation Bar */}
      <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-full px-8 py-3 shadow-2xl">
          <div className="flex items-center gap-8">
            <div className="font-bold text-lg text-white">ACXIOM</div>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-white/70">
              <a href="#product" className="hover:text-white transition-colors">Product</a>
              <a href="#solutions" className="hover:text-white transition-colors">Solutions</a>
              <a href="#integrations" className="hover:text-white transition-colors">Integrations</a>
              <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            </div>
            <Link href="/login">
              <Button className="bg-white text-black hover:bg-white/90 text-white border-0 rounded-full px-6 font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                Login
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-lg border border-white/10 rounded-full px-4 py-2">
              <Zap className="w-4 h-4 text-white" />
              <span className="text-xs font-semibold text-white/80 uppercase tracking-widest">Next-Generation Event Platform</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight text-white">
              <span className="block mb-2">Enterprise Command,</span>
              <span className="block text-white/90">Elegantly Executed</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              Unified event management and vendor coordination. Streamline operations, automate workflows, and make smarter decisions with real-time insights.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/login">
                <Button size="lg" className="bg-white text-black hover:bg-white/90 border-0 rounded-lg px-8 py-6 font-semibold shadow-2xl hover:shadow-xl transition-all duration-300 group text-base">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Dashboard Mockup */}
          <div className="mt-16 relative h-96 sm:h-[500px] lg:h-[600px]">
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent blur-3xl rounded-3xl"></div>
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl" style={{ transform: 'perspective(1000px) rotateX(2deg)' }}>
              <div className="p-6 sm:p-8 h-full flex items-center justify-center">
                <div className="space-y-4 w-full">
                  <div className="h-8 bg-white/5 rounded-lg w-3/4"></div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="h-32 bg-white/5 rounded-xl"></div>
                    <div className="h-32 bg-white/5 rounded-xl"></div>
                    <div className="h-32 bg-white/5 rounded-xl"></div>
                  </div>
                  <div className="h-20 bg-white/5 rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof - Logo Cloud */}
      <section className="relative z-10 py-12 px-4 border-y border-white/5">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm font-medium text-white/50 uppercase tracking-widest mb-6">Trusted by Industry Leaders</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-40">
            <div className="font-semibold text-white/30">Microsoft</div>
            <div className="font-semibold text-white/30">Salesforce</div>
            <div className="font-semibold text-white/30">Stripe</div>
            <div className="font-semibold text-white/30">Airbnb</div>
            <div className="font-semibold text-white/30">Notion</div>
            <div className="font-semibold text-white/30">Figma</div>
          </div>
        </div>
      </section>

      {/* Bento Box Features Grid */}
      <section id="product" className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">Powerful Features</h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">Everything you need to manage your enterprise operations seamlessly</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Large Card */}
            <div className="lg:col-span-2 lg:row-span-2 group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-300 cursor-pointer overflow-hidden">
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <BarChart3 className="w-12 h-12 text-white mb-4" />
                <h3 className="text-2xl font-bold mb-2 text-white">Real-time Analytics</h3>
                <p className="text-white/70 mb-6">Live dashboard with comprehensive analytics, real-time data visualization, and actionable insights.</p>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="bg-white/5 rounded-lg p-4 border border-white/5">
                    <div className="text-sm text-white/50">Revenue</div>
                    <div className="text-2xl font-bold text-white">$2.4M</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/5">
                    <div className="text-sm text-white/50">Growth</div>
                    <div className="text-2xl font-bold text-white">+43%</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Square Cards */}
            {[
              { icon: Workflow, title: 'Supply Chain Sync', desc: 'End-to-end visibility' },
              { icon: Zap, title: 'Automated Finance', desc: 'Smart payroll system' },
              { icon: TrendingUp, title: 'AI Forecasting', desc: 'Predictive insights' },
              { icon: Users, title: 'Team Management', desc: 'Seamless collaboration' },
              { icon: Settings, title: 'Integrations', desc: 'Connect all tools' },
            ].map((feature, idx) => (
              <div key={idx} className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300">
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                <div className="relative z-10">
                  <feature.icon className="w-10 h-10 text-white mb-4" />
                  <h3 className="font-bold mb-1 text-white">{feature.title}</h3>
                  <p className="text-sm text-white/50">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial & Metrics */}
      <section className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Metric */}
            <div className="space-y-6">
              <div className="text-6xl sm:text-7xl font-bold text-white">
                43%
              </div>
              <p className="text-2xl font-bold text-white">Reduced Operational Lag</p>
              <p className="text-lg text-white/70">Companies using Acxiom report a 43% reduction in operational inefficiencies within the first quarter.</p>
            </div>

            {/* Quote */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
              <p className="text-lg text-white/80 mb-6 italic">
                "Acxiom transformed how we manage our entire event operations. The integration was seamless, and our team productivity increased instantly. It's the most intuitive platform I've ever used."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 border border-white/10"></div>
                <div>
                  <p className="font-bold text-white">Sarah Anderson</p>
                  <p className="text-sm text-white/50">CEO, EventPro Inc.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl sm:text-5xl font-bold text-white">Ready to Transform Your Business?</h2>
          <p className="text-lg text-white/70">Join hundreds of enterprises already using Acxiom to streamline operations.</p>
          <Link href="/login">
            <Button size="lg" className="bg-white text-black hover:bg-white/90 border-0 rounded-lg px-8 py-6 font-semibold shadow-2xl hover:shadow-xl transition-all duration-300 group text-base">
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-12 px-4 sm:px-6 lg:px-8 bg-black/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <p className="font-bold text-lg mb-4 text-white">ACXIOM</p>
              <p className="text-sm text-white/50">Enterprise resource planning for the modern business.</p>
            </div>
            <div>
              <p className="font-semibold mb-4 text-white">Product</p>
              <ul className="space-y-2 text-sm text-white/50">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Security</a></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold mb-4 text-white">Company</p>
              <ul className="space-y-2 text-sm text-white/50">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold mb-4 text-white">Legal</p>
              <ul className="space-y-2 text-sm text-white/50">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between text-sm text-white/40">
            <p>&copy; 2026 Acxiom. All rights reserved.</p>
            <div className="flex gap-4 mt-4 sm:mt-0">
              <a href="#" className="hover:text-white/60 transition">Twitter</a>
              <a href="#" className="hover:text-white/60 transition">LinkedIn</a>
              <a href="#" className="hover:text-white/60 transition">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
