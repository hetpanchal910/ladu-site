import {
  imgBg1111,
  img1070073843445Converted061,
  img1070073843445Converted22,
  imgStar2,
  imgGlyph01,
  imgGlyph02,
  imgGlyph03,
  imgGlyph04,
  imgGlyph05,
  imgGlyph06,
  imgGlyph07,
  imgGlyph08,
  imgGlyph09,
  imgGlyph010,
  imgGroup,
  imgCiDoubleQuotesL,
  imgLine1,
  imgGroup84,
} from '../assets/figmaAssets'
import { partnerLogos, testimonials } from '../data/siteData'

function TestimonialBadge() {
  return (
    <div
      className="relative h-[34.782px] w-[141.3px] overflow-hidden shrink-0"
      aria-label="Testimonial"
    >
      <div className="absolute inset-[11.62%_78.63%_11.53%_2.46%]">
        <img src={imgGroup} alt="" className="block w-full h-full max-w-none" />
      </div>
      <div className="absolute inset-[31.52%_66.27%_32.04%_26.36%]">
        <img src={imgGlyph01} alt="" className="block w-full h-full max-w-none" />
      </div>
      <div className="absolute inset-[40.27%_58.93%_31.5%_34.64%]">
        <img src={imgGlyph02} alt="" className="block w-full h-full max-w-none" />
      </div>
      <div className="absolute inset-[40.27%_51.97%_31.5%_41.98%]">
        <img src={imgGlyph03} alt="" className="block w-full h-full max-w-none" />
      </div>
      <div className="absolute inset-[34.08%_47.09%_31.65%_48.74%]">
        <img src={imgGlyph04} alt="" className="block w-full h-full max-w-none" />
      </div>
      <div className="absolute inset-[29.43%_44.13%_32.04%_53.84%]">
        <img src={imgGlyph05} alt="" className="block w-full h-full max-w-none" />
      </div>
      <div className="absolute inset-[40.27%_32.86%_32.04%_57.36%]">
        <img src={imgGlyph06} alt="" className="block w-full h-full max-w-none" />
      </div>
      <div className="absolute inset-[40.27%_25.04%_31.5%_68.34%]">
        <img src={imgGlyph07} alt="" className="block w-full h-full max-w-none" />
      </div>
      <div className="absolute inset-[40.27%_17.62%_32.04%_76.18%]">
        <img src={imgGlyph08} alt="" className="block w-full h-full max-w-none" />
      </div>
      <div className="absolute inset-[29.43%_14.29%_32.04%_83.68%]">
        <img src={imgGlyph05} alt="" className="block w-full h-full max-w-none" />
      </div>
      <div className="absolute inset-[40.27%_7.09%_31.52%_86.89%]">
        <img src={imgGlyph09} alt="" className="block w-full h-full max-w-none" />
      </div>
      <div className="absolute inset-[31.52%_3.77%_32.04%_94.36%]">
        <img src={imgGlyph010} alt="" className="block w-full h-full max-w-none" />
      </div>
    </div>
  )
}

export default function Testimonials() {
  const active = testimonials[0]

  return (
    <>
      {/* Partner / Logo Carousel Strip — single row on md+ */}
      <section
        aria-label="Featured Partners"
        className="w-full bg-white py-8 sm:py-12 overflow-hidden"
      >
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-2 md:grid-cols-5 items-center justify-items-center gap-6 lg:gap-8">
          {partnerLogos.map((logo) => (
            <div
              key={logo.id}
              className="w-[140px] sm:w-[175px] md:w-[130px] lg:w-[170px] xl:w-[210px] 2xl:w-[255px] h-[42px] sm:h-[52px] 2xl:h-[62.5px] flex items-center justify-center"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="w-full h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </section>

      {/* What Our Customers Say — clean 2-part flex layout with 30% desktop visual */}
      <section className="relative w-full overflow-hidden bg-[#f8f8f8]">
        {/* Left subtle pattern backdrop clipped inside overflow-hidden section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-full md:w-[68%] overflow-hidden"
        >
          <img
            src={imgBg1111}
            alt=""
            className="h-full w-[197.94%] max-w-none object-cover opacity-90"
          />
        </div>

        <div className="relative z-10 max-w-[1920px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8 lg:gap-10 py-12 sm:py-16 lg:py-[72px] px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-[96px]">
          {/* Left Column: Heading + Testimonial Card + Dots */}
          <div className="w-full md:flex-1 min-w-0 flex flex-col">
            {/* Heading */}
            <div className="flex flex-col items-center text-center">
              <h2 className="font-display font-bold text-[#e31e24] text-[36px] sm:text-[48px] lg:text-[54px] xl:text-[62px] 2xl:text-[69.12px] leading-tight tracking-[1.8px] lg:tracking-[2.76px]">
                What Our Customers Say
              </h2>
              <div className="relative mt-2 w-[250px] sm:w-[380px] xl:w-[500px] 2xl:w-[591px] max-w-full aspect-[591/49.25] overflow-hidden">
                <img
                  src={img1070073843445Converted22}
                  alt=""
                  className="absolute h-[115.36%] left-[-6.82%] top-[-0.41%] w-[113.49%] max-w-none"
                />
              </div>
            </div>

            {/* Testimonial Card */}
            <article className="mt-10 sm:mt-12 bg-white rounded-[21.04px] shadow-[0px_0px_32.616px_0px_rgba(0,0,0,0.25)] overflow-hidden flex flex-col md:flex-row w-full max-w-[969px] mx-auto">
              {/* Quote Body */}
              <div className="relative flex-1 min-w-0 p-6 sm:p-8 xl:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div
                      className="flex items-center drop-shadow-[0px_24px_30px_rgba(21,21,21,0.15)]"
                      aria-label="5 out of 5 stars"
                    >
                      {[0, 1, 2, 3, 4].map((idx) => (
                        <img
                          key={idx}
                          src={imgStar2}
                          alt=""
                          className="w-[24px] h-[24px] sm:w-[28px] sm:h-[28px] 2xl:w-[32.68px] 2xl:h-[32.68px]"
                        />
                      ))}
                    </div>
                    <TestimonialBadge />
                  </div>

                  <p className="mt-6 font-body font-normal text-black text-[15px] sm:text-[16.78px] leading-[1.666] max-w-[511px]">
                    {active.quote}
                  </p>
                </div>

                <div className="mt-7 flex items-end justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-[#fe0505] text-[19.25px] leading-none">
                      {active.author}
                    </span>
                    <img src={imgLine1} alt="" className="w-[15.78px] h-[1.05px] rotate-90" />
                    <span className="font-body font-normal text-[#696969] text-[18.94px] leading-none">
                      {active.city}
                    </span>
                  </div>

                  <img
                    src={imgCiDoubleQuotesL}
                    alt=""
                    aria-hidden="true"
                    className="w-[52px] sm:w-[68px] 2xl:w-[84px] max-w-full h-auto aspect-square shrink-0"
                  />
                </div>
              </div>

              {/* Customer Portrait (~30% card width on desktop) */}
              <div className="w-full md:w-[30%] shrink-0 overflow-hidden">
                <img
                  src={active.avatar}
                  alt={active.author}
                  className="w-full h-full max-w-full object-cover"
                />
              </div>
            </article>

            {/* Pagination dots */}
            <div className="mt-9 flex justify-center">
              <img
                src={imgGroup84}
                alt="Testimonial pagination indicator"
                className="w-[169px] max-w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* Right Column: Storefront / Sweets Showcase (~30% width on desktop) */}
          <div className="w-full max-w-[460px] md:max-w-none md:w-[30%] shrink-0 min-w-0 mx-auto md:mx-0 overflow-hidden rounded-2xl md:rounded-none">
            <img
              src={img1070073843445Converted061}
              alt="Durva Ladu — A Taste of Tradition storefront and sweets showcase"
              className="w-full max-w-full h-auto object-contain"
            />
          </div>
        </div>
      </section>
    </>
  )
}
