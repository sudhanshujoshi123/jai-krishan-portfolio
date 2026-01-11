export default function About() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* soft background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white to-slate-50" />

      <div className="relative mx-auto max-w-6xl px-6 py-32 grid grid-cols-1 md:grid-cols-2 gap-20 items-start">

        {/* LEFT */}
        <div>
          <p className="text-sm uppercase tracking-widest text-blue-700 font-medium">
            About
          </p>

          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900">
            A Career Built on <br /> Reliability & Scale
          </h2>

          <p className="mt-8 text-lg leading-relaxed text-slate-600 max-w-xl">
            With over 25 years of experience in enterprise IT and networking,
            I have led the design, implementation and management of
            mission-critical infrastructure supporting large industrial
            and manufacturing operations.
          </p>

          <p className="mt-6 text-lg leading-relaxed text-slate-600 max-w-xl">
            My work focuses on stability, security, scalability and
            long-term operational excellence rather than short-term fixes.
          </p>
        </div>

        {/* RIGHT CARD */}
        <div className="relative">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600/10 to-indigo-600/10 blur-2xl" />

          <div className="relative rounded-3xl border border-slate-200 bg-white/80 backdrop-blur p-10 shadow-xl">
            <p className="text-sm text-slate-500">Professional Snapshot</p>

            <ul className="mt-6 space-y-4 text-slate-700">
              <li>• 25+ years enterprise IT experience</li>
              <li>• Manufacturing & industrial networks</li>
              <li>• IT infrastructure & security leadership</li>
              <li>• Cisco Certified Network Associate (CCNA)</li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  )
}
