import { useState } from 'react'
import { X } from 'lucide-react'
import {
  img1070073843445Converted021,
  imgHeaderDesignDurva081,
} from '../assets/figmaAssets'
import { galleryImages } from '../data/siteData'

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <section
      id="gallery"
      className="relative w-full overflow-hidden bg-white py-14 sm:py-16 lg:py-[72px]"
    >
      <div className="max-w-[1820px] mx-auto px-4 sm:px-8 lg:px-14">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center">
          <h2 className="font-display font-bold text-[#e31e24] text-[44px] sm:text-[60px] xl:text-[80px] leading-tight tracking-[2.4px] lg:tracking-[3.2px]">
            Gallery
          </h2>
          <img
            src={img1070073843445Converted021}
            alt=""
            className="mt-1 w-[220px] sm:w-[290px] lg:w-[351px] max-w-full h-auto object-contain"
          />
          <p className="mt-6 sm:mt-8 font-body font-medium text-black text-[17px] sm:text-[20px] xl:text-[23px] leading-[1.45] tracking-[1.15px] max-w-[1116px]">
            Explore the heartwarming memories created with Durva Ladu. From festive celebrations to
            everyday delights, our laddus add a touch of tradition and sweetness to every occasion.
            Here are some cherished moments shared by our happy customers.
          </p>
        </div>

        {/* Gallery Grid: stacked on <768px, 3 cards per row (~30% width each) on md+ */}
        <div className="mt-12 sm:mt-14 flex flex-col md:flex-row md:flex-wrap md:justify-center gap-6 lg:gap-9">
          {galleryImages.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedImage(item)}
              className="group relative w-full md:w-[30%] aspect-[577/378] rounded-[17px] shadow-[0px_0px_14px_0px_rgba(0,0,0,0.25)] overflow-hidden text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-[#e31e24]"
            >
              {item.cropClass ? (
                <img
                  src={item.src}
                  alt={item.alt}
                  className={`absolute ${item.cropClass} transition-transform duration-500 group-hover:scale-105`}
                />
              ) : (
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full max-w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              <span className="sr-only">View larger photo: {item.alt}</span>
            </button>
          ))}
        </div>

        {/* Golden Scalloped "View More" Button */}
        <div className="mt-12 sm:mt-16 flex justify-center">
          <a
            href="#products"
            className="relative inline-flex items-center justify-center w-[210px] h-[78px] sm:w-[246px] sm:h-[91px] transition-transform hover:scale-105 active:scale-95"
          >
            <span className="absolute inset-0 overflow-hidden pointer-events-none">
              <img
                src={imgHeaderDesignDurva081}
                alt=""
                className="absolute h-[164.26%] left-[-11.79%] top-[-30.77%] w-[126.02%] max-w-none"
              />
            </span>
            <span className="relative z-10 font-display font-bold text-[#e31e24] text-[26px] sm:text-[31.33px] leading-none pb-2">
              View More
            </span>
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.alt}
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#e31e24] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w-full max-w-full max-h-[80vh] h-auto object-contain bg-black"
            />
          </div>
        </div>
      )}
    </section>
  )
}
