export default function Header() {
  return (
    <header className="bg-advantage-black text-white">
      <div className="mx-auto max-w-5xl px-6 py-8 sm:py-10">
        <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-serif text-4xl tracking-tight text-white sm:text-5xl">
              The Advantage
            </h1>
            <div className="mt-2 h-0.5 w-16 bg-advantage-yellow" />
          </div>
          <p className="text-sm font-medium tracking-widest text-stone-400 uppercase">
            Writer Planning Calls &middot; Spring 2026
          </p>
        </div>
      </div>
    </header>
  )
}
