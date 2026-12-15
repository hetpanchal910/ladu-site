import {
  img1070073843445Converted24,
  imgHeaderDesignDurva051,
} from '../assets/figmaAssets'
import { legacyStats } from '../data/siteData'

export default function StatsBar() {
  return (
    <section
      aria-label="The Durva Ladu Legacy"
      className="relative w-full overflow-hidden bg-[#e31e24] py-14 sm:py-16 lg:py-[68px]"
    >
      <div className="max-w-[1860px] mx-auto px-4 sm:px-8 lg:px-11 text-center">
        <div className="flex flex-col items-center">
          <h2 className="font-display font-bold text-white text-[38px] sm:text-[52px] xl:text-[64px] 2xl:text-[69.12px] leading-tight tracking-[2px] lg:tracking-[2.76px]">
            The Durva Ladu Legacy
          </h2>
          <img
            src={img1070073843445Converted24}
            alt=""
            className="mt-2 w-[260px] sm:w-[440px] lg:w-[580px] 2xl:w-[618px] max-w-full h-auto object-contain"
          />
        </div>

        {/* 4 White Scalloped Stamp Cards: stacked on <768px */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6 xl:gap-10 2xl:gap-[55px]">
          {legacyStats.map((stat) => (
            <div
              key={stat.label}
              className="relative w-full max-w-[340px] md:max-w-[417px] mx-auto aspect-[417/188] flex flex-col items-center justify-center px-5"
            >
              {/* Scalloped stamp shape showing full wavy border */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img
                  src={imgHeaderDesignDurva051}
                  alt=""
                  className="absolute h-[166.8%] left-[-20.5%] top-[-27.7%] w-[139.9%] max-w-none"
                />
              </div>

              <div className="relative z-10 flex flex-col items-center justify-center w-full">
                <span className="font-display font-bold text-[#e31e24] text-[40px] sm:text-[46px] lg:text-[46px] xl:text-[56px] 2xl:text-[65.07px] leading-none tracking-[2px] 2xl:tracking-[2.6px]">
                  {stat.value}
                </span>
                <span className="mt-2 font-body font-semibold text-black text-[15px] sm:text-[18px] lg:text-[16px] xl:text-[20px] 2xl:text-[25px] leading-tight tracking-[0.6px] 2xl:tracking-[1.05px] whitespace-nowrap">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
