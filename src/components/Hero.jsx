import {
  imgHeaderDesignDurva101,
  imgHeaderDesignDurva032,
  imgHeaderDesignDurva051,
  imgCheck121,
  imgWhiteMinimalistProductInstagramPost41,
  imgWhiteMinimalistProductInstagramPost52,
  imgWhiteMinimalistProductInstagramPost61,
  imgBlackAndWhiteSimpleSkincareProductFeaturesInstagramPortraitPost41,
  imgWhiteMinimalistProductInstagramPost71,
} from '../assets/figmaAssets'

import { heroHighlights } from '../data/siteData'
import Navbar from './Navbar'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full max-w-full bg-[#fbbd01]
      overflow-x-clip overflow-y-hidden
      pb-[52px] sm:pb-[64px]"
    >
      <Navbar />

      {/* Background Sunburst */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        -left-[12%] sm:-left-[8%] lg:-left-[7%]
        top-[62px] sm:top-[76px] lg:top-[82px]
        w-[110%] sm:w-[75%] lg:w-[52%]
        max-w-[920px] aspect-[1012/1006]
        overflow-hidden"
      >
        <img
          src={imgHeaderDesignDurva101}
          alt=""
          className="w-full h-full max-w-none
          object-cover opacity-95"
        />
      </div>

      {/* Main Hero Content */}
      <div
        className="relative z-10 w-full max-w-[1920px]
        mx-auto px-4 sm:px-8 lg:px-10
        xl:px-14 2xl:px-16
        pt-10 sm:pt-12 lg:pt-[52px]
        xl:pt-[64px] pb-8 lg:pb-12"
      >
        <div
          className="flex flex-col md:flex-row
          items-center justify-between
          gap-8 md:gap-5 lg:gap-8 xl:gap-10"
        >

          {/* LEFT PRODUCT COMPOSITION */}
          <div
            className="w-full max-w-[500px] 
            sm:max-w-[540px]
            md:w-[46%] md:max-w-none
            shrink-0 min-w-0 relative mx-auto md:mx-0"
          >
            <div className="relative w-full aspect-[850/700]">

              {/* Top Left Namkeen Bowl */}
              <div
                className="absolute left-[-7%] top-[-7%]
                w-[25%] aspect-[202/161]
                overflow-hidden z-[2]"
              >
                <img
                  src={imgWhiteMinimalistProductInstagramPost52}
                  alt="Crispy namkeen bowl"
                  className="absolute h-[139.58%]
                  left-[-3.31%] top-[-16.67%]
                  w-[110.93%] max-w-none"
                />
              </div>

              {/* Top Right Namkeen Bowl */}
              <div
                className="absolute left-[75%] top-[3%]
                w-[25%] aspect-[202/161]
                overflow-hidden z-[2]"
              >
                <img
                  src={imgWhiteMinimalistProductInstagramPost52}
                  alt="Traditional namkeen bowl"
                  className="absolute h-[139.58%]
                  left-[-3.31%] top-[-16.67%]
                  w-[110.93%] max-w-none"
                />
              </div>

              {/* Wooden Pedestal - Behind Packet */}
              <div
                className="absolute left-[0%] top-[53%]
                w-[78%] aspect-[683/338]
                overflow-hidden z-[1]"
              >
                <img
                  src={imgBlackAndWhiteSimpleSkincareProductFeaturesInstagramPortraitPost41}
                  alt="Wooden display pedestal"
                  className="absolute h-[303.09%]
                  left-[-8.28%] top-[-121.74%]
                  w-[120.03%] max-w-none"
                />
              </div>

              {/* Main Durva Ladu Packet */}
              <div
                className="absolute left-[15%] top-[20%]
                w-[47%] aspect-square
                overflow-hidden z-[3]"
              >
                <img
                  src={imgWhiteMinimalistProductInstagramPost71}
                  alt="Durva Special Ladu packet"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Right Side Laddu Plate */}
              <div
                className="absolute left-[80%] top-[40%]
                w-[24%] aspect-[182/175]
                overflow-hidden z-[2]"
              >
                <img
                  src={imgWhiteMinimalistProductInstagramPost41}
                  alt="Fresh golden laddus"
                  className="absolute h-[124.07%]
                  left-[-16.67%] top-[-12.79%]
                  w-[126.89%] max-w-none"
                />
              </div>

              {/* Bottom Right Namkeen Bowl */}
              <div
                className="absolute left-[70%] top-[83%]
                w-[25%] aspect-[222/189]
                overflow-hidden z-[2]"
              >
                <img
                  src={imgWhiteMinimalistProductInstagramPost61}
                  alt="Crunchy namkeen bowl"
                  className="absolute h-[147.58%]
                  left-[-12.78%] top-[-24.67%]
                  w-[125.94%] max-w-none"
                />
              </div>

            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div
            className="w-full md:flex-1 min-w-0
            text-center flex flex-col items-center
            px-2 sm:px-4 lg:px-6"
          >

            {/* Heading */}
            <h1
              className="font-display font-bold text-black
              text-[28px] sm:text-[36px]
              md:text-[34px] lg:text-[42px]
              xl:text-[48px] 2xl:text-[54.27px]
              leading-[1.32] lg:leading-[1.4]
              max-w-[894px]"
            >
              Pure Taste of Durva Ladu &amp; Crunchy
              Namkeen - Made with Love and Tradition
            </h1>

            {/* Highlights */}
            <div
              className="mt-5 sm:mt-7
              flex flex-wrap xl:flex-nowrap
              items-center justify-center
              gap-x-4 sm:gap-x-6 xl:gap-x-7
              2xl:gap-x-9 gap-y-3"
            >
              {heroHighlights.map((item) => (
                <div
                  key={item}
                  className="inline-flex items-center gap-2 shrink-0"
                >
                  <img
                    src={imgCheck121}
                    alt=""
                    className="w-5 sm:w-6 2xl:w-[34px]
                    max-w-full h-auto aspect-square
                    object-contain shrink-0"
                  />

                  <span
                    className="font-body font-semibold
                    text-[#ff0101]
                    text-[15px] sm:text-[17px]
                    xl:text-[20px] 2xl:text-[24.89px]
                    leading-none whitespace-nowrap"
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Description */}
            <p
              className="mt-6 sm:mt-8
              font-body font-semibold text-black
              text-[16px] sm:text-[19px]
              xl:text-[22px] 2xl:text-[24.89px]
              leading-[1.6] 2xl:leading-[42.55px]
              max-w-[728px]"
            >
              Discover the timeless taste of homemade Durva Ladu,
              crafted with devotion and the finest ingredients to
              bring you sweetness that feels like home.
            </p>

            {/* Contact Button */}
            <a
              href="#contact"
              className="mt-7 sm:mt-10 relative
              inline-flex items-center justify-center
              w-[220px] h-[70px]
              sm:w-[255px] sm:h-[82px]
              lg:w-[281.3px] lg:h-[89.3px]
              group transition-transform
              hover:scale-105 active:scale-95"
            >
              <span
                className="absolute left-0 top-0
                h-full w-[71.4%] overflow-hidden
                pointer-events-none"
              >
                <img
                  src={imgHeaderDesignDurva051}
                  alt=""
                  className="absolute h-[166.8%]
                  left-[-20.5%] top-[-27.7%]
                  w-[139.9%] max-w-none"
                />
              </span>

              <span
                className="absolute right-0 top-0
                h-full w-[71.4%] overflow-hidden
                pointer-events-none"
              >
                <img
                  src={imgHeaderDesignDurva051}
                  alt=""
                  className="absolute h-[166.8%]
                  left-[-20.5%] top-[-27.7%]
                  w-[139.9%] max-w-none"
                />
              </span>

              <span
                className="relative z-10
                font-display font-bold text-[#e31e24]
                text-[24px] sm:text-[28px]
                lg:text-[33.59px] leading-none
                group-hover:text-[#fe0505]
                transition-colors"
              >
                Contact US
              </span>
            </a>

          </div>
        </div>
      </div>

      {/* Bottom Scalloped Border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        inset-x-0 bottom-0
        h-[44px] sm:h-[54px] lg:h-[63px]
        overflow-hidden -scale-y-100"
      >
        <img
          src={imgHeaderDesignDurva032}
          alt=""
          className="absolute left-0
          w-[104.3%] max-w-none
          h-[353.97%] top-[-253.97%]"
        />
      </div>

    </section>
  )
}