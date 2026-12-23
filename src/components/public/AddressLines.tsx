/** The street on its own line, then the city: "1 Main Street," / "Springfield, IL 62701". The text itself is unchanged. */
export function AddressLines({ address }: { address: string }) {
  const cut = address.indexOf(', ')
  if (cut < 0) return <>{address}</>
  return (
    <>
      {address.slice(0, cut + 1)} <span className="block">{address.slice(cut + 2)}</span>
    </>
  )
}
