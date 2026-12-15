import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import {
  imgHeaderDesignDurva031,
  imgHeaderDesignDurva021,
  imgRectangle2,
} from '../assets/figmaAssets'
import { navLinksLeft, navLinksRight } from '../data/siteData'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const allLinks = [...navLinksLeft, ...navLinksRight]

  return (
    <header className="relative z-30 w-full">
      {/* Top scalloped red ribbon */}
      <div className="relative w-full h-[96px] sm:h-[116px] lg:h-[126px] xl:h-[138px] 2xl:h-[146px] overflow-hidden pointer-events-none">
        <img
          src={imgHeaderDesignDurva031}
          alt=""
          className="absolute left-0 w-full max-w-none h-[131.34%] top-[-31.34%]"
        />
      </div>

      {/* Hanging circular scalloped center badge with logo aligned to nav links */}
      <a
        href="#home"
        aria-label="Durva Ladu Home"
        className="absolute left-1/2 -translate-x-1/2 top-0 z-20 flex flex-col items-center pointer-events-auto"
      >
        <img
          src={imgHeaderDesignDurva021}
          alt=""
          className="mt-[-76px] sm:mt-[-96px] lg:mt-[-108px] xl:mt-[-128px] 2xl:mt-[-149px] w-[190px] sm:w-[240px] lg:w-[270px] xl:w-[325px] 2xl:w-[376px] max-w-none aspect-[376/378] object-contain pointer-events-none"
        />
        <img
          src={imgRectangle2}
          alt="Durva Ladu"
          className="absolute top-[18px] sm:top-[22px] lg:top-[24px] xl:top-[28px] 2xl:top-[32px] w-[112px] sm:w-[144px] lg:w-[164px] xl:w-[196px] 2xl:w-[226px] h-auto object-contain"
        />
      </a>

      {/* Desktop navigation */}
      <nav
        aria-label="Primary Navigation"
        className="hidden lg:flex items-center justify-between max-w-[1920px] mx-auto px-6 xl:px-14 2xl:px-[132px] absolute inset-x-0 top-[20px] xl:top-[22px] 2xl:top-[24px] z-20"
      >
        <ul className="flex items-center gap-7 xl:gap-12 2xl:gap-24">
          {navLinksLeft.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="font-display text-white text-[24px] xl:text-[30px] 2xl:text-[37px] leading-none hover:text-[#fecc00] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Spacer matching center badge */}
        <div className="w-[260px] xl:w-[320px] 2xl:w-[376px] shrink-0" aria-hidden="true" />

        <ul className="flex items-center gap-7 xl:gap-12 2xl:gap-24">
          {navLinksRight.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="font-display text-white text-[24px] xl:text-[30px] 2xl:text-[37px] leading-none hover:text-[#fecc00] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile / Tablet menu toggle */}
      <div className="lg:hidden absolute right-4 sm:right-8 top-4 sm:top-6 z-30">
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="p-2 rounded-lg bg-white/15 text-white hover:bg-white/25 transition-colors backdrop-blur-xs"
        >
          {menuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile / Tablet dropdown drawer */}
      {menuOpen && (
        <div className="lg:hidden absolute inset-x-4 top-[92px] sm:top-[112px] z-40 rounded-2xl bg-[#e31e24] border-2 border-[#fecc00] shadow-2xl p-6">
          <ul className="grid grid-cols-2 gap-4 text-center">
            {allLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-2 px-3 rounded-xl font-display text-white text-2xl hover:bg-white/15 hover:text-[#fecc00] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
