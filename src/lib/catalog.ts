/**
 * Live SKU catalog mirrored from the company's IndiaMART storefront:
 * https://www.indiamart.com/thegeneralmaterials-corporation/
 *
 * Prices are the listed IndiaMART prices at the time of capture and are
 * indicative only — they change, and final pricing depends on site
 * conditions, water test results and installation scope.
 */

export type CatalogItem = {
  /** Product slug this SKU belongs to (see lib/products.ts). */
  category: string;
  name: string;
  /** Listed price, digits only with Indian grouping — e.g. "95,000". */
  price: string;
  /** Pricing unit as listed — "Piece", "Kg", "sq ft", "Plant". */
  unit: string;
  image: string;
  /** Key spec bullets exactly as listed on IndiaMART. */
  specs: string[];
};

export const catalog: CatalogItem[] = [
  // ─────────────────────────────────────────────────────────
  // WATER SOFTENERS
  // ─────────────────────────────────────────────────────────
  {
    category: "water-softeners",
    name: "Zero B AS3 Softening System",
    price: "95,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491088437/SM/VG/YS/123133381/zerob-as3-water-softener-500x500.jpeg",
    specs: [
      "Capacity: 3000 LPH",
      "Resin volume: 50 L",
      "Salt tank: 200 L",
      "Operation: Automatic",
      "Model: Zero B Softener 50",
    ],
  },
  {
    category: "water-softeners",
    name: "Water Softening System (WTP)",
    price: "2,25,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/488248151/FE/DA/IS/123133381/ro-water-purifier-500x500.jpg",
    specs: [
      "Flow rate: 1–2 m³/hr",
      "Type: Ion exchange softener",
      "Operation: PLC controlled",
      "Body: FRP",
      "Incl. flow meter, UV steriliser, sand + carbon filter",
    ],
  },
  {
    category: "water-softeners",
    name: "Industrial Water Softener",
    price: "58,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/5/512225923/UT/LA/XC/123133381/industrial-water-softener-500x500.jpg",
    specs: [
      "Flow rate: 1500 LPH",
      "Material: Stainless steel",
      "Automation: Automatic",
      "Water source: Borewell",
    ],
  },
  {
    category: "water-softeners",
    name: "Fully Automatic Water Softener",
    price: "75,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/2/580861498/XX/VP/TN/123133381/product-jpeg-500x500.jpeg",
    specs: [
      "Flow rate: 3000 LPH",
      "Resin volume: 100 L",
      "Max hardness input: 800 PPM",
      "Vessel: FRP",
      "Brand: ORG",
    ],
  },
  {
    category: "water-softeners",
    name: "Zero B Pou Water Softener",
    price: "10,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/581476575/IW/KJ/JR/123133381/hws-booklet-2019-a5-size-10-10-19-1-1-500x500.png",
    specs: [
      "Capacity: 10 LPH",
      "Resin volume: 10 L",
      "Operation: Automatic",
      "Body: FRP",
      "Use: Household / institutional",
    ],
  },
  {
    category: "water-softeners",
    name: "NGS Manual Softener",
    price: "57,550",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/581476663/XS/DG/ZV/123133381/hws-booklet-2019-a5-size-10-10-19-1-1-500x500.png",
    specs: [
      "Flow rate: 1000 LPH",
      "Type: Ion exchange",
      "Max hardness input: 800 PPM",
      "Automation: Fully automatic",
    ],
  },
  {
    category: "water-softeners",
    name: "TATA Water Softener with Jumbo Filter",
    price: "72,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/2/580860990/OZ/UK/HA/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Flow rate: 1000 LPH",
      "Plant type: Dual vessel",
      "Type: Ion exchange",
      "Body: FRP",
      "Max hardness input: 800 PPM",
    ],
  },
  {
    category: "water-softeners",
    name: "TATA Water Softener",
    price: "72,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/2/580860672/DS/ED/ZR/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Plant type: Dual vessel",
      "Automation: Fully automatic",
      "Body: FRP",
      "Application: Commercial",
    ],
  },
  {
    category: "water-softeners",
    name: "Water Softener Plant — Home & Industrial",
    price: "72,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498227076/US/HL/ZG/123133381/water-softener-plant-for-home-industrial-500x500.jpg",
    specs: [
      "Type: Ion exchange",
      "Automation: Fully automatic",
      "Application: Domestic & industrial",
    ],
  },
  {
    category: "water-softeners",
    name: "Water Softener Salt Tablet",
    price: "25",
    unit: "Kg",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/5/512298809/CM/BB/JA/123133381/water-softener-salt-tablet-500x500.jpeg",
    specs: [
      "NaCl purity: 99.5%",
      "Form: Tablets",
      "Packaging: 25 Kg",
      "Grade: Industrial",
      "Use: Softener regeneration, dishwasher, pool",
    ],
  },

  // ─────────────────────────────────────────────────────────
  // SAND FILTERS
  // ─────────────────────────────────────────────────────────
  {
    category: "sand-filters",
    name: "Auto Iron Remover Filter",
    price: "84,990",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491633733/JB/WC/IJ/123133381/auto-iron-remover-filter-500x500.jpg",
    specs: [
      "Capacity: 2000 LPH",
      "Flow rate: 3 m³/hr",
      "Vessel: FRP",
      "Automation: Automatic",
      "Brand: Zero B",
    ],
  },
  {
    category: "sand-filters",
    name: "Water Softener & Sand Filter (dual vessel)",
    price: "72,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/2/580862169/NT/MS/PD/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Flow rate: 1000 LPH",
      "Plant type: Dual vessel",
      "Automation: Fully automatic",
      "Body: FRP",
      "Application: Commercial",
    ],
  },
  {
    category: "sand-filters",
    name: "Commercial Water Filter",
    price: "1,35,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/582055049/NE/UG/RD/123133381/commercial-water-filter-500x500.jpg",
    specs: [
      "Technology: Sand filtration + UF/UV/RO",
      "Body: Stainless steel",
      "Installation: Floor mounted",
    ],
  },
  {
    category: "sand-filters",
    name: "Water Filtering System",
    price: "5,00,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/5/512235420/NQ/NZ/QC/123133381/industrial-water-softener-500x500.jpg",
    specs: [
      "Filter stages: 5",
      "Skid material: SS304",
      "Mounting: Floor standing",
      "Automation: Semi-automatic",
      "Raw source: Borewell / municipal / river / tank",
    ],
  },

  // ─────────────────────────────────────────────────────────
  // DRINKING RO SYSTEMS
  // ─────────────────────────────────────────────────────────
  {
    category: "drinking-ro-systems",
    name: "Zero B Intello RO (25 LPH)",
    price: "42,950",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491083060/DC/YT/JE/123133381/zero-b-intello-ro-25lph-water-purifiers-8-l-ess-technology-500x500.jpg",
    specs: [
      "Technology: RO + UV",
      "Flow rate: 12 LPH",
      "Inlet: 25 LPH",
      "Warranty: 1 year comprehensive",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B Intello RO Water Purifier",
    price: "37,500",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490643092/LI/LC/ZJ/123133381/zerob-skid-ro-water-purifier-500x500.jpg",
    specs: [
      "Technology: RO + UV + UF with ESS",
      "Purification: 8 L/hr",
      "Digital monitor",
      "Intelligent system",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B Sapphire RO Water Purifier",
    price: "26,999",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/581475711/MR/FD/BI/123133381/hws-booklet-2019-a5-size-10-10-19-1-1-500x500.png",
    specs: [
      "Technology: RO + UV + UF",
      "Storage: 6 L",
      "Purification: 8 L/hr",
      "7-stage purification",
      "Wall mount",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Sapphire RO AFT — Zero B",
    price: "23,800",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491478586/HN/BE/AQ/123133381/sapphire-ro-aft-zero-b-500x500.jpg",
    specs: [
      "Technology: RO + UV + UF",
      "Storage: 6 L",
      "Purification: 10 L/hr",
      "Flow rate: 9 L/hr",
      "Wall mount",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B Power RO Water Purifier",
    price: "28,500",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/581475577/DV/QF/AO/123133381/hws-booklet-2019-a5-size-10-10-19-1-1-500x500.png",
    specs: [
      "Technology: RO + UV + UF",
      "Handles TDS up to 3000 ppm",
      "Storage: 6 L",
      "Wall mounted",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B Pristine / Wave+ RO Water Purifier",
    price: "16,999",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/581475635/ZA/GV/KK/123133381/hws-booklet-2019-a5-size-10-10-19-1-1-500x500.png",
    specs: [
      "Technology: RO + UV + UF",
      "6-stage purification",
      "Purification: 8 L/hr",
      "Input TDS up to 1500 ppm",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Kitchenmate RO & ESS Water Purifier",
    price: "25,990",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490575055/PL/IR/ZQ/123133381/new-kitchenmate-uv-under-the-sink-purifier-500x500.jpeg",
    specs: [
      "Storage: 8 L",
      "Purification: 12 LPH",
      "Under-sink / wall mounted",
      "ESS sanitisation technology",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B UV Kitchenmate — Under Counter (5 L)",
    price: "14,750",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490610797/TM/CZ/CI/123133381/zerob-kitchenmate-uv-under-the-sink-2-lpm-500x500.jpeg",
    specs: [
      "Technology: RO + UV",
      "Purification: 10 L/hr",
      "Mounting: Under sink",
      "Power: 35 W",
      "4-stage purification",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "New Kitchenmate UV Under-Sink Purifier",
    price: "12,500",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491488174/QO/RE/ZO/123133381/new-kitchen-mate-uv-under-the-sink-purifier-500x500.png",
    specs: [
      "Filter: UF system",
      "6-stage purification",
      "Purification: 10 L/hr",
      "Storage: 8 L",
      "UV lamp: 11 W",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B UV Kitchenmate Water Purifier",
    price: "20,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490575055/PL/IR/ZQ/123133381/new-kitchenmate-uv-under-the-sink-purifier-500x500.jpeg",
    specs: [
      "Technology: UV + UF",
      "Storage: 6 L",
      "Purification: 10 L/hr",
      "Mounting: Under sink",
      "Weight: 5.3 kg",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B UV Grande 2X UV+UF",
    price: "9,766",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490561379/MY/NW/UL/123133381/zerob-uv-grande-2x-uv-uf-water-purifier-500x500.jpg",
    specs: [
      "Technology: RO + UV + UF",
      "Tank: 6 L",
      "Power: 20 W",
      "Flow rate: up to 1 LPM",
      "Weight: 5.2 kg",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B UV Grande — UV Active Silver",
    price: "9,732",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490522368/XM/VY/OK/123133381/zero-b-uv-grande-uv-active-silver-technology-500x500.jpeg",
    specs: [
      "Technology: UV only",
      "Storage: 4 L",
      "UV lamp: 11 W",
      "Power: 20 W",
      "Weight: 4.4 kg",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B UV Grande Water Purifier",
    price: "14,750",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490600109/QE/PN/KC/123133381/zerob-uv-grande-plus-uv-active-silver-technology-500x500.jpeg",
    specs: [
      "Technology: UV + UF",
      "Storage: 7–8 L",
      "Tank: 6 L",
      "UV lamp: 8 W",
      "Weight: 4.4 kg",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B UV Grande (wall mount, no storage)",
    price: "11,550",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491678598/RO/AG/JZ/123133381/zero-b-uv-grande-water-purifier-500x500.png",
    specs: [
      "Technology: UV",
      "Storage: none (online)",
      "Mounting: Wall mount",
      "UV lamp: 11 W",
      "Weight: 6 kg",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B UV Lite Water Purifier",
    price: "9,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/489837298/RG/YU/BV/123133381/zerob-uv-lite-500x500.jpg",
    specs: [
      "Technology: UV only",
      "Tank: 5 L",
      "UV lamp: 11 W",
      "Flow rate: up to 1 L/min",
      "Weight: 4 kg",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B 4 Ltr UV RO Water Purifier",
    price: "8,490",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490513407/JB/LS/MF/123133381/4-ltr-zerob-uv-grande-500x500.jpeg",
    specs: [
      "Technology: UV only",
      "Capacity: 4 L",
      "Power: 20 W",
      "LED indications",
      "Weight: 4.4 kg",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B Ignite Hot+Normal UF/UV (HN2 Series)",
    price: "23,599",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490621970/PY/PY/GP/123133381/zerob-ignite-hot-normal-uf-uv-online-hn2-series-500x500.jpg",
    specs: [
      "Technology: RO + UV + UF",
      "Purification: 10 L/hr",
      "Mounting: Table top",
      "Auto flushing",
      "Weight: 7.2 kg",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B Skid Ion Exchange RO Purifier",
    price: "37,099",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490643092/LI/LC/ZJ/123133381/zerob-skid-ro-water-purifier-500x500.jpg",
    specs: [
      "Technology: RO + UV",
      "Storage: 8 L",
      "Salt rejection: up to 95%",
      "Recovery: up to 35%",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Skid RO Water Purifier (30 LPH)",
    price: "30,500",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490634777/KF/PU/FB/123133381/zerob-skid-ro-water-purifier-500x500.jpg",
    specs: [
      "Capacity: 30 LPH commercial",
      "6-stage RO + UV",
      "High-flow membrane",
      "Operation: Automatic",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "RO Water Purifier (domestic)",
    price: "9,999",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577684657/BP/XP/XD/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Technology: RO",
      "Purification: 10 LPH",
      "Storage: 10 L",
      "Mounting: Wall mounted",
      "Warranty: 1 year",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Water Purifier (UV + RO)",
    price: "22,999",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490522362/HN/YD/XH/123133381/zero-b-uv-grande-uv-active-silver-technology-500x500.jpeg",
    specs: [
      "Storage: 8 L",
      "Purification: 10 LPH",
      "Method: UV + RO",
      "Wall mounted",
      "Warranty: 1 year",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B Hydrolife Health Crafter",
    price: "2,95,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491064763/VO/IA/ZB/123133381/zerob-hydrolife-health-crafter-500x500.jpeg",
    specs: [
      "Technology: RO + UV + UF",
      "Storage: 8 L",
      "Purification: 10 L/hr",
      "Mounting: Table top",
      "Model: Hydrolife",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B Hydrolife",
    price: "3,39,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/578560983/GR/WW/VY/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Technology: RO + UV + UF + Mineral",
      "Storage: 8 L",
      "Plant capacity: 25 LPH",
      "Mounting: Table top",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B Eco Smart Water Purifier (150 LPH)",
    price: "1,19,990",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490634777/KF/PU/FB/123133381/zerob-skid-ro-water-purifier-500x500.jpg",
    specs: [
      "Technology: RO + UV + UF",
      "Plant capacity: 150 LPH",
      "Purification: 20 L/hr",
      "Mounting: Floor mount",
      "Input TDS: up to 1500 ppm",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "Zero B Eco Smart 100 LPH RO Purifier",
    price: "1,18,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/581476411/EY/PB/AL/123133381/hws-booklet-2019-a5-size-10-10-19-1-1-500x500.png",
    specs: [
      "Capacity: 100 LPH",
      "Plant type: Commercial",
      "Recovery: 70% (HRR technology)",
      "Technology: RO",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "50 LPH Hot & Normal Water Purifier",
    price: "59,500",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/PDFImage/2025/2/491517511/BM/HR/VE/123133381/50-lph-wmd-hot-normal-water-purifier-500x500.png",
    specs: [
      "Technology: RO + UV + UF",
      "Purification: 20 L/hr",
      "Mounting: Table top",
      "Brand: Zero B",
    ],
  },
  {
    category: "drinking-ro-systems",
    name: "UV Water Purifier (online UV/UF)",
    price: "11,550",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/581474264/VF/ID/OZ/123133381/online-uv-uf-1-500x500.png",
    specs: [
      "Technology: UV + UF online",
      "Mounting: Wall mount",
      "No storage tank",
    ],
  },

  // ─────────────────────────────────────────────────────────
  // WATER PURIFICATION PLANTS (industrial)
  // ─────────────────────────────────────────────────────────
  {
    category: "water-purification-plants",
    name: "Stainless Steel Water Purification Plant",
    price: "1,45,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/488246484/NP/EK/RE/123133381/water-purifier-500x500.jpg",
    specs: [
      "Capacity: 5000 LPH",
      "Technology: Reverse osmosis",
      "Automation: Fully automatic",
      "Body: FRP",
      "Application: Industries",
    ],
  },
  {
    category: "water-purification-plants",
    name: "Industrial RO Water Purifier Plant",
    price: "1,75,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/488244259/TN/EJ/XC/123133381/ro-water-purifier-500x500.jpg",
    specs: [
      "Capacity: 1000 LPH",
      "RO capacity: 500 LPH",
      "Material: FRP",
      "Brand: Ion Exchange",
      "Automation: Automatic",
    ],
  },
  {
    category: "water-purification-plants",
    name: "Commercial Reverse Osmosis System",
    price: "1,50,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498227812/QX/PA/IC/123133381/commercial-reverse-osmosis-system-500x500.jpg",
    specs: [
      "RO capacity: 1000 LPH",
      "Purification: 250 LPH",
      "Automation: Fully automatic",
      "Material: Mild steel",
      "Membrane: TFC",
    ],
  },
  {
    category: "water-purification-plants",
    name: "Reverse Osmosis System (1000 LPH)",
    price: "1,85,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498226890/WN/AS/QJ/123133381/reverse-osmosis-systems-500x500.jpg",
    specs: [
      "Capacity: 1000 LPH",
      "RO capacity: 500 L/hr",
      "Material: FRP",
      "Plant type: Commercial",
      "Automation: Fully automatic",
    ],
  },
  {
    category: "water-purification-plants",
    name: "Water Purification System (100 LPH)",
    price: "1,35,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/488246895/FC/UR/JH/123133381/ro-water-purifier-plant-500x500.jpg",
    specs: [
      "Capacity: 100 LPH",
      "Technology: UV + RO + UF + sand filtration",
      "Body: Stainless steel",
      "Installation: Floor mounted",
    ],
  },
  {
    category: "water-purification-plants",
    name: "DM Water Plant",
    price: "1,57,000",
    unit: "Plant",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/582055359/DY/HE/YG/123133381/dm-water-plant-500x500.jpg",
    specs: [
      "Capacity: 20000 LPH",
      "Technology: Mixed bed DM",
      "Automation: Manual",
      "Body: FRP",
      "Application: Industrial",
    ],
  },
  {
    category: "water-purification-plants",
    name: "FRP RO Plant",
    price: "1,57,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498227269/HE/UV/CN/123133381/frp-ro-plant-500x500.jpg",
    specs: [
      "Capacity: 1000 LPH",
      "RO capacity: 250 LPH",
      "Membranes: 4",
      "Stages: 5",
      "Automation: Manual",
    ],
  },
  {
    category: "water-purification-plants",
    name: "Stainless Steel RO Plant",
    price: "1,99,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498228037/JT/XK/TI/123133381/stainless-steel-ro-plant-500x500.jpeg",
    specs: [
      "Material grade: SS 304",
      "RO capacity: 1000 L/hr",
      "Capacity: 500 LPH",
      "Automation: Automatic",
      "Made in India",
    ],
  },
  {
    category: "water-purification-plants",
    name: "Automatic Mineral Water Plant",
    price: "3,05,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498227477/YW/GX/FG/123133381/automatic-mineral-water-plant-500x500.jpg",
    specs: [
      "Plant capacity: 3000 LPH",
      "Filling: 100 bottles/min",
      "Plant type: Industrial RO",
      "Automation: Automatic",
    ],
  },
  {
    category: "water-purification-plants",
    name: "Industrial Water Purifier",
    price: "2,50,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/4/501974868/OQ/WJ/WV/123133381/industrial-water-purifier-500x500.jpg",
    specs: [
      "Capacity: 1000 LPH",
      "Storage: 1000 L",
      "Technology: RO + UV + UF",
      "Automation: Fully automatic",
      "Material: Stainless steel",
    ],
  },

  // ─────────────────────────────────────────────────────────
  // HEAT PUMPS
  // ─────────────────────────────────────────────────────────
  {
    category: "heat-pumps",
    name: "Air Source Heat Pump",
    price: "1,23,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/7/626328900/CT/AM/JM/123133381/image-1cd70d66-500x500.png",
    specs: [
      "Type: Air to water",
      "Heating capacity: 3–5 kW",
      "COP: 4–4.5",
      "Refrigerant: R410A",
      "Compressor: Screw",
      "Power: 230 V single phase",
    ],
  },
  {
    category: "heat-pumps",
    name: "Split Heat Pump",
    price: "1,27,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/7/626330540/LN/WY/RW/123133381/split-heat-pump-500x500.png",
    specs: [
      "Type: Air to water",
      "Heating capacity: 3–5 kW",
      "COP: 4–4.5",
      "Refrigerant: R410A",
      "Installation: Outdoor",
    ],
  },
  {
    category: "heat-pumps",
    name: "Domestic Heat Pump (300 L)",
    price: "1,55,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/6/621017307/FJ/YT/DQ/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Tank: 300 L",
      "Heating capacity: 3–5 kW",
      "COP: 4–4.5",
      "Compressor: Rotary",
      "Refrigerant: R410A",
    ],
  },
  {
    category: "heat-pumps",
    name: "Heat Pump (500 L, split)",
    price: "1,75,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/579914308/HT/SZ/WW/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Tank: 500 L",
      "Type: Air to water, split",
      "Heating capacity: 3–5 kW",
      "Tank material: Glass lined steel",
      "Refrigerant: R410A",
    ],
  },
  {
    category: "heat-pumps",
    name: "Heat Pump Water Heater (300 L)",
    price: "2,05,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/579924299/PY/BO/EB/123133381/product-jpeg-500x500.jpeg",
    specs: [
      "Tank: 300 L",
      "Heating capacity: 5.5 kW",
      "Type: Split",
      "Tank material: Glass lined steel",
      "Warranty: 5 years",
    ],
  },
  {
    category: "heat-pumps",
    name: "Central Water Heating System",
    price: "2,05,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/2/582040668/NY/GO/FB/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Centralised hot water plant",
      "Type: Air to water",
      "Application: Residential / commercial",
    ],
  },

  // ─────────────────────────────────────────────────────────
  // PRESSURE PUMPS
  // ─────────────────────────────────────────────────────────
  {
    category: "pressure-pumps",
    name: "Grundfos CMB Pump",
    price: "57,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577811755/OZ/WP/FC/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Model: Grundfos CMB",
      "Power: 1 HP",
      "Max head: 50 m",
      "Max discharge: 5 m³/hr",
      "Material: Cast iron",
      "Single phase",
    ],
  },
  {
    category: "pressure-pumps",
    name: "High Pressure Pump (CRN)",
    price: "57,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577807889/UG/BT/BR/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Model: CRN",
      "Motor: 1 HP / 0.75 kW",
      "Type: Horizontal multistage",
      "Max head: 100 m",
      "Material: Bronze",
    ],
  },
  {
    category: "pressure-pumps",
    name: "Booster Pump (24 V DC)",
    price: "23,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577813868/NY/DY/ZE/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Power: 24 W, 24 V DC",
      "Rated flow: 1.2 LPM",
      "Max pressure: 100 psi",
      "Membrane capacity: 80 GPD",
      "Brand: Aquaguard",
    ],
  },
  {
    category: "pressure-pumps",
    name: "Pressure Booster Pump",
    price: "57,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577811876/ON/DW/YN/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Application: Pressure boosting",
      "Power: 1 HP",
      "Single phase",
      "Material: Cast iron",
    ],
  },

  // ─────────────────────────────────────────────────────────
  // SOLAR WATER HEATING
  // ─────────────────────────────────────────────────────────
  {
    category: "solar-water-heating",
    name: "Solarize (300 LPD)",
    price: "55,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577982000/EO/VN/BN/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Capacity: 300 LPD",
      "Collector: Flat plate (FPC)",
      "System: Pressurised",
      "Inner tank: Galvanised iron",
      "Warranty: 10 years",
      "Backup: 2 kW",
    ],
  },
  {
    category: "solar-water-heating",
    name: "Solarizer Solar Water Heater (200 L)",
    price: "65,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577982484/KJ/FM/BR/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Capacity: 200 L",
      "System: Pressurised",
      "Tank: Glass lined",
      "Collector area: 3 m²",
      "Insulation: PUF",
      "Magnesium anode protection",
    ],
  },
  {
    category: "solar-water-heating",
    name: "Solar Water Heater (200 LPD)",
    price: "67,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577983319/HP/DR/UZ/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Capacity: 200 LPD",
      "Collector: Flat plate (FPC)",
      "Inner tank: Glass lined",
      "Warranty: 5 years",
      "Frame: Aluminium",
      "Backup: 2 kW",
    ],
  },
  {
    category: "solar-water-heating",
    name: "Industrial Solar Water Heater (2000 L)",
    price: "2,03,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577982006/TJ/TC/HB/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Capacity: 2000 L",
      "System: Pressurised",
      "Rated pressure: 3 bar",
      "Tank: Glass lined",
      "Collector area: 20 m²",
      "Insulation: PUF",
    ],
  },

  // ─────────────────────────────────────────────────────────
  // SOLAR + HEAT PUMP HYBRID
  // ─────────────────────────────────────────────────────────
  {
    category: "solar-heat-pump-hybrid",
    name: "Solarizer Heat Pump",
    price: "2,00,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/578266507/JG/SI/MS/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Type: Air to water",
      "Heating capacity: 3–5 kW",
      "COP: 3.5–4",
      "Compressor: Rotary",
      "Magnesium anode protection",
      "Works on cloudy days",
    ],
  },
  {
    category: "solar-heat-pump-hybrid",
    name: "Solarizer Spring HPSH-500 (solar collector compatible)",
    price: "2,00,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/581475188/SW/TR/XA/123133381/solarizer-heat-pump-brochure-500x500.png",
    specs: [
      "Storage: 300 / 500 L",
      "Heat pump: 0.9–1.5 kW",
      "Tank: Glass enamel coated",
      "Insulation: PUF",
      "Solar panel compatible",
    ],
  },

  // ─────────────────────────────────────────────────────────
  // WATER COOLERS
  // ─────────────────────────────────────────────────────────
  {
    category: "water-coolers",
    name: "Zero B ICY Hot Pro Water Cooler",
    price: "87,750",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490718828/ZW/QL/ZV/123133381/zerob-icy-hot-pro-500x500.jpeg",
    specs: [
      "Storage: 60 L",
      "Cooling: 100 L/hr",
      "Purification: RO + UV + UF",
      "Taps: 3",
      "Body: Stainless steel",
      "Refrigerant: R410A",
    ],
  },
  {
    category: "water-coolers",
    name: "Zero B RO ECO Chill Water Cooler",
    price: "1,10,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491055758/ZG/FK/OL/123133381/zerob-ro-eco-chill-40-120-100-500x500.jpg",
    specs: [
      "Storage: 60 L",
      "Cooling: 20 L/hr",
      "Purification: RO + UV + UF",
      "Taps: 3",
      "Body: SS304",
    ],
  },
  {
    category: "water-coolers",
    name: "Zero B RO Eco Chill (150 L)",
    price: "1,17,975",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491057767/YH/KR/KS/123133381/zerob-ro-eco-chill-500x500.jpg",
    specs: [
      "Storage: 150 L",
      "Cooling: 20 L/hr",
      "Purification: RO + UV",
      "Body: Full SS",
      "Refrigerant: R134A",
    ],
  },
  {
    category: "water-coolers",
    name: "Zero B ICY Hot Jumbo Water Cooler",
    price: "1,96,926",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490710789/CX/VA/EX/123133381/zerob-icy-hot-jumbo-500x500.jpeg",
    specs: [
      "Storage: 20 L",
      "Cooling: 20 L/hr",
      "Purification: RO + UV + UF",
      "Taps: 3",
      "Body: Stainless steel",
    ],
  },
  {
    category: "water-coolers",
    name: "Stainless Steel Water Cooler",
    price: "84,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498228166/JU/PF/DC/123133381/stainless-steel-water-cooler-500x500.jpg",
    specs: [
      "Storage: 100 L",
      "Cooling: 10 L/hr",
      "Body: Full stainless steel",
      "Dispensing: Cold + normal",
    ],
  },
  {
    category: "water-coolers",
    name: "Water Dispenser — Hot / Cold / Normal",
    price: "14,000",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491055759/DQ/HA/BA/123133381/zerob-ro-eco-chill-40-120-100-500x500.jpg",
    specs: [
      "Technology: RO + UV + UF",
      "Storage: 6.2 L",
      "Capacity: 50 LPH",
      "Brand: Blue Star",
      "Wall mounted",
    ],
  },

  // ─────────────────────────────────────────────────────────
  // SAFETY NETS & NETTING
  // ─────────────────────────────────────────────────────────
  {
    category: "safety-nets",
    name: "Bird Net",
    price: "2",
    unit: "sq ft",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577749215/VC/GH/FX/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Material: HDPE",
      "Mesh: 25 mm (1 inch)",
      "Twine: 1.0 mm",
      "Colour: White",
      "Roll: 10 m × 30 m",
      "UV stabilised",
    ],
  },
  {
    category: "safety-nets",
    name: "Industrial Pigeon Net",
    price: "5",
    unit: "sq ft",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583968185/AO/TK/OE/123133381/8-500x500.jpg",
    specs: [
      "Material: HDPE",
      "Mesh: 50 mm (2 inch)",
      "Twine: 1.5 mm",
      "Colour: Green",
      "Shade: 90%",
      "Min order: 100 sq ft",
    ],
  },
  {
    category: "safety-nets",
    name: "Industrial Safety Net (fall protection)",
    price: "6",
    unit: "sq ft",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583968186/ZE/OB/NK/123133381/garware-anti-bird-net-500x500.jpeg",
    specs: [
      "Material: HDPE",
      "Mesh: 50 mm",
      "Rope: 8 mm dia",
      "Triple layer",
      "Breaking strength: 5 kN",
      "Min order: 100 sq ft",
    ],
  },
  {
    category: "safety-nets",
    name: "Rat Net",
    price: "350",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/584695294/KN/SB/OM/123133381/rat-net-500x500.jpg",
    specs: [
      "Material: Polypropylene / HDPE",
      "Mesh: 19 mm",
      "Rope: 2 mm dia",
      "Reusable",
      "Min order: 100 pieces",
    ],
  },
  {
    category: "safety-nets",
    name: "Pet Safety Net",
    price: "10",
    unit: "sq ft",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577757815/AM/MS/QM/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Material: HDPE",
      "Mesh: 40 mm",
      "Double layer, knotted",
      "Colour: Black",
      "Size: 10 m × 5 m",
      "Use: Fall protection",
    ],
  },
  {
    category: "safety-nets",
    name: "Sports Cricket Net",
    price: "10",
    unit: "sq ft",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583968221/FK/UR/PH/123133381/net-cricket-500x500.jpg",
    specs: [
      "Material: HDPE",
      "Mesh: 25 mm",
      "Twine: 2.5 mm",
      "Size: 50 m × 3.05 m",
      "Colour: Green",
      "UV stabilised",
    ],
  },
  {
    category: "safety-nets",
    name: "Cricket Practice Net",
    price: "8",
    unit: "sq ft",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583968222/LY/OA/IW/123133381/net-cricket-500x500.jpg",
    specs: [
      "Material: HDPE",
      "Mesh: 50 mm",
      "Thickness: 4 mm, double twine",
      "Size: 60 × 10 ft",
      "Use: Ground, terrace, indoor",
    ],
  },
  {
    category: "safety-nets",
    name: "Nylon Cricket Net",
    price: "8",
    unit: "sq ft",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583968218/LK/CT/QS/123133381/712sceeyhdl-500x500.jpg",
    specs: [
      "Material: HDPE",
      "Mesh: 50 mm",
      "Thickness: 2.5 mm",
      "Use: Training & practice",
    ],
  },
  {
    category: "safety-nets",
    name: "Coconut Safety Net",
    price: "4,500",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/590609453/US/FO/JE/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Material: Nylon",
      "Type: Tree surround",
      "Mesh: 25 mm",
      "Rope: 4 mm (border 6 mm)",
      "Install height: 5–10 m",
      "UV stabilised",
    ],
  },
  {
    category: "safety-nets",
    name: "Safety Net for Coconut Tree",
    price: "7,500",
    unit: "Piece",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/590609814/IY/VV/IK/123133381/product-jpeg-500x500.jpg",
    specs: [
      "Material: Nylon",
      "Type: Tree surround",
      "Mesh: 75 mm",
      "Rope: 2–3 mm",
      "Install height: 5–10 m",
      "Min order: 4 pieces",
    ],
  },
];

export function getCatalogFor(categorySlug: string): CatalogItem[] {
  return catalog.filter((item) => item.category === categorySlug);
}

export const catalogCount = catalog.length;
