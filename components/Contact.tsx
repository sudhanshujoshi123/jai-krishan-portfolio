export default function Contact() {
  return (
    <section className="relative overflow-hidden bg-slate-50">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white" />

      <div className="relative mx-auto max-w-4xl px-6 py-32 text-center">
        <p className="text-sm uppercase tracking-widest text-blue-700 font-medium">
          Contact
        </p>

        <h2 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900">
          Professional Enquiries
        </h2>

        <p className="mt-8 text-lg text-slate-600">
          For professional discussions, consulting opportunities or
          leadership engagements, please get in touch.
        </p>

        <div className="mt-12">
          <a
            href="mailto:your@email.com"
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-10 py-4 text-white hover:bg-slate-800 transition"
          >
            Email Me
          </a>
        </div>
      </div>
    </section>
  )
}
