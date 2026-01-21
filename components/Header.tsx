export default function Header() {
  return (
    <header className="border-b border-slate-700 bg-slate-900/80 backdrop-blur">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
            <span className="font-bold text-white">CA</span>
          </div>
          <h1 className="text-xl font-bold text-white">CA MONK </h1>
        </div>
        <nav className="hidden gap-8 md:flex">
          <a href="#" className="text-sm text-slate-300 hover:text-white transition">
            Tools
          </a>
          <a href="#" className="text-sm text-slate-300 hover:text-white transition">
            Practice
          </a>
          <a href="#" className="text-sm text-slate-300 hover:text-white transition">
            Events
          </a>
          <a href="#" className="text-sm text-slate-300 hover:text-white transition">
            Job Board
          </a>
          <a href="#" className="text-sm text-slate-300 hover:text-white transition">
            Points
          </a>
        </nav>
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition">
          Profile
        </button>
      </div>
    </header>
  )
}
