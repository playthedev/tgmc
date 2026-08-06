export type SpecRow = {
  model: string;
  capacity: string;
  material: string;
  power: string;
  warranty: string;
};

export type HowStep = {
  title: string;
  body: string;
};

export type Application = {
  label: string;
  detail: string;
};

export type ProductVideo = {
  id: string;
  title: string;
};

export type Product = {
  slug: string;
  name: string;
  code: string;
  /** Short, punchy marketing line — what shows on the card and in the quick view. */
  tagline: string;
  oneLiner: string;
  problem: string;
  howItWorks: HowStep[];
  specs: SpecRow[];
  applications: Application[];
  brandsNote: string;
  installNote: string;
  /** Real product photo from the IndiaMART catalog, where one exists. */
  image?: string;
  gallery?: string[];
  videos?: ProductVideo[];
};

export const products: Product[] = [
  {
    slug: "water-softeners",
    name: "Water Softeners",
    code: "WS-SERIES",
    tagline: "Say goodbye to hard water, for good.",
    oneLiner: "Removes hardness salts before they scale your geyser, taps and skin.",
    problem:
      "Bengaluru borewell water commonly tests between 300–800 mg/l hardness — well above the 200 mg/l BIS acceptable limit. Left untreated, calcium and magnesium salts crystallise inside geysers and pipework, cutting heater life and pushing up electricity bills, while leaving hair dry and skin irritated after every bath.",
    howItWorks: [
      {
        title: "Hard water enters the resin vessel",
        body: "Incoming supply is routed through a pressure vessel packed with ion-exchange resin beads charged with sodium ions.",
      },
      {
        title: "Resin swaps hardness for sodium",
        body: "Calcium and magnesium ions in the water bond to the resin; softened water carrying sodium ions passes through to your plumbing.",
      },
      {
        title: "Resin bed reaches capacity",
        body: "After a set volume has passed, the resin is fully loaded with hardness salts and needs to be recharged.",
      },
      {
        title: "Automatic brine regeneration",
        body: "The control valve backwashes the vessel and draws brine from the salt tank, stripping the resin clean and flushing hardness to drain — ready for the next cycle.",
      },
    ],
    specs: [
      { model: "WS-750", capacity: "750 LPH", material: "FRP vessel, 10 bar", power: "230V, regeneration only", warranty: "2 yr vessel / 5 yr resin" },
      { model: "WS-1500", capacity: "1,500 LPH", material: "FRP vessel, 10 bar", power: "230V, regeneration only", warranty: "2 yr vessel / 5 yr resin" },
      { model: "WS-3000", capacity: "3,000 LPH", material: "FRP vessel, 10 bar", power: "230V, regeneration only", warranty: "2 yr vessel / 5 yr resin" },
    ],
    applications: [
      { label: "2BHK apartment", detail: "WS-750 at the overhead tank inlet — covers geyser and bathroom lines." },
      { label: "Independent villa", detail: "WS-1500 sized to borewell yield, full-house softening including kitchen." },
      { label: "60-flat apartment (STP-fed)", detail: "WS-3000 duplex system at the common inlet with automatic regeneration scheduling." },
    ],
    brandsNote:
      "We stock and install Zero B and TATA water softeners, sized and selected to your incoming water hardness test result.",
    installNote:
      "Installed at the main inlet after the sump, ahead of the overhead tank. A hardness test is taken on-site to size the resin volume correctly — undersizing is the most common cause of poor softener performance.",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491088437/SM/VG/YS/123133381/zerob-as3-water-softener-500x500.jpeg",
    gallery: [
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491621203/CM/MR/RG/123133381/auto-water-softener-as2000-lph-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/5/512225923/UT/LA/XC/123133381/industrial-water-softener-250x250.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498227076/US/HL/ZG/123133381/water-softener-plant-for-home-industrial-250x250.jpg",
    ],
    videos: [{ id: "oV3PC0tMDn0", title: "Zero B AutoSoft Water Softener" }],
  },
  {
    slug: "sand-filters",
    name: "Sand Filters",
    code: "SF-SERIES",
    tagline: "Clean water starts with clear water.",
    oneLiner: "Strips turbidity, silt and suspended solids before they reach your softener or RO.",
    problem:
      "Borewell water in and around Bengaluru frequently carries fine sand, silt and iron sediment, especially after the monsoon. This turbidity clogs downstream softener resin and RO membranes, and leaves a visible residue in overhead tanks — a multi-media sand filter is the first line of defence in any treatment chain.",
    howItWorks: [
      {
        title: "Raw water enters top-down",
        body: "Water is distributed evenly across the top of a graded media bed inside the pressure vessel.",
      },
      {
        title: "Graded media traps particulate",
        body: "Layers of graded silica sand and gravel physically trap silt, rust and suspended solids as water percolates down.",
      },
      {
        title: "Clarified water exits the base",
        body: "Filtered water is collected at the bottom distributor and sent onward to storage or the next treatment stage.",
      },
      {
        title: "Periodic backwash",
        body: "Reversing flow periodically lifts and rinses the media bed, flushing accumulated solids to drain and restoring flow rate.",
      },
    ],
    specs: [
      { model: "SF-1000", capacity: "1,000 LPH", material: "FRP vessel, silica media", power: "Manual multiport valve", warranty: "2 yr vessel" },
      { model: "SF-2000", capacity: "2,000 LPH", material: "FRP vessel, silica media", power: "Manual / auto valve", warranty: "2 yr vessel" },
      { model: "SF-4000", capacity: "4,000 LPH", material: "FRP vessel, silica media", power: "Auto backwash valve", warranty: "2 yr vessel" },
    ],
    applications: [
      { label: "2BHK apartment", detail: "SF-1000 ahead of the softener, manual backwash weekly." },
      { label: "Independent villa", detail: "SF-2000 sized to borewell yield and turbidity level." },
      { label: "60-flat apartment (STP-fed)", detail: "SF-4000 with automatic timer-based backwash at the common inlet." },
    ],
    brandsNote:
      "Iron removal and multi-media filter vessels sourced from established Indian manufacturers; media graded per your raw water turbidity test.",
    installNote:
      "Always installed first in the treatment sequence — before the softener and before any RO or UF stage — to protect downstream equipment from fouling.",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491633733/JB/WC/IJ/123133381/auto-iron-remover-filter-250x250.jpg",
    gallery: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/582055049/NE/UG/RD/123133381/commercial-water-filter-250x250.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/2/580861802/ML/TD/PL/123133381/product-jpeg-250x250.jpg",
    ],
  },
  {
    slug: "drinking-ro-systems",
    name: "Drinking RO Systems",
    code: "RO-SERIES",
    tagline: "Pure, safe drinking water — straight from the tap.",
    oneLiner: "Removes dissolved salts, nitrates and TDS to make borewell water safe to drink.",
    problem:
      "Many Bengaluru borewells return TDS readings well above 1,000 mg/l with elevated nitrates and fluoride in several pockets — far past the 500 mg/l BIS drinking-water limit. A properly sized RO system with remineralisation is the standard fix for households and offices drawing on borewell or tanker supply.",
    howItWorks: [
      {
        title: "Pre-filtration",
        body: "Sediment and carbon pre-filters remove particulate and chlorine/organics that would damage the membrane.",
      },
      {
        title: "High-pressure membrane stage",
        body: "A booster pump pushes water through a semi-permeable RO membrane, rejecting dissolved salts, nitrates and most microorganisms.",
      },
      {
        title: "Storage in pressure tank",
        body: "Permeate (purified water) is held in a storage tank ready for on-demand use at the tap.",
      },
      {
        title: "Mineral cartridge polish",
        body: "A post-carbon and mineral cartridge restores taste-relevant minerals stripped during the RO stage before water reaches the tap.",
      },
    ],
    specs: [
      { model: "RO-25 (domestic)", capacity: "25 LPH", material: "Food-grade housings, TFC membrane", power: "24V DC, 60W", warranty: "1 yr system / 6 mo membrane" },
      { model: "RO-50 (commercial)", capacity: "50 LPH", material: "SS/FRP housings, TFC membrane", power: "230V, 250W", warranty: "1 yr system / 6 mo membrane" },
      { model: "RO-100 (industrial)", capacity: "100 LPH", material: "SS housings, TFC membrane", power: "230V, 550W", warranty: "1 yr system / 6 mo membrane" },
    ],
    applications: [
      { label: "2BHK apartment", detail: "RO-25 under-sink unit, direct to kitchen tap." },
      { label: "Independent villa", detail: "RO-50 with dedicated storage tank for kitchen and utility points." },
      { label: "60-flat apartment (common drinking point)", detail: "RO-100 feeding a common drinking water room with dispensing taps per block." },
    ],
    brandsNote:
      "We stock Zero B RO systems — Intello, Eco Smart and Sapphire ranges — alongside industrial RO plant components, sized to your raw TDS and daily consumption.",
    installNote:
      "Raw water TDS and pressure are tested on site before quoting — this determines membrane count, booster pump size and reject ratio.",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491083060/DC/YT/JE/123133381/zero-b-intello-ro-25lph-water-purifiers-8-l-ess-technology-250x250.jpg",
    gallery: [
      "https://5.imimg.com/data5/SELLER/Default/2025/2/488248151/FE/DA/IS/123133381/ro-water-purifier-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498227812/QX/PA/IC/123133381/commercial-reverse-osmosis-system-250x250.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498227763/AT/HA/XW/123133381/reverse-osmosis-plants-50lph-250x250.jpg",
    ],
    videos: [
      { id: "xElh8dT611E", title: "Zero B Intello — RO Water Purifier" },
      { id: "VCfMVBuEWGc", title: "Zero B Kitchenmate — Under-Counter RO" },
      { id: "xHc-OOE5IRs", title: "Zero B UV Grande — 2X UV+UF Purifier" },
    ],
  },
  {
    slug: "heat-pumps",
    name: "Heat Pumps",
    code: "HP-SERIES",
    tagline: "Hot water for a third of the running cost.",
    oneLiner: "Heats water using ambient air instead of an electric element — a fraction of the running cost.",
    problem:
      "Electric and gas geysers are the single biggest avoidable electricity cost in many Bengaluru households and guest-house operations. A heat pump moves heat from the surrounding air into the water instead of generating it resistively, typically cutting water-heating power draw to a third of a conventional geyser for the same litres delivered.",
    howItWorks: [
      {
        title: "Air is drawn across an evaporator coil",
        body: "A fan pulls ambient air over a refrigerant-filled evaporator coil, which absorbs heat even at moderate outdoor temperatures.",
      },
      {
        title: "Compressor concentrates the heat",
        body: "The compressor raises the refrigerant's pressure and temperature substantially above the water temperature.",
      },
      {
        title: "Heat is transferred to stored water",
        body: "The hot refrigerant passes through a condenser coil wrapped around or inside the storage tank, heating the water.",
      },
      {
        title: "Refrigerant cycles back",
        body: "The cooled refrigerant expands and returns to the evaporator to repeat the cycle, continuously topping up tank temperature.",
      },
    ],
    specs: [
      { model: "HP-200", capacity: "200 L tank", material: "SS 304 tank, R32 refrigerant", power: "1.1 kW compressor", warranty: "5 yr tank / 1 yr compressor" },
      { model: "HP-300", capacity: "300 L tank", material: "SS 304 tank, R32 refrigerant", power: "1.5 kW compressor", warranty: "5 yr tank / 1 yr compressor" },
      { model: "HP-500", capacity: "500 L tank", material: "SS 304 tank, R32 refrigerant", power: "2.2 kW compressor", warranty: "5 yr tank / 1 yr compressor" },
    ],
    applications: [
      { label: "2BHK apartment", detail: "HP-200 replacing a single electric geyser, sited on the utility balcony." },
      { label: "Independent villa", detail: "HP-300 centralised system feeding multiple bathrooms via insulated risers." },
      { label: "60-flat apartment (common hot water)", detail: "Multiple HP-500 units banked together for a centralised hot water plant, sized to peak morning demand." },
    ],
    brandsNote:
      "We supply Solarizer and Zero B heat pump water heaters; system sized against your peak simultaneous hot water demand, not tank volume alone.",
    installNote:
      "Requires free airflow around the unit and a condensate drain; we size the compressor to your climate exposure and recovery-time requirement.",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/7/626328900/CT/AM/JM/123133381/image-1cd70d66-250x250.png",
    gallery: [
      "https://5.imimg.com/data5/SELLER/Default/2026/7/626330540/LN/WY/RW/123133381/split-heat-pump-250x250.png",
      "https://5.imimg.com/data5/ANDROID/Default/2026/6/621017307/FJ/YT/DQ/123133381/product-jpeg-250x250.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/579924303/TO/CF/KK/123133381/product-jpeg-250x250.jpeg",
    ],
  },
  {
    slug: "pressure-pumps",
    name: "Pressure Pumps",
    code: "PP-SERIES",
    tagline: "Full pressure, every tap, every floor.",
    oneLiner: "Boosts weak overhead-tank flow to a usable shower and tap pressure.",
    problem:
      "Gravity-fed overhead tanks in mid- and low-rise Bengaluru buildings frequently deliver weak, inconsistent pressure at upper-floor showers and top-floor units. A pressure booster pump restores consistent flow without re-plumbing the building.",
    howItWorks: [
      {
        title: "Pump senses demand",
        body: "A flow or pressure switch detects when a tap or shower is opened downstream.",
      },
      {
        title: "Impeller boosts line pressure",
        body: "The pump's impeller raises water pressure to a set target as it draws from the tank or line.",
      },
      {
        title: "Pressure vessel smooths delivery",
        body: "A small pressure tank (on tank-type models) absorbs minor demand fluctuations, preventing pump short-cycling.",
      },
      {
        title: "Auto cut-off on no demand",
        body: "The pump switches off automatically once demand stops, holding line pressure until the next tap opens.",
      },
    ],
    specs: [
      { model: "PP-0.5HP", capacity: "0.5 HP, up to 1,800 LPH", material: "Cast iron / SS body", power: "230V single phase", warranty: "1 yr motor" },
      { model: "PP-1HP", capacity: "1 HP, up to 3,000 LPH", material: "Cast iron / SS body", power: "230V single phase", warranty: "1 yr motor" },
      { model: "PP-2HP", capacity: "2 HP, up to 6,000 LPH", material: "Cast iron / SS body", power: "230V / 415V", warranty: "1 yr motor" },
    ],
    applications: [
      { label: "2BHK apartment", detail: "PP-0.5HP at the overhead tank outlet, dedicated to bathroom lines." },
      { label: "Independent villa", detail: "PP-1HP whole-house booster with pressure tank for steady multi-point flow." },
      { label: "60-flat apartment (top floors)", detail: "PP-2HP hydro-pneumatic set serving upper-floor risers where gravity pressure falls short." },
    ],
    brandsNote:
      "We stock Grundfos pressure booster pumps alongside other established pump lines, matched to your static head and simultaneous-use point count.",
    installNote:
      "Sized against tank height, pipe run and number of simultaneous outlets — an oversized pump wastes power and wears fittings faster than it needs to.",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577811755/OZ/WP/FC/123133381/product-jpeg-250x250.jpg",
    gallery: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577813868/NY/DY/ZE/123133381/product-jpeg-250x250.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577811876/ON/DW/YN/123133381/product-jpeg-250x250.jpg",
    ],
  },
  {
    slug: "recirculation-pumps",
    name: "Re-circulation Pumps",
    code: "RC-SERIES",
    tagline: "Hot water on tap, instantly — no more waiting.",
    oneLiner: "Keeps hot water ready at every tap instead of running it cold before it warms up.",
    problem:
      "In villas and larger apartments with long pipe runs from the geyser or heat pump to bathrooms, users routinely waste several litres of water waiting for hot water to arrive — a re-circulation pump keeps the hot water loop primed so it's instant at the tap.",
    howItWorks: [
      {
        title: "Return line connects the loop",
        body: "A dedicated return pipe links the farthest hot water point back to the water heater, forming a closed loop.",
      },
      {
        title: "Pump maintains circulation",
        body: "A small circulator pump continuously or intermittently moves water around the loop, keeping it warm.",
      },
      {
        title: "Timer or thermostat control",
        body: "The pump runs on a schedule or cuts in when loop temperature drops below a set point, minimising standby energy use.",
      },
      {
        title: "Instant hot water at any tap",
        body: "Because the loop stays primed, hot water arrives within seconds at every connected outlet instead of after a long cold run.",
      },
    ],
    specs: [
      { model: "RC-15", capacity: "Loop up to 15 m", material: "Bronze/SS wet end", power: "230V, 45–75W", warranty: "1 yr" },
      { model: "RC-30", capacity: "Loop up to 30 m", material: "Bronze/SS wet end", power: "230V, 75–120W", warranty: "1 yr" },
      { model: "RC-DN", capacity: "Loop >30 m, multi-branch", material: "Bronze/SS wet end", power: "230V, 120–180W", warranty: "1 yr" },
    ],
    applications: [
      { label: "2BHK apartment", detail: "Rarely required — short pipe runs; usually skipped." },
      { label: "Independent villa", detail: "RC-30 looped from the heat pump or geyser to the farthest bathroom." },
      { label: "60-flat apartment (centralised hot water)", detail: "RC-DN multi-branch loop serving a centralised hot water riser system." },
    ],
    brandsNote:
      "Circulator pumps from established Indian and European manufacturers, sized to loop length and pipe diameter.",
    installNote:
      "Best planned alongside a centralised heat pump or geyser installation, since it requires a dedicated return line in the plumbing layout.",
  },
  {
    slug: "solar-water-heating",
    name: "Solar Water Heating",
    code: "SWH-SERIES",
    tagline: "Free hot water, courtesy of the sun.",
    oneLiner: "Uses rooftop sun to heat water for free most of the year — backup element for cloudy days.",
    problem:
      "Bengaluru gets strong, consistent sun for most of the year, making solar water heating one of the fastest-payback upgrades available for villas, apartment blocks and guest houses looking to cut water-heating electricity bills.",
    howItWorks: [
      {
        title: "Collector absorbs solar radiation",
        body: "Flat-plate or evacuated-tube collectors on the roof absorb sunlight and transfer the heat to circulating water.",
      },
      {
        title: "Thermosiphon or pumped circulation",
        body: "Heated water rises naturally into the insulated storage tank (thermosiphon) or is pumped up for larger, tank-below-collector layouts.",
      },
      {
        title: "Insulated tank holds temperature",
        body: "The storage tank retains heat overnight and through cloudy spells thanks to its insulated jacket.",
      },
      {
        title: "Electric backup element",
        body: "An immersion element in the tank tops up temperature automatically on low-sun days, so hot water is never solely weather-dependent.",
      },
    ],
    specs: [
      { model: "SWH-100", capacity: "100 LPD", material: "ETC tubes, SS/GI tank", power: "Optional 2kW backup element", warranty: "5 yr tank / 2 yr collector" },
      { model: "SWH-200", capacity: "200 LPD", material: "ETC/FPC, SS/GI tank", power: "Optional 3kW backup element", warranty: "5 yr tank / 2 yr collector" },
      { model: "SWH-500", capacity: "500 LPD", material: "FPC array, SS tank", power: "Optional 6kW backup element", warranty: "5 yr tank / 2 yr collector" },
    ],
    applications: [
      { label: "2BHK apartment", detail: "SWH-100 on a private terrace or balcony, feeding one bathroom." },
      { label: "Independent villa", detail: "SWH-200 on the roof, gravity-fed to multiple bathrooms." },
      { label: "60-flat apartment (terrace array)", detail: "Multiple SWH-500 units banked on the terrace, centrally piped to each block's riser." },
    ],
    brandsNote:
      "We supply Solarizer solar water heaters and other BIS-graded collector lines, sized to terrace area and household count.",
    installNote:
      "Requires unobstructed roof or terrace exposure facing south for best year-round yield; we assess shading and structural load before quoting.",
    image:
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577982006/TJ/TC/HB/123133381/product-jpeg-250x250.jpg",
    gallery: [
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577982484/KJ/FM/BR/123133381/product-jpeg-250x250.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577982000/EO/VN/BN/123133381/product-jpeg-250x250.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/1/577983319/HP/DR/UZ/123133381/product-jpeg-250x250.jpg",
    ],
  },
  {
    slug: "solar-heat-pump-hybrid",
    name: "Solar + Heat Pump Hybrid Systems",
    code: "SHP-SERIES",
    tagline: "Guaranteed hot water, rain or shine.",
    oneLiner: "Combines solar collectors with a heat pump backup so hot water is guaranteed, monsoon or shine.",
    problem:
      "Pure solar systems fall short on consecutive overcast days through Bengaluru's monsoon months; a hybrid system pairs solar collectors with a heat pump backup instead of a resistive element, so the shortfall is still met efficiently rather than by an expensive electric coil.",
    howItWorks: [
      {
        title: "Solar collectors do the primary heating",
        body: "Rooftop collectors handle the bulk of daily heating load whenever sun is available, exactly as a standalone solar system would.",
      },
      {
        title: "Tank sensor monitors temperature",
        body: "A controller continuously checks stored water temperature against your set point.",
      },
      {
        title: "Heat pump engages on shortfall",
        body: "If solar gain hasn't reached the set point by evening or during extended overcast weather, the heat pump switches in automatically to close the gap.",
      },
      {
        title: "Lowest-cost source is always used first",
        body: "The controller always prioritises free solar heat over the heat pump, and the heat pump over an electric element — minimising running cost across the year.",
      },
    ],
    specs: [
      { model: "SHP-200", capacity: "200 L tank + collector array", material: "SS tank, ETC/FPC collectors", power: "1.1 kW heat pump backup", warranty: "5 yr tank / 1 yr compressor" },
      { model: "SHP-300", capacity: "300 L tank + collector array", material: "SS tank, ETC/FPC collectors", power: "1.5 kW heat pump backup", warranty: "5 yr tank / 1 yr compressor" },
      { model: "SHP-500", capacity: "500 L tank + collector array", material: "SS tank, ETC/FPC collectors", power: "2.2 kW heat pump backup", warranty: "5 yr tank / 1 yr compressor" },
    ],
    applications: [
      { label: "2BHK apartment", detail: "Usually oversized — standalone solar or heat pump preferred." },
      { label: "Independent villa", detail: "SHP-300 on the terrace, guaranteed hot water through the monsoon." },
      { label: "60-flat apartment (centralised plant)", detail: "Banked SHP-500 units forming a hybrid central hot water plant with heat-pump top-up on demand." },
    ],
    brandsNote:
      "Built from the same Solarizer collector and Zero B heat pump component lines listed under Solar Water Heating and Heat Pumps, controller-integrated as one system.",
    installNote:
      "Sized jointly against terrace solar exposure and peak simultaneous demand, since the heat pump backup capacity depends on how much shortfall solar typically leaves.",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/581475188/SW/TR/XA/123133381/solarizer-heat-pump-brochure-250x250.png",
  },
  {
    slug: "water-level-controllers",
    name: "Water Level Controllers",
    code: "WLC-SERIES",
    tagline: "Never overflow. Never run dry.",
    oneLiner: "Starts and stops your sump motor automatically — no more overflowing or dry-running tanks.",
    problem:
      "Manually switching sump motors leads to two costly failure modes: overhead tanks overflowing and wasting pumped water, or sumps running dry and burning out motor windings. An automatic level controller removes the guesswork entirely.",
    howItWorks: [
      {
        title: "Sensors read tank and sump levels",
        body: "Water-contact probes or a non-contact sensor track levels in both the sump and the overhead tank.",
      },
      {
        title: "Controller decides when to run",
        body: "Logic in the controller starts the motor when the tank runs low and the sump has enough water to draw from.",
      },
      {
        title: "Auto cut-off on full or dry",
        body: "The motor stops automatically once the tank is full, and is blocked from running if the sump runs dry — protecting the motor.",
      },
      {
        title: "Panel indication",
        body: "A wall-mounted panel shows tank and sump status at a glance, with manual override available when needed.",
      },
    ],
    specs: [
      { model: "WLC-1P", capacity: "Single tank, single sump", material: "ABS panel, SS probes", power: "230V single phase", warranty: "1 yr" },
      { model: "WLC-2T", capacity: "Dual tank, single sump", material: "ABS panel, SS probes", power: "230V single phase", warranty: "1 yr" },
      { model: "WLC-MB", capacity: "Multi-block, non-contact sensing", material: "IP-rated panel, ultrasonic sensor", power: "230V / 415V", warranty: "1 yr" },
    ],
    applications: [
      { label: "2BHK apartment", detail: "WLC-1P between the sump and a single overhead tank." },
      { label: "Independent villa", detail: "WLC-2T covering both a domestic and a garden/utility tank." },
      { label: "60-flat apartment (multiple blocks)", detail: "WLC-MB with non-contact sensing across shared sumps and multiple block tanks." },
    ],
    brandsNote:
      "Panels and sensors from established Indian control-panel manufacturers, wired to your existing motor starter or supplied with one.",
    installNote:
      "Retrofits onto an existing motor connection in most buildings without rewiring the whole panel; probe placement is assessed on site.",
  },
  {
    slug: "sump-motors",
    name: "Sump Motors",
    code: "SM-SERIES",
    tagline: "The push your water supply needs.",
    oneLiner: "Moves water from your underground sump to the overhead tank, sized to your building's height and demand.",
    problem:
      "An undersized sump motor struggles to fill overhead tanks during peak morning and evening demand, while an oversized one wastes power and shortens its own service life through excess wear — correct sizing against total dynamic head is the difference.",
    howItWorks: [
      {
        title: "Motor draws from the sump",
        body: "The pump's suction line draws water from the underground or ground-level sump tank.",
      },
      {
        title: "Impeller lifts water against head",
        body: "The impeller generates enough pressure to lift water against the building's total height plus pipe friction losses.",
      },
      {
        title: "Delivery to overhead tank",
        body: "Water is delivered through the riser to the overhead tank, typically switched by a level controller or float switch.",
      },
      {
        title: "Duty cycle matched to demand",
        body: "Motor horsepower and duty cycle are matched to daily water demand so the motor isn't short-cycling or straining at peak hours.",
      },
    ],
    specs: [
      { model: "SM-1HP", capacity: "1 HP, up to G+2 head", material: "Cast iron body, SS shaft", power: "230V single phase", warranty: "1–2 yr motor" },
      { model: "SM-2HP", capacity: "2 HP, up to G+4 head", material: "Cast iron body, SS shaft", power: "230V / 415V", warranty: "1–2 yr motor" },
      { model: "SM-3HP", capacity: "3 HP, G+5 and above", material: "Cast iron body, SS shaft", power: "415V three phase", warranty: "1–2 yr motor" },
    ],
    applications: [
      { label: "2BHK apartment", detail: "Typically fed by the building's shared sump motor, not individually owned." },
      { label: "Independent villa", detail: "SM-1HP or SM-2HP depending on overhead tank height and tank size." },
      { label: "60-flat apartment (shared sump)", detail: "SM-3HP three-phase set, often duplexed for redundancy at the building's common sump." },
    ],
    brandsNote:
      "Motor sets from established Indian pump manufacturers, selected against your building's total dynamic head and daily consumption.",
    installNote:
      "We calculate total dynamic head (static height plus pipe friction) on site before recommending horsepower — a common cause of premature motor failure is guessing this number.",
  },
  {
    slug: "water-coolers",
    name: "Water Coolers",
    code: "WC-SERIES",
    tagline: "Cold, clean water — always on tap.",
    oneLiner: "Chilled, filtered drinking water on tap — for offices, schools and common areas.",
    problem:
      "Shared drinking points in offices, schools and apartment common areas need water that's both purified and cold on demand, without everyone queuing at a single RO tap. A dedicated cooler with built-in RO/UV purification and chilling solves both problems in one unit.",
    howItWorks: [
      {
        title: "Mains or tank feed enters the unit",
        body: "Raw or pre-filtered water enters the cooler's inlet, typically from an overhead tank or building RO line.",
      },
      {
        title: "Built-in purification stage",
        body: "An internal RO/UV cartridge polishes the water immediately before chilling, so what's dispensed is both purified and cold.",
      },
      {
        title: "Refrigeration coil chills the storage tank",
        body: "A compressor-driven coil brings the internal storage tank down to a set serving temperature and holds it there.",
      },
      {
        title: "Instant dispensing at the tap",
        body: "Hot and cold taps (on dual-tap models) draw straight from the chilled and/or heated storage tanks on demand.",
      },
    ],
    specs: [
      { model: "WC-40", capacity: "40 LPH chilling", material: "SS/ABS body", power: "230V, 180W compressor", warranty: "1 yr" },
      { model: "WC-80", capacity: "80–100 LPH chilling", material: "SS/ABS body", power: "230V, 250W compressor", warranty: "1 yr" },
      { model: "WC-120 Jumbo", capacity: "120 LPH chilling", material: "SS body, floor-standing", power: "230V, 320W compressor", warranty: "1 yr" },
    ],
    applications: [
      { label: "Office / school pantry", detail: "WC-40 or WC-80 at a shared pantry point, RO-fed." },
      { label: "Apartment common area / clubhouse", detail: "WC-80 dual-tap unit for resident use." },
      { label: "60-flat apartment (high footfall)", detail: "WC-120 Jumbo floor-standing unit sized for continuous daytime draw." },
    ],
    brandsNote:
      "We stock Zero B water coolers — ICY Hot Pro, ICY Hot Jumbo and RO Eco Chill ranges — alongside stainless steel coolers, sized to footfall and simultaneous draw.",
    installNote:
      "Sized against expected simultaneous users and peak-hour draw, not just headline LPH — under-sizing is the most common complaint on shared office/school coolers.",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490718828/ZW/QL/ZV/123133381/zerob-icy-hot-pro-250x250.jpeg",
    gallery: [
      "https://5.imimg.com/data5/SELLER/Default/2025/2/491055758/ZG/FK/OL/123133381/zerob-ro-eco-chill-40-120-100-250x250.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2025/2/490710789/CX/VA/EX/123133381/zerob-icy-hot-jumbo-250x250.jpeg",
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498228166/JU/PF/DC/123133381/stainless-steel-water-cooler-250x250.jpg",
    ],
  },
  {
    slug: "water-purification-plants",
    name: "Water Purification Plants",
    code: "WPP-SERIES",
    tagline: "Industrial-scale purity, built to spec.",
    oneLiner: "Industrial-scale RO, DM and mineral water plants for factories, hotels and bottling.",
    problem:
      "Commercial kitchens, hotels, factories and bottling operations need treated water measured in thousands of litres per hour, not tens — at a consistent, documented quality. That calls for a skid-mounted plant with staged pre-treatment, sized membranes and proper instrumentation, not a scaled-up domestic purifier.",
    howItWorks: [
      {
        title: "Staged pre-treatment",
        body: "Raw water passes through sand and activated carbon filters, plus a softener where hardness demands it, to protect the membranes downstream.",
      },
      {
        title: "High-pressure RO or DM stage",
        body: "A multi-stage pump drives water through banked RO membranes — or, for DM plants, through cation and anion resin beds — stripping dissolved solids to the target specification.",
      },
      {
        title: "Post-treatment and storage",
        body: "Treated water is polished with UV sterilisation and mineral dosing as required, then held in a stainless steel storage tank.",
      },
      {
        title: "Instrumented and logged",
        body: "Flow meters, pressure gauges and TDS monitoring let you verify output quality continuously rather than trusting the plant blindly.",
      },
    ],
    specs: [
      { model: "WPP-500", capacity: "500 LPH", material: "FRP / SS304 skid", power: "415V three phase", warranty: "1 yr plant" },
      { model: "WPP-1000", capacity: "1,000 LPH", material: "FRP / SS304 skid", power: "415V three phase", warranty: "1 yr plant" },
      { model: "WPP-5000", capacity: "5,000 LPH", material: "SS304 skid", power: "415V three phase", warranty: "1 yr plant" },
    ],
    applications: [
      { label: "Hotel / restaurant", detail: "500–1,000 LPH commercial RO feeding kitchen, laundry and guest supply." },
      { label: "Factory / process water", detail: "DM plant sized to process specification where zero-hardness feed water is required." },
      { label: "Bottling / mineral water unit", detail: "3,000 LPH automatic mineral water plant with bottle filling line." },
    ],
    brandsNote:
      "Plants built around Ion Exchange and Zero B component lines with TFC membranes, assembled on FRP or SS304 skids to your capacity and footprint.",
    installNote:
      "Requires a raw water analysis, a three-phase supply and drainage for reject water. We size membrane count and pre-treatment against your actual feed water, not a nameplate figure.",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/2/488246484/NP/EK/RE/123133381/water-purifier-500x500.jpg",
    gallery: [
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498228037/JT/XK/TI/123133381/stainless-steel-ro-plant-500x500.jpeg",
      "https://5.imimg.com/data5/SELLER/Default/2025/3/498227477/YW/GX/FG/123133381/automatic-mineral-water-plant-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2026/2/582055359/DY/HE/YG/123133381/dm-water-plant-500x500.jpg",
    ],
  },
  {
    slug: "safety-nets",
    name: "Safety Nets & Netting",
    code: "SN-SERIES",
    tagline: "Protection that blends into the background.",
    oneLiner: "Bird, pigeon, balcony, cricket and coconut tree nets — supplied and installed.",
    problem:
      "Pigeons fouling balconies and AC ledges, open shafts and terraces that need fall protection, and coconut palms dropping fruit over parking and walkways are all everyday Bengaluru building problems. Correctly specified HDPE or nylon netting, properly anchored, solves each of them.",
    howItWorks: [
      {
        title: "Site measurement",
        body: "We measure the opening, balcony, shaft or tree canopy and check the anchor points available on the structure.",
      },
      {
        title: "Mesh and material selection",
        body: "Mesh size is picked for the target — 25 mm for small birds, 50 mm for pigeons, heavier knotted nylon for fall and coconut protection.",
      },
      {
        title: "Anchoring and tensioning",
        body: "Stainless hooks and border rope are fixed into sound structure, then the net is tensioned so it neither sags nor loads a single point.",
      },
      {
        title: "Finish and inspection",
        body: "Edges are sealed off so there's no gap for birds to work through, and the installation is walked with you before sign-off.",
      },
    ],
    specs: [
      { model: "SN-BIRD", capacity: "25 mm mesh", material: "HDPE, UV stabilised", power: "N/A", warranty: "Material warranty per roll" },
      { model: "SN-PIGEON", capacity: "50 mm mesh", material: "HDPE, UV stabilised", power: "N/A", warranty: "Material warranty per roll" },
      { model: "SN-FALL", capacity: "50 mm, 5 kN", material: "HDPE triple layer", power: "N/A", warranty: "Material warranty per roll" },
    ],
    applications: [
      { label: "Apartment balcony", detail: "Pigeon net across the balcony opening, hook-fixed to the frame with no drilling into glass." },
      { label: "Villa / garden", detail: "Coconut tree safety net or pet safety net over open terrace edges." },
      { label: "Apartment shaft / site", detail: "Triple-layer industrial fall protection netting across open shafts and construction edges." },
    ],
    brandsNote:
      "Garware and equivalent HDPE and nylon netting, UV stabilised, cut and installed to your measured opening.",
    installNote:
      "Priced per square foot for netting (100 sq ft minimum on most types) and per piece for coconut tree and rat nets. Installation is quoted after a site measurement.",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583968186/ZE/OB/NK/123133381/garware-anti-bird-net-500x500.jpeg",
    gallery: [
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583968185/AO/TK/OE/123133381/8-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2026/2/583968221/FK/UR/PH/123133381/net-cricket-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/3/590609453/US/FO/JE/123133381/product-jpeg-500x500.jpg",
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
