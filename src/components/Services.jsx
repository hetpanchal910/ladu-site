import {
  imgBackground,
  imgUntitledDesign271,
  imgUntitledDesign281,
  img1070073843445Converted021,
} from '../assets/figmaAssets'
import { services } from '../data/siteData'

export default function Services() {
  return (
    <section
      id="services"
      className="relative w-full overflow-hidden bg-white py-14 sm:py-16 lg:py-[70px]"
    >
      {/* Subtle mandala/geometric pattern background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={imgBackground}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Decorative faded corner sweets illustrations */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute left-[-46px] top-[52px] w-[200px] lg:w-[266px] h-[180px] lg:h-[239px] opacity-25 overflow-hidden"
      >
        <img
          src={imgUntitledDesign271}
          alt=""
          className="absolute h-[173.22%] left-[-29.7%] top-[-35.98%] w-[155.64%] max-w-none"
        />
      </div>
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute right-0 top-[29px] w-[220px] lg:w-[293px] h-[240px] lg:h-[321px] opacity-25 overflow-hidden"
      >
        <img
          src={imgUntitledDesign281}
          alt=""
          className="absolute h-full left-0 top-0 w-[109.56%] max-w-none"
        />
      </div>

      <div className="relative z-10 max-w-[1648px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center">
          <h2 className="font-display font-bold text-[#e31e24] text-[48px] sm:text-[64px] xl:text-[80px] leading-tight tracking-[2.4px] lg:tracking-[3.2px]">
            Our Services
          </h2>
          <img
            src={img1070073843445Converted021}
            alt=""
            className="mt-1 w-[260px] sm:w-[360px] lg:w-[462px] h-auto object-contain"
          />
          <p className="mt-6 sm:mt-8 font-body font-medium text-black text-[17px] sm:text-[20px] xl:text-[23px] leading-[1.45] tracking-[1.15px] max-w-[1116px]">
            At Durva Ladu, we take pride in crafting authentic, handmade laddus using the finest
            ingredients and traditional recipes. Our services are designed to bring sweetness to
            every occasion while ensuring quality, freshness, and convenience.
          </p>
        </div>

        {/* 6 Service Cards: stacked on <768px, 3 columns on lg+ */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-x-[105px] xl:gap-y-[45px]">
          {services.map((service) => (
            <article
              key={service.title}
              className="bg-white rounded-[10.3px] shadow-[0px_0px_9.739px_0px_rgba(0,0,0,0.25)] overflow-hidden flex flex-col justify-between min-h-[360px] lg:min-h-[408px] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="px-6 sm:px-8 pt-10 sm:pt-12 pb-8 flex-1 flex flex-col items-center text-center">
                <div className="relative h-[125px] sm:h-[140px] w-[150px] flex items-center justify-center mb-5 overflow-hidden">
                  {service.iconCropClass ? (
                    <img
                      src={service.icon}
                      alt={service.title}
                      className={`absolute ${service.iconCropClass}`}
                    />
                  ) : (
                    <img
                      src={service.icon}
                      alt={service.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  )}
                </div>

                <h3 className="font-display font-bold text-[#fe0505] text-[28px] sm:text-[34px] xl:text-[37.87px] leading-tight tracking-[1.5px] lg:tracking-[1.89px]">
                  {service.title}
                </h3>

                <p className="mt-3 font-body font-medium text-black text-[17px] sm:text-[19px] xl:text-[21.64px] leading-[28px] tracking-[0.216px] max-w-[426px]">
                  {service.description}
                </p>
              </div>

              <div
                className="h-[12.27px] w-full shrink-0"
                style={{ backgroundColor: service.accent }}
                aria-hidden="true"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
