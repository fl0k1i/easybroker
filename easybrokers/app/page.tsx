export default function EasyBrokersLanding() {
  const features = [
    {
      title: 'AI Lead Qualification',
      desc: 'EasyBrokers automatically understands buyer intent, budget, urgency, and property preferences from WhatsApp conversations.'
    },
    {
      title: 'Inventory Matching',
      desc: 'Upload inventory once and let AI instantly match buyers with the most relevant listings.'
    },
    {
      title: '24/7 WhatsApp Replies',
      desc: 'Your AI sales agent responds instantly to every incoming inquiry, day and night.'
    },
    {
      title: 'Broker Escalation',
      desc: 'AI handles repetitive conversations and alerts brokers only when a lead becomes serious.'
    },
    {
      title: 'Multilingual Conversations',
      desc: 'Supports English, Hindi, and Hinglish conversations naturally across WhatsApp.'
    },
    {
      title: 'Follow-Up Automation',
      desc: 'Never lose a lead because of forgotten follow-ups or delayed replies.'
    }
  ]

  const steps = [
    {
      step: '01',
      title: 'Connect Your WhatsApp Number',
      desc: 'Get a dedicated AI-powered WhatsApp business number for your brokerage.'
    },
    {
      step: '02',
      title: 'Upload Inventory',
      desc: 'Upload properties through CSV, Excel, PDFs, or simple WhatsApp forwards.'
    },
    {
      step: '03',
      title: 'AI Handles Conversations',
      desc: 'AI answers inquiries, qualifies buyers, and shares relevant listings automatically.'
    },
    {
      step: '04',
      title: 'Close More Deals',
      desc: 'Receive only high-intent leads that are ready for calls, site visits, and negotiations.'
    }
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.12),transparent_40%)]" />

      <header className="sticky top-0 z-50 border-b border-white/5 backdrop-blur-xl bg-black/70">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight">
            EasyBrokers
          </div>

          <nav className="hidden lg:flex items-center gap-10 text-sm text-zinc-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#workflow" className="hover:text-white transition-colors">How it Works</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </nav>

          <button className="rounded-2xl bg-white text-black px-5 py-3 text-sm font-semibold hover:scale-105 transition-transform">
            Book Demo
          </button>
        </div>
      </header>

      <section className="relative px-6 pt-24 pb-28 lg:px-8 lg:pt-32 lg:pb-36">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 backdrop-blur mb-8">
              Turn WhatsApp Into AI CRM
            </div>

            <h1 className="text-6xl lg:text-8xl font-bold leading-[0.95] tracking-tight">
              Your AI broker for WhatsApp.
            </h1>

            <p className="mt-8 text-2xl text-zinc-300 leading-relaxed max-w-2xl">
              EasyBrokers automatically replies to leads, qualifies buyers, recommends properties, and notifies brokers only when customers are serious.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="rounded-2xl bg-emerald-500 px-8 py-5 text-lg font-semibold text-black hover:scale-105 transition-transform shadow-2xl shadow-emerald-500/20">
                Start Free Trial
              </button>

              <button className="rounded-2xl border border-white/10 bg-white/5 px-8 py-5 text-lg font-semibold hover:bg-white/10 transition-colors">
                Watch Demo
              </button>
            </div>

            <div className="mt-14 grid grid-cols-3 gap-8 max-w-2xl border-t border-white/10 pt-8">
              <div>
                <div className="text-4xl font-bold">24/7</div>
                <div className="mt-2 text-zinc-500 text-sm leading-relaxed">
                  AI conversations with buyers
                </div>
              </div>

              <div>
                <div className="text-4xl font-bold">10x</div>
                <div className="mt-2 text-zinc-500 text-sm leading-relaxed">
                  Faster lead qualification
                </div>
              </div>

              <div>
                <div className="text-4xl font-bold">0</div>
                <div className="mt-2 text-zinc-500 text-sm leading-relaxed">
                  Missed WhatsApp inquiries
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] border border-white/10 bg-zinc-950 shadow-[0_0_120px_rgba(16,185,129,0.12)] overflow-hidden">
              <div className="border-b border-white/10 px-6 py-5 flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold">AI Conversation</p>
                  <p className="text-sm text-zinc-500 mt-1">Lead qualification in progress</p>
                </div>

                <div className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 text-sm text-emerald-400">
                  Active
                </div>
              </div>

              <div className="p-6 space-y-5 bg-gradient-to-b from-zinc-950 to-black">
                <div className="flex justify-end">
                  <div className="max-w-sm rounded-3xl bg-emerald-500 px-5 py-4 text-black text-sm leading-relaxed">
                    Need a 3BHK apartment near Whitefield under 1.2Cr. Ready for site visit this weekend.
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="max-w-md rounded-3xl bg-zinc-900 border border-white/5 px-5 py-4 text-sm leading-relaxed text-zinc-200">
                    I found 6 matching properties in Whitefield within your budget.
                  </div>
                </div>

                <div className="grid gap-3">
                  {[
                    {
                      title: 'Prestige Park Grove',
                      price: '₹1.18Cr',
                      type: '3BHK • Ready to Move'
                    },
                    {
                      title: 'Sobha Windsor',
                      price: '₹1.09Cr',
                      type: '3BHK • Premium Community'
                    }
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/10 bg-zinc-900/70 p-5"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-lg">{item.title}</h3>
                          <p className="text-sm text-zinc-500 mt-1">{item.type}</p>
                        </div>

                        <div className="text-lg font-semibold text-emerald-400">
                          {item.price}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
                  <p className="text-sm text-zinc-400">Lead Score</p>
                  <div className="mt-3 flex items-center justify-between">
                    <h3 className="text-5xl font-bold">91</h3>
                    <div className="text-right text-sm text-zinc-500">
                      High Purchase Intent
                      <br />
                      Site Visit Requested
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-8 -left-8 rounded-3xl border border-white/10 bg-zinc-950/90 backdrop-blur p-6 w-64">
              <p className="text-sm text-zinc-500">AI Activity</p>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Leads handled</span>
                  <span className="font-semibold">127</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Hot leads</span>
                  <span className="font-semibold">31</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Site visits</span>
                  <span className="font-semibold">14</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 px-6 py-24 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
            The Problem
          </p>

          <h2 className="mt-6 text-5xl lg:text-6xl font-bold leading-tight max-w-4xl mx-auto">
            Real estate teams lose buyers because WhatsApp is chaotic.
          </h2>

          <p className="mt-8 text-xl text-zinc-400 leading-relaxed max-w-3xl mx-auto">
            Brokers spend hours manually answering inquiries, forwarding listings, chasing follow-ups, and sorting through conversations. EasyBrokers automates the repetitive work so teams can focus on closing deals.
          </p>

          <div className="mt-20 grid lg:grid-cols-3 gap-6 text-left">
            {[
              {
                title: 'Missed Follow-Ups',
                desc: 'High-intent customers disappear because nobody remembers to reply at the right time.'
              },
              {
                title: 'Slow Lead Response',
                desc: 'Buyers move to competing brokers when responses are delayed by even a few minutes.'
              },
              {
                title: 'Inventory Confusion',
                desc: 'Broker teams cannot instantly find and recommend the right property for every buyer.'
              }
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[2rem] border border-white/10 bg-zinc-950 p-10"
              >
                <h3 className="text-3xl font-semibold leading-tight">
                  {item.title}
                </h3>

                <p className="mt-5 text-zinc-400 text-lg leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-white/5 px-6 py-24 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
              Features
            </p>

            <h2 className="mt-6 text-5xl lg:text-6xl font-bold leading-tight">
              Built for how Indian brokers actually work.
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mt-20">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-zinc-950 to-black p-10 min-h-[260px]"
              >
                <h3 className="text-3xl font-semibold leading-tight">
                  {feature.title}
                </h3>

                <p className="mt-6 text-zinc-400 text-lg leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="border-t border-white/5 px-6 py-24 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
              Workflow
            </p>

            <h2 className="mt-6 text-5xl lg:text-6xl font-bold leading-tight">
              Setup takes less than 10 minutes.
            </h2>
          </div>

          <div className="grid lg:grid-cols-4 gap-6 mt-20">
            {steps.map((step) => (
              <div
                key={step.step}
                className="rounded-[2rem] border border-white/10 bg-zinc-950 p-10"
              >
                <div className="text-6xl font-bold text-emerald-400">
                  {step.step}
                </div>

                <h3 className="mt-8 text-2xl font-semibold leading-tight">
                  {step.title}
                </h3>

                <p className="mt-5 text-zinc-400 text-lg leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 px-6 py-24 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
              Why EasyBrokers
            </p>

            <h2 className="mt-6 text-5xl lg:text-6xl font-bold leading-tight">
              An AI employee for your brokerage.
            </h2>

            <p className="mt-8 text-xl text-zinc-400 leading-relaxed">
              EasyBrokers works like a full-time sales assistant that never sleeps. It instantly responds to buyers, qualifies leads, recommends listings, schedules conversations, and helps brokers close faster.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-zinc-950 p-10">
            <div className="space-y-8">
              {[
                'Automatically handles incoming WhatsApp inquiries',
                'Matches buyers to inventory using AI search',
                'Captures buyer intent and qualification data',
                'Alerts brokers when leads become high-intent',
                'Works across English, Hindi, and Hinglish',
                'Reduces repetitive conversations and manual follow-ups'
              ].map((item) => (
                <div
                  key={item}
                  className="border-b border-white/5 pb-6 text-lg text-zinc-300"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="border-t border-white/5 px-6 py-24 lg:px-8">
        <div className="max-w-4xl mx-auto rounded-[2.5rem] border border-emerald-500/20 bg-gradient-to-b from-emerald-500/10 to-transparent p-14 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
            Pricing
          </p>

          <h2 className="mt-8 text-7xl font-bold tracking-tight">
            ₹2,999<span className="text-3xl text-zinc-400">/month</span>
          </h2>

          <p className="mt-8 text-xl text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            Less than the cost of hiring a junior sales employee. Built for modern real estate teams handling leads through WhatsApp.
          </p>

          <div className="mt-14 grid md:grid-cols-2 gap-4 text-left">
            {[
              'Unlimited AI buyer conversations',
              'Dedicated WhatsApp AI agent',
              'Inventory uploads and matching',
              'AI lead qualification',
              'Broker notifications for hot leads',
              'Follow-up automation',
              'Multilingual support',
              'Dashboard and lead management'
            ].map((feature) => (
              <div
                key={feature}
                className="rounded-2xl border border-white/10 bg-black/20 px-6 py-5 text-zinc-300"
              >
                {feature}
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <button className="rounded-2xl bg-emerald-500 px-10 py-5 text-lg font-semibold text-black hover:scale-105 transition-transform">
              Start Free Trial
            </button>

            <button className="rounded-2xl border border-white/10 bg-white/5 px-10 py-5 text-lg font-semibold hover:bg-white/10 transition-colors">
              Book Demo
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 px-6 py-20 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          <div>
            <h2 className="text-4xl font-bold">
              EasyBrokers
            </h2>

            <p className="mt-4 text-zinc-500 max-w-xl leading-relaxed">
              AI solutions crafted for brokers, by brokers ❤️
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <button className="rounded-2xl bg-white text-black px-8 py-4 font-semibold hover:scale-105 transition-transform">
              Book Demo
            </button>

            <button className="rounded-2xl border border-white/10 bg-white/5 px-8 py-4 font-semibold hover:bg-white/10 transition-colors">
              Contact Sales
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}
