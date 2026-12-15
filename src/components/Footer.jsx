import {
  imgHeaderDesignDurva071,
  imgRectangle2,
  imgIcon,
  imgIcon1,
  imgLine4,
  imgLine6,
  imgLine7,
  imgLine8,
  imgLine9,
} from '../assets/figmaAssets'

function PinterestGlyph() {
  return (
    <svg
      viewBox="0 0 384 512"
      aria-hidden="true"
      className="w-[20.6px] h-[26.77px] fill-[#e31e24]"
    >
      <path d="M204 6.5C101.4 6.5 0 74.9 0 185.6 0 256 39.6 296 63.6 296c9.9 0 15.6-27.6 15.6-35.4 0-9.3-23.7-29.1-23.7-67.8 0-80.4 61.2-137.4 140.4-137.4 68.1 0 118.5 38.7 118.5 109.8 0 53.1-21.3 152.7-90.3 152.7-24.9 0-46.2-18-46.2-43.8 0-37.8 26.4-74.4 26.4-113.4 0-66.2-93.9-54.2-93.9 25.8 0 16.8 2.1 35.4 9.6 50.7-13.8 59.4-42 147.9-42 209.1 0 18.9 2.7 37.5 4.5 56.4 3.4 3.8 1.7 3.4 6.9 1.5 50.4-69 48.6-82.5 71.4-172.8 12.3 23.4 44.1 36 69.3 36 106.2 0 153.9-103.5 153.9-196.8C384 71.3 298.2 6.5 204 6.5z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative w-full overflow-hidden bg-[#f4ebd3] pt-14 sm:pt-16 pb-8"
    >
      {/* Textured beige background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={imgHeaderDesignDurva071}
          alt=""
          className="absolute left-0 top-0 w-full h-[109.18%] max-w-none object-cover"
        />
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Logo + Bio + Socials */}
          <div className="md:col-span-2 lg:col-span-3 xl:col-span-3 min-w-0">
            <a
              href="#home"
              className="inline-flex items-center justify-center bg-white rounded-[8.71px] px-3 py-2 w-[220px] sm:w-[244px] max-w-full h-[84px] sm:h-[92px] shadow-xs"
            >
              <img
                src={imgRectangle2}
                alt="Durva Ladu"
                className="w-full h-full max-w-full object-contain"
              />
            </a>

            <p className="mt-6 font-body font-semibold text-[#333333] text-[17.41px] leading-[27.3px] max-w-[385px]">
              Durva Ladu brings you the authentic taste of tradition with every bite. Crafted with
              love, purity, and time-honored recipes, our handmade laddus are perfect for
              celebrations, gifting, and daily delights. Taste the joy that connects generations.
            </p>

            {/* Social Icons */}
            <div className="mt-7 flex items-center gap-10">
              <a
                href="#contact"
                aria-label="Pinterest"
                className="w-[53.54px] h-[53.44px] rounded-full border-[1.487px] border-[#e31e24] flex items-center justify-center hover:bg-[#e31e24]/10 transition-colors"
              >
                <PinterestGlyph />
              </a>
              <a
                href="#contact"
                aria-label="Facebook"
                className="w-[53.54px] h-[53.44px] rounded-full border-[1.487px] border-[#e31e24] flex items-center justify-center hover:bg-[#e31e24]/10 transition-colors"
              >
                <img
                  src={imgIcon}
                  alt=""
                  className="w-[26.77px] h-[26.77px] -scale-y-100"
                />
              </a>
              <a
                href="#contact"
                aria-label="Instagram"
                className="w-[53.54px] h-[53.44px] rounded-full border-[1.487px] border-[#e31e24] flex items-center justify-center hover:bg-[#e31e24]/10 transition-colors"
              >
                <img
                  src={imgIcon1}
                  alt=""
                  className="w-[26.77px] h-[26.77px] -scale-y-100"
                />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 xl:col-span-2 lg:pl-2">
            <h3 className="font-display text-[#e31e24] text-[26px] xl:text-[29.75px] leading-[35.69px] tracking-[-0.297px]">
              Quick Links
            </h3>
            <img src={imgLine6} alt="" className="mt-2.5 w-[124px] h-[2px]" />
            <ul className="mt-6 space-y-4 font-body text-[#333333] text-[17px] xl:text-[21px] 2xl:text-[23.8px] leading-[32px]">
              <li>
                <a href="#home" className="font-semibold hover:text-[#e31e24] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="font-semibold hover:text-[#e31e24] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="font-medium hover:text-[#e31e24] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#products" className="font-semibold hover:text-[#e31e24] transition-colors">
                  Product
                </a>
              </li>
              <li>
                <a href="#gallery" className="font-medium hover:text-[#e31e24] transition-colors">
                  Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-2 xl:col-span-3">
            <h3 className="font-display text-[#e31e24] text-[26px] xl:text-[29.75px] leading-[35.69px] tracking-[-0.297px]">
              Services
            </h3>
            <img src={imgLine7} alt="" className="mt-2.5 w-[77px] h-[2px]" />
            <ul className="mt-6 space-y-4 font-body text-[#333333] text-[17px] xl:text-[21px] 2xl:text-[23.8px] leading-[32px]">
              <li>
                <a href="#services" className="font-semibold hover:text-[#e31e24] transition-colors">
                  Handmade with Love
                </a>
              </li>
              <li>
                <a href="#services" className="font-semibold hover:text-[#e31e24] transition-colors">
                  Variety of Laddus
                </a>
              </li>
              <li>
                <a href="#services" className="font-medium hover:text-[#e31e24] transition-colors">
                  Bulk Orders &amp; Catering
                </a>
              </li>
              <li>
                <a href="#services" className="font-semibold hover:text-[#e31e24] transition-colors">
                  Personalized Laddus
                </a>
              </li>
              <li>
                <a href="#services" className="font-medium hover:text-[#e31e24] transition-colors">
                  Packaging
                </a>
              </li>
              <li>
                <a href="#services" className="font-medium hover:text-[#e31e24] transition-colors">
                  Nationwide Delivery
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Security */}
          <div className="lg:col-span-2 xl:col-span-2">
            <h3 className="font-display text-[#e31e24] text-[26px] xl:text-[29.75px] leading-[35.69px] tracking-[-0.297px]">
              Security
            </h3>
            <img src={imgLine8} alt="" className="mt-2.5 w-[93px] h-[2px]" />
            <ul className="mt-6 space-y-4 font-body font-semibold text-[#333333] text-[17px] xl:text-[21px] 2xl:text-[23.8px] leading-[32px]">
              <li>
                <a href="#contact" className="hover:text-[#e31e24] transition-colors">
                  Term &amp; Condition
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#e31e24] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#e31e24] transition-colors">
                  Help
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#e31e24] transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Contact US */}
          <div className="lg:col-span-3 xl:col-span-2 min-w-0">
            <h3 className="font-display text-[#e31e24] text-[26px] xl:text-[29.75px] leading-[35.69px] tracking-[-0.297px]">
              Contact US
            </h3>
            <img src={imgLine9} alt="" className="mt-2.5 w-[127px] h-[2px]" />
            <ul className="mt-6 space-y-4 font-body text-[#333333] text-[17px] xl:text-[20px] 2xl:text-[23.8px] leading-[32px] tracking-[-0.238px]">
              <li>
                <a
                  href="tel:+91123654789"
                  className="font-medium hover:text-[#e31e24] transition-colors"
                >
                  +91 123654789
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@domainname.com"
                  className="font-semibold hover:text-[#e31e24] transition-colors break-all sm:break-normal"
                >
                  info@domainname.com
                </a>
              </li>
              <li className="font-semibold leading-[36px]">
                520, Vastral S.P Ring Road Ahmedabad
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Divider & Copyright */}
        <div className="mt-12 sm:mt-14">
          <img src={imgLine4} alt="" className="w-full h-[2px] object-cover" />
          <p className="mt-6 text-center font-serif-footer text-[#e31e24] text-[18px] sm:text-[20.54px] leading-[34.92px]">
            Copyright © 2024 All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
