import { useId } from 'react'

export default function BrandLogo() {
  const id = useId()
  return (
    <svg className="brand-logo" viewBox="66 190 882 200" role="img" aria-label="InstaChat">
      <defs>
        <filter id={id} filterUnits="userSpaceOnUse" x="66" y="190" width="882" height="200" colorInterpolationFilters="sRGB">
          {/* The original JPG has a near-white matte. Its red channel separates
              the background from both the green mark and the navy letters. */}
          <feColorMatrix type="matrix" values="
            0 0 0 0 0
            -0.75 1 0 0 0
            -0.5 0 1 0 0
            -1.2 0 0 0 1.12" result="mark" />
          {/* Only the original Insta lettering needs a light foreground. */}
          <feFlood x="283" y="190" width="326" height="200" floodColor="#f8fafc" />
          <feComposite in2="mark" operator="atop" />
        </filter>
      </defs>
      <image href="/instachat-logo.jpg" width="1024" height="682" filter={`url(#${id})`} />
    </svg>
  )
}
