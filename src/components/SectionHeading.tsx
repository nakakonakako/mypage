type Props = {
  children: React.ReactNode
}

function SectionHeading({ children }: Props) {
  return (
    <h2 className="text-sm font-semibold tracking-wider text-stone-500 uppercase">
      {children}
    </h2>
  )
}

export default SectionHeading
