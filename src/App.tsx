import { Suspense } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import { prototypes } from './prototypes/registry'

function Gallery() {
  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="text-3xl font-semibold">LMD website prototypes</h1>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {prototypes.map((p) => (
            <li key={p.slug}>
              <Link
                to={`/p/${p.slug}`}
                className="block rounded-md border border-neutral-200 bg-white p-6 hover:border-neutral-400"
              >
                <h2 className="text-lg font-medium">{p.title}</h2>
                <p className="mt-2 text-sm text-neutral-600">{p.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Gallery />} />
        {prototypes.map((p) => (
          <Route key={p.slug} path={`/p/${p.slug}`} element={<p.component />} />
        ))}
      </Routes>
    </Suspense>
  )
}
