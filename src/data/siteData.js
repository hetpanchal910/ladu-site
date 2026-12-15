import {
  img20230716194412Fpdl1,
  img20230716194412Fpdl2,
  img20230716194412Fpdl3,
  img20230716194412Fpdl4,
  imgRectangle57,
  imgRectangle58,
  imgRectangle59,
  imgRectangle60,
  imgRectangle65,
  imgRectangle66,
  imgRectangle67,
  imgRectangle68,
  imgRectangle69,
  imgRectangle70,
  imgImage1,
  imgImage2,
  imgImage3,
  imgRectangle77,
  imgImage4,
  imgImage5,
  imgRectangle5,
  imgCompanyLogo3Svg,
  imgCompanyLogo4Svg,
  imgCompanyLogo5Svg,
  imgCompanyLogo1Svg,
  imgCompanyLogo2Svg,
} from '../assets/figmaAssets'

export const navLinksLeft = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
]

export const navLinksRight = [
  { label: 'Product', href: '#products' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' },
]

export const heroHighlights = [
  'Freshly made',
  'Pure ingredients',
  'Hygienically packed',
]

export const aboutHighlights = [
  {
    titleLines: ['Authentic', 'Taste'],
    icon: imgRectangle57,
    alt: 'Authentic Taste',
  },
  {
    titleLines: ['Hygienic', 'Preparation'],
    icon: imgRectangle58,
    alt: 'Hygienic Preparation',
  },
  {
    titleLines: ['Customer', 'Satisfaction'],
    icon: imgRectangle60,
    alt: 'Customer Satisfaction',
  },
  {
    titleLines: ['Premium', 'Ingredients'],
    icon: imgRectangle59,
    alt: 'Premium Ingredients',
  },
]

export const products = [
  {
    id: 'durva-special-ladu',
    name: 'Durva Special Ladu',
    nameLines: ['Durva Special', 'Ladu'],
    price: '₹ 400.00',
    image: img20230716194412Fpdl1,
  },
  {
    id: 'besan-ladu',
    name: 'Besan Ladu',
    nameLines: ['Besan Ladu'],
    price: '₹ 380.00',
    image: img20230716194412Fpdl2,
  },
  {
    id: 'kaju-katli',
    name: 'Kaju Katli',
    nameLines: ['Kaju Katli'],
    price: '₹ 450.00',
    image: img20230716194412Fpdl3,
  },
  {
    id: 'mix-namkeen',
    name: 'Mix Namkeen',
    nameLines: ['Mix Namkeen'],
    price: '₹ 250.00',
    image: img20230716194412Fpdl4,
    cropClass: 'h-[118.67%] left-[-5.86%] top-[-12.45%] w-[111.73%] max-w-none',
  },
]

export const legacyStats = [
  { value: '10+', label: 'Years of Tradition' },
  { value: '5000+', label: 'Happy Customers' },
  { value: '120+', label: 'Monthly Festive Orders' },
  { value: '100%', label: 'Pure Ingredients' },
]

export const services = [
  {
    title: 'Handmade with Love',
    description:
      'Our laddus are freshly handcrafted with pure ghee, jaggery, and high-quality ingredients for an authentic taste.',
    icon: imgRectangle65,
    accent: '#fe0505',
  },
  {
    title: 'Variety of Laddus',
    description:
      'Choose from Besan, Dry Fruit, Coconut, and our special jaggery-based healthy laddus.',
    icon: imgRectangle66,
    accent: '#fecc00',
  },
  {
    title: 'Bulk Orders & Catering',
    description:
      'Perfect for weddings, festivals, and celebrations—customized bulk orders available.',
    icon: imgRectangle67,
    accent: '#fe0505',
  },
  {
    title: 'Personalized Laddus',
    description:
      'We offer sugar-free, extra dry-fruit, or customized laddus tailored to your needs.',
    icon: imgRectangle68,
    accent: '#fecc00',
    iconCropClass: 'h-[121.33%] left-[-10.12%] top-[-8.66%] w-[116.38%] max-w-none',
  },
  {
    title: 'Packaging',
    description:
      'Each laddu is packed with care, ensuring long-lasting freshness and hygiene.',
    icon: imgRectangle69,
    accent: '#fe0505',
    iconCropClass: 'h-[104.98%] left-0 top-[-4.58%] w-full max-w-none',
  },
  {
    title: 'Nationwide Delivery',
    description:
      'Get your favorite laddus delivered anywhere in India, fresh and on time.',
    icon: imgRectangle70,
    accent: '#fecc00',
  },
]

export const galleryImages = [
  {
    id: 1,
    src: imgImage1,
    alt: 'Golden boondi laddus stacked fresh',
  },
  {
    id: 2,
    src: imgImage3,
    alt: 'Bowl of crunchy spiced namkeen mixture',
  },
  {
    id: 3,
    src: imgImage4,
    alt: 'Festive platter of assorted traditional Indian sweets',
  },
  {
    id: 4,
    src: imgImage2,
    alt: 'Silver thali of handmade festive laddus and barfi',
  },
  {
    id: 5,
    src: imgRectangle77,
    alt: 'Traditional Besan Ladu garnished with pistachios',
    cropClass: 'h-[134.42%] left-0 top-[-5.35%] w-full max-w-none',
  },
  {
    id: 6,
    src: imgImage5,
    alt: 'Assorted crispy namkeen and sev in glass bowls',
  },
]

export const partnerLogos = [
  { id: 'logo-3', src: imgCompanyLogo3Svg, alt: 'Logoipsum partner 1', widthClass: 'w-[210px] lg:w-[259px]' },
  { id: 'logo-4', src: imgCompanyLogo4Svg, alt: 'Logoipsum partner 2', widthClass: 'w-[205px] lg:w-[255px]' },
  { id: 'logo-5', src: imgCompanyLogo5Svg, alt: 'Logoipsum partner 3', widthClass: 'w-[208px] lg:w-[256px]' },
  { id: 'logo-1', src: imgCompanyLogo1Svg, alt: 'Logoipsum partner 4', widthClass: 'w-[240px] lg:w-[309px]' },
  { id: 'logo-2', src: imgCompanyLogo2Svg, alt: 'Logoipsum partner 5', widthClass: 'w-[208px] lg:w-[256px]' },
]

export const testimonials = [
  {
    id: 1,
    quote:
      'Tasting the Durva Ladu Besan Ladu instantly took me back to my childhood. It reminded me of my grandma’s traditional recipe — soft, fresh, and full of love. There’s something special about the purity and warmth in every bite. It truly feels homemade.',
    author: 'Cameron Williamson',
    city: 'Ahmedabad',
    avatar: imgRectangle5,
  },
]
