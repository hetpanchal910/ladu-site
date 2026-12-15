import {
  imgImage,
  img1070073843445Converted23,
  imgEllipse2,
} from '../assets/figmaAssets'
import { products } from '../data/siteData'

export default function Products() {
  return (
    <section
      id="products"
      className="relative w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-[90px]"
    >
      {/* Faint background photo clipped inside overflow-hidden section */}
      <img
        src={imgImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full max-w-full object-cover opacity-14 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-14 text-center">
        <div className="flex flex-col items-center">
          <h2 className="font-display font-bold text-[#e31e24] text-[44px] sm:text-[60px] xl:text-[80px] leading-tight tracking-[2.4px] lg:tracking-[3.2px]">
            Our Products
          </h2>
          <img
            src={img1070073843445Converted23}
            alt=""
            className="mt-1 w-[260px] sm:w-[410px] lg:w-[531px] max-w-full h-auto object-contain"
          />
          <p className="mt-6 sm:mt-8 font-body font-medium text-black text-[17px] sm:text-[20px] xl:text-[23px] leading-[1.45] tracking-[1.15px] max-w-[987px]">
            We take pride in offering a delightful range of traditional Indian sweets and savory
            snacks. Each product is made with high-quality ingredients, following age-old recipes
            passed down through generations.
          </p>
        </div>

        {/* 4 Product Circles: stacked on <768px, 4 columns on md+ */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 lg:gap-8 xl:gap-12">
          {products.map((product) => (
            <article key={product.id} className="flex flex-col items-center group min-w-0">
              <div className="relative w-[220px] max-w-full md:w-full md:max-w-[200px] lg:max-w-[225px] xl:max-w-[285px] 2xl:max-w-[348px] aspect-square flex items-center justify-center">
                {/* Dashed red border circle */}
                <img
                  src={imgEllipse2}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-[-1%] w-[102%] h-[102%] max-w-none pointer-events-none transition-transform duration-500 group-hover:rotate-12"
                />

                {/* Product image */}
                <div className="relative w-[83.3%] h-[83.3%] rounded-full overflow-hidden">
                  {product.cropClass ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className={`absolute ${product.cropClass}`}
                    />
                  ) : (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full max-w-full object-cover"
                    />
                  )}
                </div>
              </div>

              <h3 className="mt-6 sm:mt-8 font-product font-semibold text-[#2a2a2a] text-[20px] md:text-[18px] lg:text-[21px] xl:text-[25px] 2xl:text-[27.86px] leading-snug text-center min-h-[56px] flex flex-col justify-center">
                {product.nameLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h3>

              <p className="mt-2 font-product font-medium text-[#e31e24] text-[20px] md:text-[18px] lg:text-[21px] xl:text-[25px] 2xl:text-[27.86px] leading-normal">
                {product.price}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
