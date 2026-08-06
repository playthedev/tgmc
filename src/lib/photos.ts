export type PhotoCategory =
  | "RO & Purifiers"
  | "Water Softeners"
  | "Filters"
  | "Treatment Plants"
  | "Solar Water Heating"
  | "Heat Pumps"
  | "Water Coolers"
  | "Pumps"
  | "Safety Nets";

export type PhotoGroup = {
  slug: string;
  title: string;
  price: string;
  category: PhotoCategory;
  images: string[];
};

/**
 * Every product photo published on the IndiaMART photo gallery
 * (indiamart.com/thegeneralmaterials-corporation/photos.html), grouped by
 * listing so the same item's multiple angles stay together in the lightbox.
 */
export const photoGroups: PhotoGroup[] = [
  {
    slug: "ro-water-purifiers",
    title: "RO Water Purifiers",
    price: "₹9,999 / Piece",
    category: "RO & Purifiers",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577684657/BP/XP/XD/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577684671/KP/IL/WY/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577684673/WK/PC/TP/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577684677/UI/FE/LN/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577684691/TZ/XP/GL/123133381/product-500x500.jpg",
    ],
  },
  {
    slug: "stainless-steel-water-cooler",
    title: "Stainless Steel Water Cooler",
    price: "₹84,000 / Piece",
    category: "Water Coolers",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498228166/JU/PF/DC/123133381/stainless-steel-water-cooler-500x500.jpg",
    ],
  },
  {
    slug: "zero-b-intello-ro-25lph",
    title: "25 LPH Zero B Intello RO Water Purifier",
    price: "₹42,950 / Piece",
    category: "RO & Purifiers",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491083060/DC/YT/JE/123133381/zero-b-intello-ro-25lph-water-purifiers-8-l-ess-technology-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/489223012/VU/VH/AR/123133381/zero-b-intello-ro-25lph-water-purifiers-8-l-ess-technology-500x500.jpeg",
      "https://5.imimg.com/data5/SELLER/PDFImage/2025/2/489222946/ZY/XU/CT/123133381/zero-b-intello-ro-25lph-water-purifiers-8-l-ess-technology-500x500.png",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/489223011/BF/UR/DW/123133381/zero-b-intello-ro-25lph-water-purifiers-8-l-ess-technology-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491087076/QZ/NZ/VZ/123133381/zero-b-intello-ro-25lph-water-purifiers-8-l-ess-technology-500x500.jpg",
    ],
  },
  {
    slug: "zero-b-uv-grande-silver",
    title: "Zero B UV Grande — UV Active Silver Technology",
    price: "₹9,732 / Piece",
    category: "RO & Purifiers",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490522368/XM/VY/OK/123133381/zero-b-uv-grande-uv-active-silver-technology-500x500.jpeg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490522716/YI/KL/IL/123133381/zero-b-uv-grande-uv-active-silver-technology-500x500.jpeg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490522718/UL/GQ/AC/123133381/zero-b-uv-grande-uv-active-silver-technology-500x500.jpeg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490522721/IB/ZH/JO/123133381/zero-b-uv-grande-uv-active-silver-technology-500x500.jpeg",
    ],
  },
  {
    slug: "zero-b-uv-grande-2x",
    title: "Zero B UV Grande — 2X UV+UF",
    price: "₹9,766 / Piece",
    category: "RO & Purifiers",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490561379/MY/NW/UL/123133381/zerob-uv-grande-2x-uv-uf-water-purifier-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490561725/BH/UG/SU/123133381/zerob-uv-grande-2x-uv-uf-water-purifier-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490561727/WF/JI/WQ/123133381/zerob-uv-grande-2x-uv-uf-water-purifier-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490561729/LU/TJ/QT/123133381/zerob-uv-grande-2x-uv-uf-water-purifier-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490561731/TN/NT/OC/123133381/zerob-uv-grande-2x-uv-uf-water-purifier-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490561738/ZT/FD/UQ/123133381/zerob-uv-grande-2x-uv-uf-water-purifier-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490561747/UM/GX/BQ/123133381/zerob-uv-grande-2x-uv-uf-water-purifier-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490561753/QD/SL/KC/123133381/zerob-uv-grande-2x-uv-uf-water-purifier-500x500.jpg",
    ],
  },
  {
    slug: "zero-b-pou-water-softener",
    title: "Zero B POU Water Softener",
    price: "₹10,000 / Piece",
    category: "Water Softeners",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/581476575/IW/KJ/JR/123133381/hws-booklet-2019-a5-size-10-10-19-1-1-500x500.png",
    ],
  },
  {
    slug: "ngs-manual-softener",
    title: "NGS Manual Softener",
    price: "₹57,550 / Piece",
    category: "Water Softeners",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/581476663/XS/DG/ZV/123133381/hws-booklet-2019-a5-size-10-10-19-1-1-500x500.png",
    ],
  },
  {
    slug: "zero-b-eco-smart-100lph",
    title: "Zero B Eco Smart 100 LPH RO Water Purifier",
    price: "₹1.18 Lakh / Piece",
    category: "RO & Purifiers",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/581476411/EY/PB/AL/123133381/hws-booklet-2019-a5-size-10-10-19-1-1-500x500.png",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341871/ZL/ML/FP/123133381/product-jpeg-500x500.jpeg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341868/VZ/MJ/IA/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341869/ZN/FC/OE/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341870/LW/AL/YL/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "kitchenmate-ro-ess",
    title: "Kitchenmate RO & ESS Water Purifier",
    price: "₹25,990 / Piece",
    category: "RO & Purifiers",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/581475635/ZA/GV/KK/123133381/hws-booklet-2019-a5-size-10-10-19-1-1-500x500.png",
    ],
  },
  {
    slug: "zero-b-sapphire-ro",
    title: "Zero B Sapphire RO Water Purifier",
    price: "₹26,999 / Piece",
    category: "RO & Purifiers",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/581475711/MR/FD/BI/123133381/hws-booklet-2019-a5-size-10-10-19-1-1-500x500.png",
    ],
  },
  {
    slug: "ss-water-purification-plant",
    title: "Stainless Steel Water Purification Plant",
    price: "₹1.45 Lakh / Piece",
    category: "Treatment Plants",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/2/488246484/NP/EK/RE/123133381/water-purifier-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341772/DS/QG/ZS/123133381/product-jpeg-500x500.jpeg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341764/SA/TS/FC/123133381/product-jpeg-500x500.jpeg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341759/TU/BH/TP/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341761/NY/WA/BV/123133381/product-jpeg-500x500.jpeg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341760/DN/YB/UJ/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341773/EY/PK/PH/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "industrial-ro-water-purifier-plant",
    title: "Industrial RO Water Purifier Plant",
    price: "₹1.75 Lakh / Piece",
    category: "Treatment Plants",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/2/488244259/TN/EJ/XC/123133381/ro-water-purifier-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577683492/XY/YY/MX/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577683499/CW/YE/ZW/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "commercial-reverse-osmosis-system",
    title: "Commercial Reverse Osmosis System",
    price: "₹1.50 Lakh / Piece",
    category: "Treatment Plants",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498227812/QX/PA/IC/123133381/commercial-reverse-osmosis-system-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498227814/HN/SK/HU/123133381/commercial-reverse-osmosis-system-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498227815/XY/UN/LE/123133381/commercial-reverse-osmosis-system-500x500.png",
    ],
  },
  {
    slug: "reverse-osmosis-systems",
    title: "Reverse Osmosis Systems",
    price: "₹1.85 Lakh / Piece",
    category: "Treatment Plants",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498226890/WN/AS/QJ/123133381/reverse-osmosis-systems-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498226889/VY/RG/HJ/123133381/reverse-osmosis-systems-500x500.png",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341786/CM/SQ/SF/123133381/product-jpeg-500x500.jpeg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341782/XJ/NU/WQ/123133381/product-jpeg-500x500.jpeg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341788/HL/WK/ZO/123133381/product-jpeg-500x500.jpeg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341789/QJ/BA/AT/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341790/XX/YR/WZ/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "auto-iron-remover-filter",
    title: "Auto Iron Remover Filter",
    price: "₹84,990 / Piece",
    category: "Filters",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491633733/JB/WC/IJ/123133381/auto-iron-remover-filter-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491633734/JV/FA/AS/123133381/auto-iron-remover-filter-500x500.jpg",
    ],
  },
  {
    slug: "zero-b-as3-softening-systems",
    title: "Zero B AS3 Softening Systems",
    price: "₹95,000 / Piece",
    category: "Water Softeners",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491088437/SM/VG/YS/123133381/zerob-as3-water-softener-500x500.jpeg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491092871/DQ/LS/SF/123133381/zerob-as3-water-softener-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491092905/RO/VU/VG/123133381/zerob-as3-water-softener-500x500.jpg",
    ],
  },
  {
    slug: "water-softening-systems-wtp",
    title: "Water Softening Systems WTP",
    price: "₹2.25 Lakh / Piece",
    category: "Water Softeners",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/2/488248151/FE/DA/IS/123133381/ro-water-purifier-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341796/FK/MW/CR/123133381/product-jpeg-500x500.jpeg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341797/AF/TJ/VF/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/595341799/PC/QP/KF/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "industrial-water-softener",
    title: "Industrial Water Softener",
    price: "₹58,000 / Piece",
    category: "Water Softeners",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/5/512225923/UT/LA/XC/123133381/industrial-water-softener-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/5/512235271/SY/DP/PM/123133381/industrial-water-softener-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/5/512235617/GP/DD/KG/123133381/industrial-water-softener-500x500.jpg",
    ],
  },
  {
    slug: "fully-automatic-water-softener",
    title: "Fully Automatic Water Softener",
    price: "₹75,000 / Piece",
    category: "Water Softeners",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/2/580861498/XX/VP/TN/123133381/product-jpeg-500x500.jpeg",
    ],
  },
  {
    slug: "water-filtering-system",
    title: "Water Filtering System",
    price: "₹5 Lakh / Piece",
    category: "Filters",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/5/512235420/NQ/NZ/QC/123133381/industrial-water-softener-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/489482507/FE/BF/MB/123133381/auto-water-softener-plant-3000-lph-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/489482504/WE/QM/ZC/123133381/auto-water-softener-plant-3000-lph-500x500.jpg",
    ],
  },
  {
    slug: "industrial-solar-water-heater",
    title: "Industrial Solar Water Heater",
    price: "₹2.03 Lakh / Piece",
    category: "Solar Water Heating",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577982006/TJ/TC/HB/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577982007/HO/NS/CI/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "solarizer-solar-water-heater",
    title: "Solarizer Solar Water Heater",
    price: "₹65,000 / Piece",
    category: "Solar Water Heating",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577982484/KJ/FM/BR/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577982498/UI/XN/XZ/123133381/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577982497/IV/WX/FH/123133381/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577982499/EZ/IZ/GC/123133381/product-500x500.jpg",
    ],
  },
  {
    slug: "solarize",
    title: "Solarize",
    price: "₹55,000 / Piece",
    category: "Solar Water Heating",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577982000/EO/VN/BN/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577982552/RG/VN/DK/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577982553/HA/IJ/UU/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577982554/AQ/IV/DL/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "solar-water-heater",
    title: "Solar Water Heater",
    price: "₹67,000 / Piece",
    category: "Solar Water Heating",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577983319/HP/DR/UZ/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577983983/GQ/WB/MD/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577983986/GT/GJ/ZF/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "zero-b-icy-hot-pro",
    title: "Zero B ICY Hot Pro Water Cooler",
    price: "₹87,750 / Piece",
    category: "Water Coolers",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490718828/ZW/QL/ZV/123133381/zerob-icy-hot-pro-500x500.jpeg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490718837/PS/FM/VU/123133381/zerob-icy-hot-pro-500x500.jpeg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490718833/VV/QS/GO/123133381/zerob-icy-hot-pro-500x500.jpeg",
    ],
  },
  {
    slug: "zero-b-ro-eco-chill-40-120",
    title: "Zero B RO ECO Chill Water Cooler (40–120)",
    price: "₹1.10 Lakh / Piece",
    category: "Water Coolers",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491055758/ZG/FK/OL/123133381/zerob-ro-eco-chill-40-120-100-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491055759/DQ/HA/BA/123133381/zerob-ro-eco-chill-40-120-100-500x500.jpg",
    ],
  },
  {
    slug: "zero-b-ro-eco-chill",
    title: "Zero B RO Eco Chill Water Cooler",
    price: "₹1.18 Lakh / Piece",
    category: "Water Coolers",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491057767/YH/KR/KS/123133381/zerob-ro-eco-chill-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491057793/OC/YJ/RL/123133381/zerob-ro-eco-chill-500x500.jpg",
    ],
  },
  {
    slug: "zero-b-icy-hot-jumbo",
    title: "Zero B ICY Hot Jumbo Water Cooler",
    price: "₹1.97 Lakh / Piece",
    category: "Water Coolers",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490710789/CX/VA/EX/123133381/zerob-icy-hot-jumbo-500x500.jpeg",
    ],
  },
  {
    slug: "domestic-heat-pump",
    title: "Domestic Heat Pump",
    price: "₹1.55 Lakh / Piece",
    category: "Heat Pumps",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/6/621017307/FJ/YT/DQ/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/PDFImage/2026/6/621016836/ZB/SO/DR/123133381/domestic-heat-pump-500x500.png",
      "https://5.imimg.com/data5/SELLER/PDFImage/2026/6/621016838/HV/JW/XH/123133381/domestic-heat-pump-500x500.png",
      "https://5.imimg.com/data5/SELLER/PDFImage/2026/6/621016837/DR/TV/CP/123133381/domestic-heat-pump-500x500.png",
      "https://5.imimg.com/data5/SELLER/PDFImage/2026/6/621016839/CJ/DE/JI/123133381/domestic-heat-pump-500x500.png",
    ],
  },
  {
    slug: "heat-pump-water-heater",
    title: "Heat Pump Water Heater",
    price: "₹2.05 Lakh / Piece",
    category: "Heat Pumps",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/579924299/PY/BO/EB/123133381/product-jpeg-500x500.jpeg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/579924281/ML/UU/WZ/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "heat-pump-175000",
    title: "Heat Pump",
    price: "₹1.75 Lakh / Piece",
    category: "Heat Pumps",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/579914308/HT/SZ/WW/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/579914547/FA/HI/YF/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/579914548/WN/ZO/NQ/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/579924276/PP/RV/PU/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "air-source-heat-pump",
    title: "Air Source Heat Pump",
    price: "₹1.23 Lakh / Piece",
    category: "Heat Pumps",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/7/626328900/CT/AM/JM/123133381/image-1cd70d66-500x500.png",
    ],
  },
  {
    slug: "split-heat-pump",
    title: "Split Heat Pump",
    price: "₹1.27 Lakh / Piece",
    category: "Heat Pumps",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/7/626330540/LN/WY/RW/123133381/split-heat-pump-500x500.png",
    ],
  },
  {
    slug: "booster-pump",
    title: "Booster Pump",
    price: "₹23,000 / Piece",
    category: "Pumps",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577813868/NY/DY/ZE/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577814030/VR/BE/HQ/123133381/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577814000/BQ/SH/JA/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577814033/CO/EV/SN/123133381/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577814031/DW/KS/LN/123133381/product-500x500.jpg",
    ],
  },
  {
    slug: "grundfos-pumps",
    title: "Grundfos Pumps",
    price: "₹57,000 / Piece",
    category: "Pumps",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577811755/OZ/WP/FC/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577811779/ML/TH/OZ/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577808168/TP/DS/AT/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "high-pressure-pumps",
    title: "High Pressure Pumps",
    price: "₹57,000 / Piece",
    category: "Pumps",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577807889/UG/BT/BR/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577807898/IC/DG/ZC/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577807899/PL/OV/MQ/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "bird-net",
    title: "Bird Net",
    price: "₹2 / sq ft",
    category: "Safety Nets",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577749215/VC/GH/FX/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577749249/FT/KX/OG/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577748760/NO/DG/UO/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577749227/YQ/ZC/UV/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "industrial-pigeon-net",
    title: "Industrial Pigeon Net",
    price: "₹5 / sq ft",
    category: "Safety Nets",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583968185/AO/TK/OE/123133381/8-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583994511/TT/MF/LM/123133381/industrial-pigeon-net-500x500.jpg",
    ],
  },
  {
    slug: "rat-net",
    title: "Rat Net",
    price: "₹350 / Piece",
    category: "Safety Nets",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/584695294/KN/SB/OM/123133381/rat-net-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2026/2/584695296/UP/YW/UC/123133381/rat-net-500x500.jpg",
    ],
  },
  {
    slug: "industrial-safety-nets",
    title: "Industrial Safety Nets",
    price: "₹6 / sq ft",
    category: "Safety Nets",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583968186/ZE/OB/NK/123133381/garware-anti-bird-net-500x500.jpeg",
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583994425/FZ/BM/XA/123133381/sports-nets-500x500.jpg",
    ],
  },
  {
    slug: "tata-water-softener-sand-filter",
    title: "TATA Water Softener & Sand Filter",
    price: "₹57,000 / Piece",
    category: "Water Softeners",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/2/580861802/ML/TD/PL/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "tata-water-softener-jumbo-filter",
    title: "TATA Water Softener with Jumbo Filter",
    price: "₹47,500 / Piece",
    category: "Water Softeners",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/2/580860990/OZ/UK/HA/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "water-softener-95000",
    title: "Water Softener",
    price: "₹95,000 / Piece",
    category: "Water Softeners",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/589906907/LV/PA/VL/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "sports-cricket-nets",
    title: "Sports Cricket Nets",
    price: "₹10 / sq ft",
    category: "Safety Nets",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583968221/FK/UR/PH/123133381/net-cricket-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583998576/ST/YL/ZG/123133381/sports-nets-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583998579/BU/YU/KG/123133381/sports-nets-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583998812/EK/RZ/RF/123133381/sports-nets-500x500.jpg",
    ],
  },
  {
    slug: "cricket-practice-net",
    title: "Cricket Practice Net",
    price: "₹8 / sq ft",
    category: "Safety Nets",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583968222/LY/OA/IW/123133381/net-cricket-500x500.jpg",
    ],
  },
  {
    slug: "nylon-cricket-net",
    title: "Nylon Cricket Net",
    price: "₹8 / sq ft",
    category: "Safety Nets",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583968218/LK/CT/QS/123133381/712sceeyhdl-500x500.jpg",
    ],
  },
  {
    slug: "pet-safety-net",
    title: "Pet Safety Net",
    price: "₹10 / sq ft",
    category: "Safety Nets",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577757815/AM/MS/QM/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577757841/JC/PJ/PL/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577757864/PT/XO/CE/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577757891/JH/HH/AB/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577757183/YH/DO/FU/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "safety-net-coconut-tree",
    title: "Safety Net for Coconut Tree",
    price: "₹7,500 / Piece",
    category: "Safety Nets",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/590609814/IY/VV/IK/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "coconut-safety-net",
    title: "Coconut Safety Net",
    price: "₹4,500 / Piece",
    category: "Safety Nets",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/590609453/US/FO/JE/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "500-lph-reverse-osmosis-plant",
    title: "500 LPH Reverse Osmosis Plant",
    price: "₹3.50 Lakh / Piece",
    category: "Treatment Plants",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498227763/AT/HA/XW/123133381/reverse-osmosis-plants-50lph-500x500.jpg",
    ],
  },
  {
    slug: "industrial-ro-system",
    title: "Industrial RO System",
    price: "₹1.57 Lakh / Piece",
    category: "Treatment Plants",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/2/488245848/MV/AW/TI/123133381/water-purifier-500x500.jpg",
    ],
  },
  {
    slug: "zerob-as2-water-softener-2000lph",
    title: "ZeroB AS2 Water Softener 2000 LPH",
    price: "₹57,000 / Piece",
    category: "Water Softeners",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491621203/CM/MR/RG/123133381/auto-water-softener-as2000-lph-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491621204/UM/XE/WL/123133381/auto-water-softener-as2000-lph-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491621542/IW/AC/MI/123133381/auto-water-softener-as2000-lph-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/PDFImage/2025/2/491623147/OL/ZC/FR/123133381/auto-water-softener-as2000-lph-500x500.png",
    ],
  },
  {
    slug: "tata-water-softener",
    title: "TATA Water Softener",
    price: "₹46,000 / Piece",
    category: "Water Softeners",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/2/580860672/DS/ED/ZR/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "water-softener-plant-home-industrial",
    title: "Water Softener Plant for Home & Industrial",
    price: "₹95,000 / Piece",
    category: "Water Softeners",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498227076/US/HL/ZG/123133381/water-softener-plant-for-home-industrial-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498227079/VB/RE/XZ/123133381/water-softener-plant-for-home-industrial-500x500.png",
    ],
  },
  {
    slug: "industrial-ro-plant",
    title: "Industrial RO Plant",
    price: "₹1.25 Lakh / Piece",
    category: "Treatment Plants",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577525494/AF/XO/IG/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577525504/UP/HZ/TJ/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577525505/GX/SM/JC/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "industrial-reverse-osmosis-plant",
    title: "Industrial Reverse Osmosis Plant",
    price: "₹1.20 Lakh / Piece",
    category: "Treatment Plants",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577684898/NT/OF/AL/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577684902/NL/OY/TS/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490634777/KF/PU/FB/123133381/zerob-skid-ro-water-purifier-500x500.jpg",
    ],
  },
  {
    slug: "uv-water-purifiers",
    title: "UV Water Purifiers",
    price: "₹27,999 / Piece",
    category: "RO & Purifiers",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/581474264/VF/ID/OZ/123133381/online-uv-uf-1-500x500.png",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490624534/JG/BQ/CW/123133381/zerob-ignite-hot-normal-uf-uv-online-hn2-series-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490624533/GK/FM/ZZ/123133381/zerob-ignite-hot-normal-uf-uv-online-hn2-series-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490624523/DI/JU/WX/123133381/zerob-ignite-hot-normal-uf-uv-online-hn2-series-500x500.jpg",
    ],
  },
  {
    slug: "heat-pump-zero-b-300ltr",
    title: "Heat Pump — Zero B 300 Ltr Tank",
    price: "₹1.75 Lakh / Piece",
    category: "Heat Pumps",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/579924303/TO/CF/KK/123133381/product-jpeg-500x500.jpeg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/7/621538596/FT/YP/ZA/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/579924304/DI/GB/CJ/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/7/621538161/AC/EG/CF/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "commercial-water-plant-hotel",
    title: "Commercial Water Plant for Hotel",
    price: "₹28,000 / Piece",
    category: "Treatment Plants",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/2/580863535/YC/XS/GA/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "central-water-heating-system",
    title: "Central Water Heating System",
    price: "₹1.25 Lakh / Piece",
    category: "Heat Pumps",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/2/582040668/NY/GO/FB/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/PDFImage/2026/2/581474452/WD/JT/JR/123133381/heat-pump-200-l-500-l-catalogue-500x500.png",
    ],
  },
  {
    slug: "zero-b-eco-ro-water-purifier",
    title: "Zero B Eco RO Water Purifier",
    price: "₹28,500 / Piece",
    category: "RO & Purifiers",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/581475577/DV/QF/AO/123133381/hws-booklet-2019-a5-size-10-10-19-1-1-500x500.png",
    ],
  },
  {
    slug: "solarized-heat-pump",
    title: "Solarized Heat Pump",
    price: "₹2.03 Lakh / Piece",
    category: "Heat Pumps",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/581475188/SW/TR/XA/123133381/solarizer-heat-pump-brochure-500x500.png",
    ],
  },
  {
    slug: "pressure-pump",
    title: "Pressure Pump",
    price: "₹37,000 / Piece",
    category: "Pumps",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577805267/GZ/RH/VG/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577805448/MH/AY/ZU/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577805427/TJ/WP/TC/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577805340/NZ/JI/JR/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577805412/XP/UK/FZ/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577805376/GF/MC/II/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "pressure-booster-pumps",
    title: "Pressure Booster Pumps",
    price: "₹47,000 / Piece",
    category: "Pumps",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577811876/ON/DW/YN/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "nylon-safety-netting-solutions",
    title: "Nylon Safety Netting Solutions",
    price: "₹7 / sq ft",
    category: "Safety Nets",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583999501/RU/LV/DL/123133381/nylon-safety-netting-solutions-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583999322/MD/WV/RU/123133381/nylon-safety-netting-solutions-500x500.jpeg",
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583968584/HS/YL/IF/123133381/industrial-nets-500x500.jpg",
    ],
  },
  {
    slug: "safety-net-30sqft",
    title: "Safety Net",
    price: "₹30 / sq ft",
    category: "Safety Nets",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/590613018/EZ/RZ/EL/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/590613025/YU/MB/DB/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/590613027/GS/HH/SA/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/590613030/PS/EI/SM/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/590613031/YR/NG/TN/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/590613035/EB/OE/TM/123133381/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/590613037/BS/PT/YP/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "mineral-water-plant",
    title: "Mineral Water Plant",
    price: "₹1.25 Lakh / Piece",
    category: "Treatment Plants",
    images: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577683498/YX/UD/QD/123133381/product-jpeg-500x500.jpg",
    ],
  },
  {
    slug: "commercial-water-filter",
    title: "Commercial Water Filter",
    price: "₹1.75 Lakh / Piece",
    category: "Filters",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/582055049/NE/UG/RD/123133381/commercial-water-filter-500x500.jpg",
    ],
  },
  {
    slug: "heat-pump-130000",
    title: "Heat Pump",
    price: "₹1.30 Lakh / Piece",
    category: "Heat Pumps",
    images: [
      "https://5.imimg.com/data5/SELLER/Default/2026/7/626330651/DC/CG/NO/123133381/image-1cd70d66-500x500.png",
      "https://5.imimg.com/data5/SELLER/Default/2026/7/626330653/ZQ/PU/VP/123133381/image-62c6e8cc-500x500.png",
    ],
  },
];

export const photoCategories: PhotoCategory[] = [
  "RO & Purifiers",
  "Water Softeners",
  "Filters",
  "Treatment Plants",
  "Solar Water Heating",
  "Heat Pumps",
  "Water Coolers",
  "Pumps",
  "Safety Nets",
];

export const photoCount = photoGroups.reduce(
  (sum, group) => sum + group.images.length,
  0
);

export type PreviewPhoto = {
  key: string;
  src: string;
  title: string;
  category: PhotoCategory;
};

/**
 * One representative photo per category — the trimmed-down set shown on the
 * homepage. The full library (`photoGroups`) lives on the dedicated
 * `/gallery` page instead of loading all `photoCount` images on the front page.
 */
export const photoPreview: PreviewPhoto[] = photoCategories.map((category) => {
  const group = photoGroups.find((g) => g.category === category)!;
  return { key: group.slug, src: group.images[0], title: group.title, category };
});
