"use client"

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-100" />

      {/* Soft blur shapes */}
      <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="absolute top-40 -right-24 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-32 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* LEFT */}
        <div>
          <p className="text-sm uppercase tracking-widest text-blue-700 font-medium">
            Enterprise IT Leadership
          </p>

          <h1 className="mt-6 text-[clamp(2.8rem,7vw,5.5rem)] font-semibold tracking-tight leading-tight text-slate-900">
            Network, Security <br /> & Infrastructure
          </h1>

          <p className="mt-8 text-lg leading-relaxed text-slate-600 max-w-xl">
            25+ years of experience managing large-scale enterprise
            networks, IT infrastructure and security operations across
            industrial environments.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <span className="rounded-full border border-slate-300 px-5 py-2 text-sm text-slate-700">
              CCNA Certified
            </span>
            <span className="rounded-full border border-slate-300 px-5 py-2 text-sm text-slate-700">
              IT Infrastructure Head
            </span>
            <span className="rounded-full border border-slate-300 px-5 py-2 text-sm text-slate-700">
              Network Security
            </span>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="relative">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600/10 to-indigo-600/10 blur-2xl" />

          <div className="relative rounded-3xl border border-slate-200 bg-white/80 backdrop-blur p-10 shadow-xl">
            <p className="text-sm text-slate-500">Current Role</p>

            <h3 className="mt-2 text-xl font-medium text-slate-900">
              Manager – IT & Networking
            </h3>

            <p className="mt-1 text-slate-600">
              Naini Papers Limited
            </p>

            <div className="mt-8 border-t pt-6">
              <p className="text-sm text-slate-500">Expertise</p>
              <ul className="mt-4 space-y-2 text-slate-700">
                <li>• Enterprise Network Architecture</li>
                <li>• Firewall & Security Management</li>
                <li>• Data Center Operations</li>
                <li>• IT Governance & Compliance</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
