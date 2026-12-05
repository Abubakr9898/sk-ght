// SK Ellahi logo: "SK ELLAHI" wordmark on the left, gold alloy wheel on the right.
// The wheel art is public/logo-mark.svg; public/favicon.svg is the same wheel on a square tile.
export function LogoMark({ size = 50, className = '' }) {
  return <img className={`logo-mark ${className}`} src={`${import.meta.env.BASE_URL}logo-mark.svg`} width={size} height={size} alt="" />
}

export default function Logo() {
  return (
    <span className="logo">
      <span className="logo__text">
        <span className="logo__name">
          SK <em>ELLAHI</em>
        </span>
        <span className="logo__sub">Tyre Shop · sk-gth</span>
      </span>
      <LogoMark />
    </span>
  )
}
