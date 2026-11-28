import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="py-16 text-center">
      <p className="text-sm font-semibold text-stone-500">404</p>
      <h1 className="mt-2 text-2xl font-bold">ページが見つかりません</h1>
      <Link
        to="/"
        className="mt-6 inline-block text-sm text-stone-600 underline underline-offset-4 hover:text-stone-900"
      >
        トップへ戻る
      </Link>
    </div>
  )
}

export default NotFound
