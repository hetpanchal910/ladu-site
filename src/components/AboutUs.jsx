import {
  imgRectangle4,
  imgImage6,
  imgImage7,
  imgRectangle12,
  imgImage8,
  img1070073843445Converted021,
  imgEllipse3,
} from '../assets/figmaAssets'
import { aboutHighlights } from '../data/siteData'

export default function AboutUs() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden py-14 sm:py-16 lg:py-[72px]"
    >
      {/* Subtle curved light background clipped inside relative overflow-hidden section */}
      <img
        src={imgRectangle4}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full max-w-full object-cover pointer-events-none"
      />

      <div className="relative z-10 max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-14 xl:px-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 lg:gap-12 xl:gap-16">
          {/* Left: Sweets collage (~30% width on desktop) */}
          <div className="w-full max-w-[420px] md:max-w-none md:w-[30%] shrink-0 min-w-0 mx-auto md:mx-0">
            <div className="relative w-full aspect-[772/737] overflow-hidden">
              {/* Top-left card */}
              <div className="absolute left-0 top-0 w-[48.3%] h-[49.3%] bg-white p-[1%] shadow-sm overflow-hidden">
                <img
                  src={imgImage6}
                  alt="Festive platter of orange laddus"
                  className="w-full h-full max-w-full object-cover"
                />
              </div>

              {/* Top-right card */}
              <div className="absolute left-[46.8%] top-[4.6%] w-[49.8%] h-[48.5%] bg-white p-[1.4%] shadow-sm overflow-hidden">
                <img
                  src={imgImage8}
                  alt="Artisanal box of assorted laddus"
                  className="w-full h-full max-w-full object-cover"
                />
              </div>

              {/* Bottom-left card */}
              <div className="absolute left-[3.4%] top-[49.3%] w-[49.1%] h-[48.5%] bg-white p-[1.1%] shadow-sm overflow-hidden">
                <img
                  src={imgImage7}
                  alt="Handcrafted Indian festive sweets"
                  className="w-full h-full max-w-full object-cover"
                />
              </div>

              {/* Bottom-right card */}
              <div className="absolute left-[50.1%] top-[51.5%] w-[49.9%] h-[48.5%] bg-white p-[1.1%] shadow-sm overflow-hidden">
                <img
                  src={imgRectangle12}
                  alt="Traditional besan and dry fruit sweets"
                  className="w-full h-full max-w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Heading, story copy, 4 circular red highlights */}
          <div className="w-full md:flex-1 min-w-0 flex flex-col items-center text-center">
            <h2 className="font-display font-bold text-[#e31e24] text-[44px] sm:text-[56px] xl:text-[74px] 2xl:text-[78.12px] leading-tight tracking-[2.4px] lg:tracking-[3.12px]">
              About Us
            </h2>
            <img
              src={img1070073843445Converted021}
              alt=""
              className="mt-1 w-[220px] sm:w-[290px] lg:w-[345px] max-w-full h-auto object-contain"
            />

            <p className="mt-7 sm:mt-9 font-body font-normal text-black text-[17px] sm:text-[20px] xl:text-[24px] 2xl:text-[28px] leading-[1.48] tracking-[0.8px] lg:tracking-[1.12px] max-w-[863px]">
              <strong className="font-bold">Welcome to Durva Ladu</strong>, where tradition meets
              taste! We specialize in crafting authentic, homemade laddus made from high-quality
              ingredients that bring a burst of flavor in every bite. Our laddus are prepared with
              love, following age-old recipes passed down through generations, ensuring a
              delightful experience with every mouthful. Whether it&apos;s a festive celebration or
              a sweet craving, <strong className="font-bold">Durva Ladu</strong> is here to bring
              you the best of traditional Indian sweets.
            </p>

            {/* 4 red circular icon badges */}
            <div className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-6 xl:gap-12 w-full max-w-[730px]">
              {aboutHighlights.map((item) => (
                <div key={item.alt} className="flex flex-col items-center">
                  <div className="relative w-[84px] h-[84px] sm:w-[92px] sm:h-[92px] xl:w-[103px] xl:h-[103px] flex items-center justify-center">
                    <img
                      src={imgEllipse3}
                      alt=""
                      className="absolute inset-0 w-full h-full max-w-full object-contain"
                    />
                    <img
                      src={item.icon}
                      alt={item.alt}
                      className="relative z-10 w-[53%] h-[53%] max-w-full object-contain"
                    />
                  </div>
                  <span className="mt-3 font-body font-semibold text-[#e31e24] text-[15px] sm:text-[17px] xl:text-[18px] leading-[24px] text-center">
                    {item.titleLines[0]}
                    <br />
                    {item.titleLines[1]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
