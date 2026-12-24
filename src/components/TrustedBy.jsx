import { useLayoutEffect, useRef, useState } from 'react'

const brands = [
  { name: 'Shopify', logo: '🛒' },
  { name: 'Razorpay', logo: '💳' },
  { name: 'Flipkart', logo: '🛍️' },
  { name: 'Myntra', logo: '👗' },
  { name: 'Nykaa', logo: '💄' },
  { name: 'Meesho', logo: '📦' },
  { name: 'BigBasket', logo: '🥬' },
  { name: 'Swiggy', logo: '🍕' },
  { name: 'OYO', logo: '🏨' },
  { name: 'Lenskart', logo: '👓' },
  { name: 'Mamaearth', logo: '🌿' },
  { name: 'boAt', logo: '🎧' },
]

export default function TrustedBy() {
  const viewport = useRef(null)
  const [paused, setPaused] = useState(false)

  useLayoutEffect(() => {
    const row = viewport.current
    const first = row.querySelector('ul')

    const size = new ResizeObserver(() => {
      row.scrollLeft = first.offsetWidth
    })

    size.observe(first)

    return () => size.disconnect()
  }, [])

  return (
    <section
      aria-labelledby="trusted-title"
      className="py-10 border-y border-white/5 bg-dark-800/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="flex items-center justify-center mb-6">
          <h2
            id="trusted-title"
            className="text-center text-xs sm:text-sm text-slate-300 uppercase tracking-widest font-medium"
          >
            Trusted by 50,000+ businesses across India
          </h2>
        </div>

        {/* Horizontal Brand Carousel */}
        <div
          ref={viewport}
          id="brand-row"
          role="group"
          aria-labelledby="trusted-title"
          aria-describedby="brand-scroll-help"
          tabIndex={0}
          data-paused={paused}
          onKeyDown={event => {
            if (event.key === ' ') {
              event.preventDefault()
              setPaused(value => !value)
            }
          }}
          onTouchStart={event => {
            event.currentTarget.dataset.touching = 'true'
          }}
          onTouchEnd={event => {
            delete event.currentTarget.dataset.touching
          }}
          onTouchCancel={event => {
            delete event.currentTarget.dataset.touching
          }}
        >
          <span id="brand-scroll-help" className="sr-only">
            Press Space to pause or resume brand scrolling.
          </span>

          <div className="brand-window">
            <div className="brand-track">

              {[0, 1, 2, 3].map(copy => (
                <ul key={copy} aria-hidden={copy !== 1}>

                  {brands.map(brand => (
                    <li
                      key={brand.name}
                      className="partner-card flex items-center justify-center gap-2 bg-dark-700 border border-dark-500 rounded-xl text-slate-200 font-medium"
                    >
                      <span
                        aria-hidden="true"
                        className="text-base sm:text-lg"
                      >
                        {brand.logo}
                      </span>

                      {brand.name}
                    </li>
                  ))}

                </ul>
              ))}

            </div>
          </div>
        </div>

      </div>
    </section>
  )
}