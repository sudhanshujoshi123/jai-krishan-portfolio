export default function Skills() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-32">
      <p className="text-sm uppercase tracking-widest text-blue-700 font-medium">
        Expertise
      </p>

      <h2 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900">
        Core Areas of Expertise
      </h2>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-16">

        <div>
          <h3 className="text-xl font-medium text-slate-900">
            Networking
          </h3>
          <ul className="mt-6 space-y-3 text-slate-600">
            <li>Enterprise Routing & Switching</li>
            <li>LAN / WAN Architecture</li>
            <li>High Availability Networks</li>
            <li>Network Monitoring & Optimization</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-medium text-slate-900">
            Security
          </h3>
          <ul className="mt-6 space-y-3 text-slate-600">
            <li>Firewall Management</li>
            <li>Network Security Policies</li>
            <li>Access Control & Segmentation</li>
            <li>Compliance & Audit Support</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-medium text-slate-900">
            Leadership
          </h3>
          <ul className="mt-6 space-y-3 text-slate-600">
            <li>IT Operations Management</li>
            <li>Vendor & OEM Coordination</li>
            <li>Infrastructure Planning</li>
            <li>Team Leadership & Mentoring</li>
          </ul>
        </div>

      </div>
    </section>
  )
}
