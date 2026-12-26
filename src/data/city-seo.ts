import type { CityPage, FaqItem } from "@/types";

export type CitySeoContent = {
  heading: string;
  intro: string[];
  highlightsTitle: string;
  highlights: { title: string; text: string }[];
  localAreas?: { label: string; href?: string }[];
  faqs: FaqItem[];
  showPriceTable?: boolean;
  showOfficeNap?: boolean;
  priceSlugs?: string[];
};

const ISLAMABAD_SLUGS = [
  "suzuki-alto",
  "toyota-corolla-gli-manual",
  "toyota-corolla",
  "toyota-corolla-grande",
  "honda-civic-2022",
  "honda-civic-2025",
  "honda-br-v",
  "hyundai-tucson",
  "toyota-fortuner",
  "toyota-prado",
  "toyota-land-cruiser-v8",
  "grand-cabin",
  "audi-a6",
  "mercedes-maybach",
];

const RAWALPINDI_SLUGS = [
  "suzuki-alto",
  "suzuki-wagon-r",
  "toyota-corolla-gli-manual",
  "toyota-corolla",
  "changan-karvaan",
  "honda-br-v",
  "toyota-fortuner",
  "toyota-prado",
  "grand-cabin",
  "coaster-4c",
  "audi-a6",
];

export const citySeoMap: Record<string, CitySeoContent> = {
  islamabad: {
    heading: "Car Rental with Driver Across Islamabad Sectors",
    intro: [
      "Getting around Islamabad is easiest when a trained chauffeur handles the sectors, signals, and parking. Whether you are heading from F-6 or Blue Area to a meeting, receiving family at Islamabad International Airport, or loading bags for Murree, Al Fareed Rental Car delivers clean vehicles straight to your doorstep.",
      "Dispatched from our nearby Rawalpindi head office in British Homes, we cover central F-sectors, G-sectors, DHA, Gulberg Greens, PWD, B-17, and Bahria Town — with transparent daily PKR catalog rates starting at PKR 4,000/day.",
    ],
    highlightsTitle: "Popular Islamabad Routes & Services",
    highlights: [
      {
        title: "Airport Runs via Srinagar Highway",
        text: "Punctual 24/7 pickups and drop-offs to Islamabad International Airport (ISB) with flight tracking.",
      },
      {
        title: "Corporate, Embassy & NGO Visits",
        text: "Clean sedans, SUVs, and bilingual drivers on request for Blue Area and diplomatic schedules.",
      },
      {
        title: "Hill Trips & Northern Departures",
        text: "Direct departures from Islamabad to Murree, Naran, Hunza, Skardu, and Swat in diesel SUVs.",
      },
    ],
    localAreas: [
      { label: "F-6 Islamabad", href: "/rent-a-car/f-6-islamabad" },
      { label: "F-7 Islamabad", href: "/rent-a-car/f-7-islamabad" },
      { label: "F-8 Islamabad", href: "/rent-a-car/f-8-islamabad" },
      { label: "Blue Area", href: "/rent-a-car/blue-area" },
      { label: "G-11 Islamabad", href: "/rent-a-car/g-11-islamabad" },
      { label: "G-13 Islamabad", href: "/rent-a-car/g-13-islamabad" },
      { label: "DHA Islamabad", href: "/rent-a-car/dha-islamabad" },
      { label: "Bahria Town", href: "/rent-a-car/bahria-town" },
      { label: "Gulberg Greens", href: "/rent-a-car/gulberg-greens" },
      { label: "PWD Islamabad", href: "/rent-a-car/pwd-islamabad" },
      { label: "B-17 Islamabad", href: "/rent-a-car/b-17-islamabad" },
      { label: "Rawalpindi", href: "/rent-a-car/rawalpindi" },
    ],
    showPriceTable: true,
    showOfficeNap: true,
    priceSlugs: ISLAMABAD_SLUGS,
    faqs: [
      {
        question: "How much does car rental cost in Islamabad per day?",
        answer:
          "Verified daily catalog rates start at PKR 4,000 for a Suzuki Alto Manual, PKR 5,000–7,000 for Toyota Corolla variants, PKR 10,000–15,000 for Honda Civic and crossover SUVs, PKR 14,000–15,000 for Fortuner and Prado, and PKR 35,000+ for Land Cruiser and luxury models. Fuel and tolls are confirmed separately before booking.",
      },
      {
        question: "What is the cheapest car I can rent in Islamabad?",
        answer:
          "The Suzuki Alto Manual is our most affordable option at PKR 4,000/day with a professional driver, followed by Alto Automatic, Swift Manual, Yaris Manual, and Corolla GLi Manual at PKR 5,000/day.",
      },
      {
        question: "Is a driver included with every Islamabad car rental?",
        answer:
          "Yes. Every Al Fareed rental includes a background-checked, professional chauffeur. Passenger records only require a valid CNIC or passport — no driving license needed when riding with our driver.",
      },
      {
        question: "Can I book in Islamabad and travel to Rawalpindi or Murree?",
        answer:
          "Yes. Cross-city Islamabad–Rawalpindi travel is standard, and outstation trips to Murree, Taxila, Abbottabad, or northern valleys can start directly from your Islamabad pickup address.",
      },
    ],
  },
  rawalpindi: {
    heading: "Local Rawalpindi Office & Fast Twin-City Dispatch",
    intro: [
      "Unlike remote booking portals, Al Fareed Rental Car is physically based in Rawalpindi at Khan Plaza, British Homes (46000). That means faster dispatch across Saddar, Cantt, Chaklala, Satellite Town, Askari areas, and Bahria Town — with drivers who know older avenues, peak-hour shortcuts, and direct links into Islamabad and the M-1/M-2 Motorways.",
      "Whether you need an Alto or Corolla for family errands and hospital visits, a 7-seater Karvaan or BR-V for gatherings, or luxury sedans and Coasters for Rawalpindi wedding convoys, you get clear upfront PKR pricing and 24/7 phone/WhatsApp support.",
    ],
    highlightsTitle: "Common Rawalpindi Bookings",
    highlights: [
      {
        title: "Family Weddings & Convoys",
        text: "Baraat lead cars, matching SUVs, and 13–28 seat Hiace/Coaster guest shuttles across Rawalpindi marquees.",
      },
      {
        title: "Direct ISB Airport & Islamabad Links",
        text: "Reliable door-to-terminal rides from Saddar, Cantt, Chaklala, and British Homes — day or night.",
      },
      {
        title: "Errands & Intercity Travel",
        text: "Senior-friendly city sedans plus motorway-ready vehicles via M-1, M-2, and GT Road.",
      },
    ],
    localAreas: [
      { label: "Saddar Rawalpindi", href: "/rent-a-car/saddar-rawalpindi" },
      { label: "Bahria Town", href: "/rent-a-car/bahria-town" },
      { label: "Taxila", href: "/rent-a-car/taxila" },
      { label: "Islamabad Airport", href: "/rent-a-car/islamabad-airport" },
      { label: "Islamabad", href: "/rent-a-car/islamabad" },
      { label: "PWD Islamabad", href: "/rent-a-car/pwd-islamabad" },
    ],
    showPriceTable: true,
    showOfficeNap: true,
    priceSlugs: RAWALPINDI_SLUGS,
    faqs: [
      {
        question: "Where is Al Fareed Rental Car located in Rawalpindi?",
        answer:
          "Our head office is at Flat No SN 428, Street No 15 E, Khan Plaza, British Homes, Rawalpindi, 46000. Call or WhatsApp 0333-5786541 to confirm vehicle readiness or schedule a visit.",
      },
      {
        question: "Do you cover Saddar, Cantt, Chaklala, and Satellite Town?",
        answer:
          "Yes. Our chauffeurs regularly pick up and drop off across Saddar, Cantt, Chaklala, Askari, Satellite Town, Westridge, Peshawar Road, and Bahria Town.",
      },
      {
        question: "How much is a Toyota Corolla, Prado, or Hiace in Rawalpindi?",
        answer:
          "Catalog daily rates with driver are PKR 5,000–7,000 for Toyota Corolla models, PKR 15,000 for a Toyota Prado, and PKR 16,000 for a 13–14 seat Toyota Hiace. Confirm fuel and outstation terms before finalizing.",
      },
      {
        question: "Can I book a car from Rawalpindi directly to Islamabad Airport?",
        answer:
          "Yes. We run 24/7 airport drop-offs and return pickups with real-time flight tracking from every Rawalpindi neighborhood.",
      },
    ],
  },
  "islamabad-airport": {
    heading: "Terminal Pickup Guide — Islamabad International Airport (ISB)",
    intro: [
      "Arriving at Islamabad International Airport (ISB) after a long flight is smoother when a vetted chauffeur is already tracking your landing. Share your flight number and suitcase count in advance, and we coordinate meet-and-greet right at the arrivals area with direct door-to-door service across Islamabad (F-6, F-7, F-8, Blue Area, G-11, G-13, DHA, Gulberg Greens), Rawalpindi (Saddar, Cantt, Chaklala, Bahria Town), Murree, Abbottabad, and northern areas.",
      "Need scheduled return drop-offs or corporate guest pickups across the twin cities? Explore our Airport Pick & Drop service page for full details.",
    ],
    highlightsTitle: "ISB Drive Times & Luggage Sizing",
    highlights: [
      {
        title: "Approx. Drive Times from ISB",
        text: "Central Islamabad: ~30–45 min · Rawalpindi: ~35–55 min · Taxila: ~45–60 min · Murree: ~2–3 hrs (traffic & weather dependent).",
      },
      {
        title: "1–3 Passengers + 2–3 Bags",
        text: "Toyota Corolla, Toyota Yaris, or Honda City offer clean trunk space and smooth comfort.",
      },
      {
        title: "4–14 Passengers & Heavy Luggage",
        text: "Choose Honda BR-V, Toyota Fortuner, Prado, or a 13–14 seat Hiace Grand Cabin for overseas family arrivals.",
      },
    ],
    localAreas: [
      { label: "Airport Pick & Drop Service", href: "/services/airport-pick-drop" },
      { label: "Islamabad", href: "/rent-a-car/islamabad" },
      { label: "Rawalpindi", href: "/rent-a-car/rawalpindi" },
      { label: "F-7 Islamabad", href: "/rent-a-car/f-7-islamabad" },
      { label: "Blue Area", href: "/rent-a-car/blue-area" },
      { label: "DHA Islamabad", href: "/rent-a-car/dha-islamabad" },
      { label: "Bahria Town", href: "/rent-a-car/bahria-town" },
      { label: "Saddar Rawalpindi", href: "/rent-a-car/saddar-rawalpindi" },
      { label: "Murree", href: "/rent-a-car/murree" },
      { label: "Route & Trip Planner", href: "/city-services#trip-planner" },
    ],
    showPriceTable: true,
    priceSlugs: ["toyota-corolla", "honda-civic-2025", "honda-br-v", "toyota-fortuner", "toyota-prado", "grand-cabin", "mercedes-s400"],
    faqs: [
      {
        question: "How will I meet my driver at Islamabad Airport (ISB)?",
        answer:
          "Your chauffeur waits at the arrivals exit with a name board. Before landing, we share the driver's phone number and vehicle plate via WhatsApp so you connect smoothly using airport Wi-Fi or your mobile SIM.",
      },
      {
        question: "Is flight delay tracking included for ISB arrivals?",
        answer:
          "Yes. When you share your flight number, our dispatch team monitors arrival updates and adjusts your pickup time automatically for delays or early landings.",
      },
      {
        question: "Can I book both arrival pickup and return airport drop-off?",
        answer:
          "Yes. You can lock in your outbound departure ride at the same time as your landing transfer for a fixed quoted schedule.",
      },
    ],
  },
  "f-7-islamabad": {
    heading: "Doorstep Car Rental in F-7 Islamabad (Jinnah Super & F-7/1–F-7/4)",
    intro: [
      "F-7 is one of Islamabad's busiest residential, shopping, and dining hubs — anchored by Jinnah Super Market (F-7 Markaz), Bhittai Road, and the sub-sectors F-7/1 through F-7/4 right beneath the Margalla Hills. Finding parking near Jinnah Super or weaving through evening traffic gets effortless when a dedicated Al Fareed chauffeur drops you at the door and waits nearby.",
      "Dispatched from our Rawalpindi head office, our fleet serves F-7 residents, overseas guests, boutiques, and corporate visitors with clean sedans, crossovers, luxury cars, and SUVs starting at PKR 4,000/day.",
    ],
    highlightsTitle: "Popular F-7 Islamabad Trips",
    highlights: [
      {
        title: "Jinnah Super & Margalla Evenings",
        text: "Stress-free pickups and wait-time service for F-7 Markaz restaurants, Gol Market, and quick drives to Daman-e-Koh or Trail 3.",
      },
      {
        title: "ISB Airport Transfers from F-7",
        text: "Direct runs via Jinnah Avenue and Srinagar Highway to Islamabad International Airport (~35–45 min, flight tracking included).",
      },
      {
        title: "Executive & Diplomatic Visits",
        text: "Clean Honda Civic, Grande, Prado, Audi, and Mercedes options for guesthouses and offices across F-7/2 and F-7/3.",
      },
    ],
    localAreas: [
      { label: "F-6 Islamabad", href: "/rent-a-car/f-6-islamabad" },
      { label: "F-8 Islamabad", href: "/rent-a-car/f-8-islamabad" },
      { label: "Blue Area", href: "/rent-a-car/blue-area" },
      { label: "Islamabad", href: "/rent-a-car/islamabad" },
      { label: "Islamabad Airport", href: "/rent-a-car/islamabad-airport" },
      { label: "Rawalpindi", href: "/rent-a-car/rawalpindi" },
    ],
    showPriceTable: true,
    showOfficeNap: true,
    priceSlugs: ["suzuki-alto", "toyota-corolla", "toyota-corolla-grande", "honda-civic-2025", "kia-sportage", "toyota-fortuner", "toyota-prado", "audi-a6"],
    faqs: [
      {
        question: "How quickly can you dispatch a car to F-7 Islamabad?",
        answer:
          "Same-day pickups across F-7/1, F-7/2, F-7/3, F-7/4, and Jinnah Super Market are available subject to fleet readiness. Booking a few hours ahead or the evening before guarantees your preferred model.",
      },
      {
        question: "How long does it take from F-7 Islamabad to Islamabad Airport (ISB)?",
        answer:
          "Typically 35–45 minutes via Srinagar Highway and the Airport Link Road. Allow extra buffer during weekday morning and evening rush hours.",
      },
      {
        question: "Which cars are most popular in F-7 Islamabad?",
        answer:
          "Toyota Corolla, Honda Civic, and Hyundai Tucson are top daily choices, while Prado, Fortuner, and Audi/Mercedes sedans are favored for executive hosting and weddings.",
      },
    ],
  },
  "f-6-islamabad": {
    heading: "Chauffeur Car Rental in F-6 Islamabad (Super Market & Kohsar)",
    intro: [
      "Located right between the Margalla Hills and Blue Area, F-6 Islamabad spans Super Market (F-6 Markaz), Kohsar Market, and peaceful avenues across F-6/1 to F-6/4. It is a preferred base for diplomats, NGO teams, guesthouse visitors, and families heading into the Diplomatic Enclave or up toward Pir Sohawa.",
      "Al Fareed Rental Car delivers punctual, background-checked chauffeurs directly to your residence, guesthouse, or office in F-6 — with transparent daily PKR pricing and 24/7 WhatsApp coordination.",
    ],
    highlightsTitle: "Why F-6 Clients Book Al Fareed",
    highlights: [
      {
        title: "Embassy & Diplomatic Corridors",
        text: "Smartly dressed drivers and spotless sedans or SUVs familiar with Diplomatic Enclave gates, Constitution Avenue, and Serena Hotel routes.",
      },
      {
        title: "Hilltop & Weekend Outings",
        text: "Easy departures from F-6 via Margalla Road to Trail 3, Daman-e-Koh, Monal/Pir Sohawa ridge, or outstation trips to Murree.",
      },
      {
        title: "Direct ISB Airport Runs",
        text: "24/7 arrival and departure transfers connecting F-6/1–F-6/4 directly to Islamabad International Airport.",
      },
    ],
    localAreas: [
      { label: "F-7 Islamabad", href: "/rent-a-car/f-7-islamabad" },
      { label: "Blue Area", href: "/rent-a-car/blue-area" },
      { label: "F-8 Islamabad", href: "/rent-a-car/f-8-islamabad" },
      { label: "Islamabad", href: "/rent-a-car/islamabad" },
      { label: "Islamabad Airport", href: "/rent-a-car/islamabad-airport" },
    ],
    showPriceTable: true,
    showOfficeNap: true,
    priceSlugs: ["toyota-corolla", "toyota-corolla-grande", "honda-civic-2025", "hyundai-tucson", "toyota-fortuner", "toyota-prado", "toyota-land-cruiser-v8", "mercedes-s400"],
    faqs: [
      {
        question: "Do you serve Super Market, Kohsar Market, and F-6 guesthouses?",
        answer:
          "Yes. We pick up and drop off at any residential street, hotel, or guesthouse in F-6/1, F-6/2, F-6/3, F-6/4, Super Market, and Kohsar Market.",
      },
      {
        question: "Can international visitors in F-6 book without a local driving license?",
        answer:
          "Yes. Because every rental includes a professional chauffeur, international guests only need a valid passport for passenger records.",
      },
    ],
  },
  "f-8-islamabad": {
    heading: "Reliable Car Rental in F-8 Islamabad (Markaz & District Courts)",
    intro: [
      "F-8 sits in the heart of Islamabad along Srinagar Highway and Faisal Avenue, home to F-8 Markaz (Ayub Market), the Islamabad District Courts, law chambers, hospitals, and quiet residential pockets across F-8/1 to F-8/4. Whether you have back-to-back court hearings, clinic visits, or family commutes between Islamabad and Rawalpindi, our chauffeur-driven cars eliminate parking stress.",
      "Every vehicle arrives cleaned, air-conditioned, and driven by a verified driver who knows F-8's peak-hour turnoffs and direct highway links.",
    ],
    highlightsTitle: "Common F-8 Islamabad Bookings",
    highlights: [
      {
        title: "Full-Day Legal & Business Schedules",
        text: "Reserve a sedan for multi-stop hearings around F-8 Markaz, Blue Area offices, and High Court runs without hunting for parking.",
      },
      {
        title: "Twin-City Commutes",
        text: "Fast access via Faisal Avenue and Zero Point into Rawalpindi, Saddar, DHA, and Bahria Town.",
      },
      {
        title: "Airport & Outstation Pickups",
        text: "Smooth 30–40 min runs straight from F-8 to Islamabad International Airport via Srinagar Highway.",
      },
    ],
    localAreas: [
      { label: "F-7 Islamabad", href: "/rent-a-car/f-7-islamabad" },
      { label: "Blue Area", href: "/rent-a-car/blue-area" },
      { label: "G-11 Islamabad", href: "/rent-a-car/g-11-islamabad" },
      { label: "Islamabad", href: "/rent-a-car/islamabad" },
      { label: "Rawalpindi", href: "/rent-a-car/rawalpindi" },
      { label: "Islamabad Airport", href: "/rent-a-car/islamabad-airport" },
    ],
    showPriceTable: true,
    showOfficeNap: true,
    priceSlugs: ["suzuki-alto", "toyota-yaris", "toyota-corolla", "honda-civic-2025", "honda-br-v", "toyota-fortuner", "grand-cabin"],
    faqs: [
      {
        question: "Do you offer daily standby cars for F-8 Markaz and District Courts?",
        answer:
          "Yes. Book a daily chauffeur-driven sedan from PKR 5,000/day so your driver waits while you complete court appearances, meetings, or errands.",
      },
      {
        question: "Can I book a monthly car with driver in F-8 Islamabad?",
        answer:
          "Yes. Monthly packages are available for law firms, offices, and families in F-8 with predictable billing and replacement vehicle support.",
      },
    ],
  },
  "blue-area": {
    heading: "Corporate & Executive Car Rental in Blue Area Islamabad",
    intro: [
      "Stretching along Jinnah Avenue between F-6/F-7 and G-6/G-7, Blue Area is Islamabad's commercial spine — lined with bank headquarters, telecom offices, corporate towers, hotels, and embassies nearby. Parking along Jinnah Avenue and service roads is tight during business hours, which makes chauffeur-driven rentals the smartest choice for executives and visiting delegations.",
      "Al Fareed Rental Car supports Blue Area companies with on-time daily cars, monthly corporate invoicing, airport meet-and-greets, and luxury executive sedans.",
    ],
    highlightsTitle: "Blue Area Business Mobility",
    highlights: [
      {
        title: "Executive & Delegation Travel",
        text: "Mercedes, Audi, Land Cruiser, Prado, and Honda Civic fleets for visiting directors, NGO leads, and board meetings.",
      },
      {
        title: "Monthly Corporate Accounts",
        text: "Dedicated drivers, trip logs, priority replacement vehicles, and consolidated monthly invoicing for Blue Area offices.",
      },
      {
        title: "Fast ISB Airport Shuttle",
        text: "Punctual pickups straight to Jinnah Avenue towers or nearby Islamabad hotels (~30–45 min via Srinagar Highway).",
      },
    ],
    localAreas: [
      { label: "F-6 Islamabad", href: "/rent-a-car/f-6-islamabad" },
      { label: "F-7 Islamabad", href: "/rent-a-car/f-7-islamabad" },
      { label: "F-8 Islamabad", href: "/rent-a-car/f-8-islamabad" },
      { label: "Corporate Car Rental", href: "/services/corporate-car-rental" },
      { label: "Islamabad Airport", href: "/rent-a-car/islamabad-airport" },
      { label: "Islamabad", href: "/rent-a-car/islamabad" },
    ],
    showPriceTable: true,
    showOfficeNap: true,
    priceSlugs: ["toyota-corolla", "toyota-corolla-grande", "honda-civic-2025", "toyota-fortuner", "toyota-prado", "toyota-land-cruiser-v8", "audi-a6", "mercedes-s400"],
    faqs: [
      {
        question: "Do you provide monthly corporate car rentals for Blue Area offices?",
        answer:
          "Yes. We provide tailored monthly contracts with verified chauffeurs, backup vehicles, and consolidated monthly invoicing for banks, IT firms, NGOs, and consultancies.",
      },
      {
        question: "Can you handle multi-car airport pickups for conferences in Blue Area?",
        answer:
          "Yes. We can coordinate sedans, SUVs, and 13–28 seat Hiace/Coaster vans simultaneously for conferences and corporate delegations.",
      },
    ],
  },
  "g-11-islamabad": {
    heading: "Car Rental with Driver in G-11 Islamabad",
    intro: [
      "G-11 is a well-connected residential and commercial sector in western Islamabad — centered on G-11 Markaz, Ibn-e-Sina Road, and direct access onto Srinagar Highway. Residents, students, families, and businesses in G-11/1 through G-11/4 rely on Al Fareed Rental Car for clean everyday rides, quick airport runs, and weekend SUVs for Murree or northern routes.",
      "Skip waiting for inconsistent ride-hailing during peak hours: book a dedicated car and driver at transparent daily PKR rates.",
    ],
    highlightsTitle: "Popular G-11 Islamabad Uses",
    highlights: [
      {
        title: "Fast Western-Sector ISB Airport Link",
        text: "G-11 sits right along the Srinagar Highway corridor, cutting airport travel to roughly 25–35 minutes in normal traffic.",
      },
      {
        title: "Family Errands & Twin-City Runs",
        text: "Affordable Suzuki Alto, Yaris, and Toyota Corolla options for hospital visits, shopping in F-10/F-7, or Rawalpindi trips.",
      },
      {
        title: "Weddings & Outstation Travel",
        text: "Book 7-seater BR-Vs, Fortuner/Prado SUVs, or Hiace Grand Cabins straight from your G-11 doorstep.",
      },
    ],
    localAreas: [
      { label: "G-13 Islamabad", href: "/rent-a-car/g-13-islamabad" },
      { label: "F-8 Islamabad", href: "/rent-a-car/f-8-islamabad" },
      { label: "F-7 Islamabad", href: "/rent-a-car/f-7-islamabad" },
      { label: "Islamabad Airport", href: "/rent-a-car/islamabad-airport" },
      { label: "Islamabad", href: "/rent-a-car/islamabad" },
    ],
    showPriceTable: true,
    priceSlugs: ["suzuki-alto", "toyota-yaris", "toyota-corolla", "honda-civic-2022", "honda-br-v", "toyota-fortuner", "grand-cabin"],
    faqs: [
      {
        question: "How far is G-11 Islamabad from Islamabad International Airport?",
        answer:
          "Because G-11 connects directly to Srinagar Highway, the drive to ISB Airport is typically 25–35 minutes outside heavy rush hours.",
      },
      {
        question: "What is the cheapest daily rental available in G-11?",
        answer:
          "The Suzuki Alto Manual starts at PKR 4,000/day with a professional driver; Toyota Yaris Manual and Corolla GLi Manual start at PKR 5,000/day.",
      },
    ],
  },
  "g-13-islamabad": {
    heading: "Car Rental with Driver in G-13 Islamabad",
    intro: [
      "Positioned right between Srinagar Highway and the M-1/M-2 Motorway interchange approach, G-13 is one of Islamabad's most convenient sectors for both airport travel and intercity highway departures. Al Fareed Rental Car delivers chauffeur-driven sedans, economy hatchbacks, SUVs, and vans straight to homes and offices across G-13/1 through G-13/4 and G-13 Markaz.",
      "Whether you are leaving early for an ISB flight, commuting to Blue Area or Rawalpindi, or heading toward Taxila, Abbottabad, or Lahore via the motorway, we have the right car ready.",
    ],
    highlightsTitle: "Why G-13 Travelers Choose Us",
    highlights: [
      {
        title: "Quickest Access to ISB Airport",
        text: "Typical door-to-terminal drives from G-13 take just 20–30 minutes via Srinagar Highway and Airport Link Road.",
      },
      {
        title: "Motorway-Ready Departures",
        text: "Immediate access toward M-1 (Peshawar/Swat), M-2 (Lahore), and Hazara Motorway (M-15) for business or family trips.",
      },
      {
        title: "Daily & Monthly Family Plans",
        text: "Dependable hatchbacks and sedans with regular drivers for school/office routines or visiting overseas relatives.",
      },
    ],
    localAreas: [
      { label: "G-11 Islamabad", href: "/rent-a-car/g-11-islamabad" },
      { label: "B-17 Islamabad", href: "/rent-a-car/b-17-islamabad" },
      { label: "Islamabad Airport", href: "/rent-a-car/islamabad-airport" },
      { label: "Taxila", href: "/rent-a-car/taxila" },
      { label: "Islamabad", href: "/rent-a-car/islamabad" },
    ],
    showPriceTable: true,
    priceSlugs: ["suzuki-alto", "suzuki-swift-auto", "toyota-corolla", "honda-city", "honda-br-v", "toyota-fortuner", "grand-cabin"],
    faqs: [
      {
        question: "Can I book an early-morning airport drop from G-13 Islamabad?",
        answer:
          "Yes. Our dispatch operates 24/7, including pre-dawn pickups from G-13/1, G-13/2, G-13/3, and G-13/4 for international flights.",
      },
      {
        question: "Do your vehicles support M-Tag for motorway trips from G-13?",
        answer:
          "Yes. Please mention motorway travel (M-1, M-2, or M-15) when booking so dispatch confirms M-Tag status and toll billing upfront.",
      },
    ],
  },
  "b-17-islamabad": {
    heading: "Car Rental in B-17 Islamabad (Multi Gardens)",
    intro: [
      "B-17 Multi Gardens sits at Islamabad's western gateway near GT Road (N-5), the M-1 Motorway interchange, and Taxila. Because public transport and on-demand cabs are less reliable out in B-17 Blocks A through G, having a pre-booked Al Fareed chauffeur saves time for city commutes, airport runs, and family trips.",
      "We dispatch clean economy cars, sedans, SUVs, and Hiace vans straight to B-17 residences with transparent PKR pricing confirmed before pickup.",
    ],
    highlightsTitle: "Key B-17 Multi Gardens Routes",
    highlights: [
      {
        title: "Central Islamabad & Rawalpindi Trips",
        text: "Direct rides into G-13, G-11, F-7, Blue Area, and Saddar Rawalpindi for offices, shopping, and medical visits.",
      },
      {
        title: "ISB Airport & M-1 Access",
        text: "Fast connections to Islamabad International Airport (~25–35 min) and M-1 Motorway toward Peshawar, Haripur, or Swat.",
      },
      {
        title: "Family Weddings & Northern Tours",
        text: "Reserve matching sedans, Fortuners, Prados, or 14-seat Grand Cabins for events and northern departures from B-17.",
      },
    ],
    localAreas: [
      { label: "G-13 Islamabad", href: "/rent-a-car/g-13-islamabad" },
      { label: "Taxila", href: "/rent-a-car/taxila" },
      { label: "Islamabad Airport", href: "/rent-a-car/islamabad-airport" },
      { label: "Islamabad", href: "/rent-a-car/islamabad" },
      { label: "Rawalpindi", href: "/rent-a-car/rawalpindi" },
    ],
    showPriceTable: true,
    priceSlugs: ["suzuki-alto", "toyota-yaris", "toyota-corolla", "changan-karvaan", "honda-br-v", "toyota-fortuner", "grand-cabin"],
    faqs: [
      {
        question: "Do you deliver chauffeur-driven cars to all blocks of B-17 Multi Gardens?",
        answer:
          "Yes. We serve Blocks A, B, C, D, E, F, and G in B-17 Multi Gardens as well as nearby GT Road and Taxila neighborhoods.",
      },
      {
        question: "Can I hire a car from B-17 for a full-day return trip to Islamabad or Rawalpindi?",
        answer:
          "Yes. Full-day city packages let you complete errands across F-7, Blue Area, and Rawalpindi and return comfortably to B-17 with the same driver.",
      },
    ],
  },
  "pwd-islamabad": {
    heading: "Car Rental with Driver in PWD Islamabad & Soan Garden",
    intro: [
      "Located right along the Islamabad Expressway corridor between Korang Town, Soan Garden, Media Town, and Bahria Town, PWD Housing Society is a bustling hub for families, professionals, and shoppers. Al Fareed Rental Car offers fast dispatch across PWD blocks, Islamabad Expressway, and surrounding housing societies with clean cars and professional drivers.",
      "From daily office rides toward Blue Area or Saddar Rawalpindi to wedding convoys and airport pickups, you get verified PKR catalog rates with zero hidden surprises.",
    ],
    highlightsTitle: "Popular PWD Islamabad Bookings",
    highlights: [
      {
        title: "Expressway Commutes to Islamabad",
        text: "Daily or monthly chauffeur-driven cars into Zero Point, Blue Area, F-6, F-7, and F-8 offices.",
      },
      {
        title: "Nearby Rawalpindi & Bahria Access",
        text: "Quick cross-links to our British Homes office, Gulberg Greens, DHA Phase 2, Bahria Town, and Saddar Rawalpindi.",
      },
      {
        title: "Family Events & Airport Rides",
        text: "24/7 pickups to Islamabad International Airport (~40–55 min) plus spacious BR-Vs, SUVs, and Hiace vans for weddings.",
      },
    ],
    localAreas: [
      { label: "Gulberg Greens", href: "/rent-a-car/gulberg-greens" },
      { label: "DHA Islamabad", href: "/rent-a-car/dha-islamabad" },
      { label: "Bahria Town", href: "/rent-a-car/bahria-town" },
      { label: "Rawalpindi", href: "/rent-a-car/rawalpindi" },
      { label: "Islamabad", href: "/rent-a-car/islamabad" },
      { label: "Islamabad Airport", href: "/rent-a-car/islamabad-airport" },
    ],
    showPriceTable: true,
    showOfficeNap: true,
    priceSlugs: ["suzuki-alto", "suzuki-wagon-r", "toyota-corolla", "honda-civic-2022", "changan-karvaan", "honda-br-v", "toyota-fortuner", "grand-cabin"],
    faqs: [
      {
        question: "Do you cover PWD Housing Society, Soan Garden, and Korang Town?",
        answer:
          "Yes. Our nearby Rawalpindi dispatch covers PWD, Soan Garden, Korang Town, Media Town, CBR Town, and Pakistan Town daily.",
      },
      {
        question: "Can I book a wedding car or Hiace van for a marquee near PWD?",
        answer:
          "Yes. We provide decorated luxury sedans, SUVs, and 13–28 seat Hiace/Coaster vans for Islamabad Expressway and GT Road wedding marquees.",
      },
    ],
  },
  "dha-islamabad": {
    heading: "Chauffeur Car Rental in DHA Islamabad (Phases 1–5)",
    intro: [
      "DHA Islamabad spans gated residential phases across the twin-city corridor — from Phase 1 near Bahria Town and Morgah to Phase 2 on GT Road near Giga Mall, plus Phases 3, 4, and 5 toward the Islamabad Expressway. Families, overseas Pakistanis, and corporate residents rely on Al Fareed Rental Car for well-maintained sedans, luxury cars, and SUVs delivered right to their gate.",
      "With our Rawalpindi head office in British Homes just minutes from GT Road, dispatch into DHA Islamabad is fast and dependable day or night.",
    ],
    highlightsTitle: "Popular DHA Islamabad Services",
    highlights: [
      {
        title: "Overseas Family Visits & ISB Airport",
        text: "Punctual flight-tracked airport pickups and comfortable SUVs or Hiace vans for families staying in DHA Phases 1–5.",
      },
      {
        title: "Weddings & Gala Convoys",
        text: "Prado, Fortuner, Land Cruiser, Audi, and Mercedes vehicles for DHA clubs, Giga Mall area events, and marquee convoys.",
      },
      {
        title: "Daily City & Expressway Rides",
        text: "Chauffeur-driven runs to Blue Area, F-6, F-7, Saddar Rawalpindi, or monthly office commute packages.",
      },
    ],
    localAreas: [
      { label: "Bahria Town", href: "/rent-a-car/bahria-town" },
      { label: "Gulberg Greens", href: "/rent-a-car/gulberg-greens" },
      { label: "PWD Islamabad", href: "/rent-a-car/pwd-islamabad" },
      { label: "Rawalpindi", href: "/rent-a-car/rawalpindi" },
      { label: "Islamabad", href: "/rent-a-car/islamabad" },
      { label: "Islamabad Airport", href: "/rent-a-car/islamabad-airport" },
    ],
    showPriceTable: true,
    showOfficeNap: true,
    priceSlugs: ["toyota-corolla", "toyota-corolla-grande", "honda-civic-2025", "hyundai-tucson", "toyota-fortuner", "toyota-prado", "toyota-land-cruiser-v8", "mercedes-s400"],
    faqs: [
      {
        question: "Which phases of DHA Islamabad do you serve?",
        answer:
          "We deliver chauffeur-driven cars to DHA Phases 1, 2, 3, 4, and 5 (including Giga Mall/GT Road corridor and sectors along Islamabad Expressway).",
      },
      {
        question: "How long is the drive from DHA Phase 2 Islamabad to ISB Airport?",
        answer:
          "Allow roughly 45–60 minutes depending on GT Road and Srinagar Highway traffic. Our dispatch helps pick an ideal departure buffer for your flight.",
      },
    ],
  },
  "bahria-town": {
    heading: "Car Rental in Bahria Town Rawalpindi & Islamabad (Phases 1–8)",
    intro: [
      "Bahria Town Rawalpindi and Islamabad span eight expansive phases — from Phases 1–6 near Saddar/High Court and Gulraiz to Phases 7 & 8 along GT Road and Civic Center. Because distances inside Bahria Town are huge, having a reliable Al Fareed chauffeur means effortless pickups right outside your home, apartment, or office.",
      "Operated from our nearby British Homes, Rawalpindi head office, we provide fast twin-city dispatch for everyday errands, ISB airport transfers, corporate travel, and luxury wedding convoys.",
    ],
    highlightsTitle: "Top Bahria Town Bookings",
    highlights: [
      {
        title: "24/7 Airport Pick & Drop",
        text: "Direct rides from Phases 1–8 to Islamabad International Airport with flight monitoring — ideal for overseas families.",
      },
      {
        title: "Weddings & Civic Center Events",
        text: "Luxury sedans, Fortuners, Prados, and 13–28 seat Hiace/Coaster guest shuttles across Bahria Town halls and marquees.",
      },
      {
        title: "Daily & Monthly Commutes",
        text: "Affordable Alto, Yaris, Corolla, and Civic rentals for travel between Bahria Town, Rawalpindi Cantt, Blue Area, and F-7.",
      },
    ],
    localAreas: [
      { label: "DHA Islamabad", href: "/rent-a-car/dha-islamabad" },
      { label: "PWD Islamabad", href: "/rent-a-car/pwd-islamabad" },
      { label: "Gulberg Greens", href: "/rent-a-car/gulberg-greens" },
      { label: "Saddar Rawalpindi", href: "/rent-a-car/saddar-rawalpindi" },
      { label: "Rawalpindi", href: "/rent-a-car/rawalpindi" },
      { label: "Islamabad Airport", href: "/rent-a-car/islamabad-airport" },
    ],
    showPriceTable: true,
    showOfficeNap: true,
    priceSlugs: ["suzuki-alto", "toyota-corolla", "honda-civic-2025", "honda-br-v", "toyota-fortuner", "toyota-prado", "grand-cabin", "audi-a6"],
    faqs: [
      {
        question: "Do you cover all phases of Bahria Town (Phases 1 to 8) and Bahria Enclave?",
        answer:
          "Yes. Our drivers regularly pick up across Bahria Town Phases 1–8, Civic Center, Safari Villas, and on advance booking in Bahria Enclave Islamabad.",
      },
      {
        question: "Can overseas guests book a car in Bahria Town before landing at ISB?",
        answer:
          "Yes. Send your arrival flight number on WhatsApp and we will pick you up at ISB Airport and drive you straight to your Bahria Town home, with the car ready for the rest of your stay.",
      },
    ],
  },
  "gulberg-greens": {
    heading: "Car Rental with Driver in Gulberg Greens & Gulberg Residencia",
    intro: [
      "Sitting right off the Islamabad Expressway, Gulberg Greens and Gulberg Residencia offer spacious farmhouses, modern corporate offices, and quiet residential blocks — yet quick on-demand transport can be scarce late at night or during events. Al Fareed Rental Car delivers punctual, clean vehicles straight to your gate across Gulberg Greens, Business Park, and Residencia blocks.",
      "Our nearby Rawalpindi head office keeps dispatch times tight for airport runs, Islamabad city meetings, and luxury farmhouse weddings.",
    ],
    highlightsTitle: "Common Gulberg Greens Trips",
    highlights: [
      {
        title: "Farmhouse Weddings & Gatherings",
        text: "Baraat lead sedans, black Prado/Fortuner convoys, and Hiace/Coaster guest vans for Gulberg Greens venues.",
      },
      {
        title: "Expressway & Twin-City Access",
        text: "Direct rides into Blue Area, F-6, F-7, F-8, DHA, PWD, and Rawalpindi Cantt/Saddar.",
      },
      {
        title: "ISB Airport & Outstation Tours",
        text: "24/7 airport pickups plus SUV departures toward Murree, Naran, Hunza, and Skardu.",
      },
    ],
    localAreas: [
      { label: "PWD Islamabad", href: "/rent-a-car/pwd-islamabad" },
      { label: "DHA Islamabad", href: "/rent-a-car/dha-islamabad" },
      { label: "Bahria Town", href: "/rent-a-car/bahria-town" },
      { label: "Islamabad", href: "/rent-a-car/islamabad" },
      { label: "Rawalpindi", href: "/rent-a-car/rawalpindi" },
      { label: "Islamabad Airport", href: "/rent-a-car/islamabad-airport" },
    ],
    showPriceTable: true,
    showOfficeNap: true,
    priceSlugs: ["suzuki-alto", "toyota-corolla", "honda-civic-2025", "honda-br-v", "toyota-fortuner", "toyota-prado", "grand-cabin", "coaster-4c"],
    faqs: [
      {
        question: "Do you serve both Gulberg Greens and Gulberg Residencia?",
        answer:
          "Yes. We cover Gulberg Greens farmhouses, Business Park offices, and residential blocks inside Gulberg Residencia.",
      },
      {
        question: "Can I arrange group vans or coasters for a Gulberg Greens wedding?",
        answer:
          "Yes. Reserve 13–14 seat Hiace Grand Cabins or 22–28 seat Toyota Coasters to shuttle guests between hotels, Rawalpindi/Islamabad homes, and Gulberg venues.",
      },
    ],
  },
  "saddar-rawalpindi": {
    heading: "Fast Car Rental in Saddar Rawalpindi, Cantt & Chaklala",
    intro: [
      "Saddar is the commercial heart of Rawalpindi — surrounding Bank Road, Mall Road, Adamjee Road, Kashmir Road, MH/CMH hospitals, Cantt Railway Station, and Chaklala. Because our head office is right here in Rawalpindi (Khan Plaza, British Homes), Al Fareed Rental Car offers rapid dispatch with local drivers who know every shortcut, bazaar lane, and peak-hour bottleneck.",
      "From affordable daily sedans for family errands to luxury wedding cars and airport runs, every rate is quoted clearly in PKR before dispatch.",
    ],
    highlightsTitle: "Popular Saddar Rawalpindi Services",
    highlights: [
      {
        title: "Hospital, Bazaar & Railway Station Rides",
        text: "Senior-friendly sedans for CMH/MH visits, Bank Road shopping, and Rawalpindi Railway Station pickups.",
      },
      {
        title: "Direct ISB Airport & Islamabad Links",
        text: "Reliable 24/7 transfers from Saddar, Cantt, Chaklala, and Westridge to Islamabad Airport (~35–50 min) or Blue Area/F-7.",
      },
      {
        title: "Wedding Convoys & Group Travel",
        text: "Matching white or black Corollas, Civics, Fortuners, Prados, and Hiace/Coaster vans for Rawalpindi marquees.",
      },
    ],
    localAreas: [
      { label: "Rawalpindi", href: "/rent-a-car/rawalpindi" },
      { label: "Bahria Town", href: "/rent-a-car/bahria-town" },
      { label: "DHA Islamabad", href: "/rent-a-car/dha-islamabad" },
      { label: "Islamabad Airport", href: "/rent-a-car/islamabad-airport" },
      { label: "Islamabad", href: "/rent-a-car/islamabad" },
      { label: "Blue Area", href: "/rent-a-car/blue-area" },
    ],
    showPriceTable: true,
    showOfficeNap: true,
    priceSlugs: ["suzuki-alto", "suzuki-wagon-r", "toyota-corolla-gli-manual", "toyota-corolla", "changan-karvaan", "honda-br-v", "toyota-fortuner", "grand-cabin"],
    faqs: [
      {
        question: "How close is Al Fareed Rental Car's office to Saddar Rawalpindi?",
        answer:
          "Our head office is in Khan Plaza, British Homes, Rawalpindi (46000) — giving us quick dispatch access across Saddar, Mall Road, Bank Road, Cantt, Chaklala, and Peshawar Road.",
      },
      {
        question: "Which cars are best for Saddar Rawalpindi traffic?",
        answer:
          "Suzuki Alto, Wagon R, Toyota Yaris, and Corolla are easiest to maneuver and park near busy Saddar bazaars, while BR-V, Karvaan, and Fortuner suit family and outstation days.",
      },
    ],
  },
};

export function getCitySeoContent(city: CityPage): CitySeoContent | null {
  return citySeoMap[city.slug] ?? null;
}
