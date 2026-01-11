export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8">
      <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
        <span>© {new Date().getFullYear()} Jai Krishan</span>
        <span>Enterprise IT & Networking Leadership</span>
      </div>
    </footer>
  )
}
