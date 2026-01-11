export default function Experience() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-32">
      <h2 className="text-4xl font-semibold tracking-tight text-slate-900">
        Professional Experience
      </h2>

      <div className="mt-16 relative border-l border-slate-300 pl-10 space-y-16">
        <div className="relative">
          <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-blue-700" />
          <p className="text-sm text-slate-500">2015 – Present</p>
          <h3 className="mt-2 text-xl font-medium text-slate-900">
            Manager – IT & Networking
          </h3>
          <p className="mt-4 text-slate-700 leading-relaxed max-w-2xl">
            Responsible for enterprise-level network infrastructure,
            cybersecurity, firewall management, and IT operations
            supporting large-scale manufacturing units.
          </p>
        </div>

        <div className="relative">
          <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-blue-700" />
          <p className="text-sm text-slate-500">2000 – 2015</p>
          <h3 className="mt-2 text-xl font-medium text-slate-900">
            Senior Network Engineer
          </h3>
          <p className="mt-4 text-slate-700 leading-relaxed max-w-2xl">
            Designed and maintained secure enterprise networks,
            managed switching & routing infrastructure and
            implemented security best practices.
          </p>
        </div>
      </div>
    </section>
  )
}
