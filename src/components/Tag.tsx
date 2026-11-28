type Props = {
  children: React.ReactNode
}

function Tag({ children }: Props) {
  return (
    <span className="rounded-full border border-stone-200 bg-stone-50 px-2.5 py-0.5 text-xs text-stone-600">
      {children}
    </span>
  )
}

export default Tag
