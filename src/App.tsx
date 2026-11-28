import { apps, profileLinks } from './links'

function App() {
  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col px-6 py-16 sm:py-24">
      <header>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          nakakonakako
        </h1>
        <p className="mt-3 text-stone-600">
          個人で作っている Web アプリをまとめています。
        </p>
        <nav className="mt-4 flex gap-4 text-sm">
          {profileLinks.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-500 underline-offset-4 hover:text-stone-900 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="mt-14">
        <h2 className="text-sm font-semibold tracking-wider text-stone-500 uppercase">
          Apps
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {apps.map((app) => (
            <li key={app.url}>
              <a
                href={app.url}
                className="group flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span className="flex items-center gap-2">
                  <span
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: app.accent }}
                    aria-hidden="true"
                  />
                  <span className="font-semibold">{app.name}</span>
                  <span
                    className="ml-auto text-stone-400 transition group-hover:translate-x-0.5 group-hover:text-stone-700"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </span>
                <span className="mt-2 text-sm leading-relaxed text-stone-600">
                  {app.description}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </main>

      <footer className="mt-auto pt-16 text-xs text-stone-400">
        © {new Date().getFullYear()} nakakonakako
      </footer>
    </div>
  )
}

export default App
