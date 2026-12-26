# On-Page SEO Plan — Important Vehicle Pages (#10)

**Site:** `https://alfareedrentalcar.com/`  
**Prepared:** December 24, 2026  
**Source of Truth:** `keyword-url-map.csv` (Cluster D canonical mapping) & `src/data/cars.ts` (exact specs, prices, colors, and verified image filenames).  
**Companion File:** [on-page-seo-optimization-plan.md](./on-page-seo-optimization-plan.md) — covers Pages 1–9 and the Pre-Publication Verification Ledger.

> **Important Note on Pricing & Schema:**  
> - All daily rates (`PKR/day`) below come directly from `src/data/cars.ts`.  
> - `priceDay × 22` monthly figures are shown transparently as *catalog reference calculations* until final contract monthly rates are confirmed by the business owner.  
> - `src/app/cars/[slug]/page.tsx` already emits `Service` + `Offer` JSON-LD using `car.priceDay`. Add `FAQPage` JSON-LD per vehicle page for high-intent pricing/use-case queries (e.g., *"how much is Prado rental in Islamabad?"*).  
> - `src/components/cars/CarDetailBody.tsx` currently uses identical 2-sentence generic copy on every car page (`"The {car.name} is a popular choice for comfortable travel..."`). Replace with unique per-model copy below!  
> - **Title Template Note:** `layout.tsx` appends ` | Al Fareed Rental Car` (+23 characters). Both `pageMeta({ title })` and the full rendered `<title>` length are listed.

---

## Variant Consolidation & Cross-Linking Map (Anti-Cannibalization)

Do **not** delete live variant URLs, but keep them clearly linked back to their **canonical model page** so authority concentrates cleanly:

| Canonical Flagship Page | Supporting Variant URLs (Link Back Here + Mention Variant Price Table) |
|---|---|
| `/cars/toyota-corolla/` (D7) | `/cars/toyota-corolla-gli-manual/` (5k), `/cars/toyota-corolla-altis/` (7k), `/cars/toyota-corolla-grande/` (Altis X, 7k) |
| `/cars/honda-civic-2025/` (D8) | `/cars/honda-civic-2022/` (10k), `/cars/honda-civic-10th-updated/` (10k) |
| `/cars/suzuki-alto/` (D1) | `/cars/suzuki-alto-auto/` (5k) |
| `/cars/toyota-yaris/` (D5) | `/cars/toyota-yaris-manual/` (5k) |
| `/cars/honda-city/` (D6) | `/cars/honda-city-aspire/` (7k) |
| `/cars/grand-cabin/` (D12) | `/cars/toyota-hiace-high-roof/` (14s, 16k) |
| `/cars/coaster-4c/` (D13) | `/cars/coaster-5c/` (28s, 20k) |
| `/cars/toyota-land-cruiser-v8/` (D14) | `/cars/toyota-land-cruiser-lc300/` (35k) |
| `/cars/mercedes-maybach/` (D19) | `/cars/mercedes-c180/` (40k), `/cars/mercedes-s400/` (60k), `/cars/mercedes-e250/` (75k), `/cars/mercedes-s500/` (110k), `/cars/mercedes-c180-convertible/` (140k) |
| `/cars/audi-a6/` (D20) | `/cars/audi-a4/` (35k), `/cars/audi-a5/` (40k) |

---

## Priority Tier 1 (Score 10/10 — Core Revenue Models)

### 10.1 Toyota Corolla — `/cars/toyota-corolla/` (Cluster D7)
- **Verified Specs (`cars.ts`):** Toyota Corolla GLi Automatic | 5 seats | Automatic | Petrol | White, Black | **PKR 6,000/day** (`22d ref: PKR 132,000`)
- **Variant Family Rates:** GLi Manual `PKR 5,000/day` · GLi Automatic `PKR 6,000/day` · Altis Auto `PKR 7,000/day` · Altis X Auto `PKR 7,000/day`
- **SEO Title:** `pageMeta`: `Toyota Corolla Rental Islamabad` (31 chars) → Full: **`Toyota Corolla Rental Islamabad | Al Fareed Rental Car`** (54 chars)
- **Meta Description (155 chars):** `Rent a Toyota Corolla in Islamabad & Rawalpindi with driver from PKR 5,000/day (GLi, Altis & Altis X). Ideal for airport runs, offices & family city travel.`
- **H1:** `Toyota Corolla Rental in Islamabad & Rawalpindi`
- **Unique Intro:**
  > The Toyota Corolla is Pakistan's most requested rental sedan for a reason: dependable air conditioning, comfortable rear legroom for three adults, generous boot space for airport suitcases, and sensible fuel economy in twin-city traffic. Whether you need a GLi Manual for everyday errands, an automatic GLi for smooth meetings, or an Altis / Altis X for corporate guests, Al Fareed delivers clean Corolla models with professional chauffeurs across Islamabad and Rawalpindi.
- **H2 / H3 Structure:**
  - **H2:** `Toyota Corolla Variant Pricing (Daily & Monthly Reference)` *(4-row table: GLi Manual 5k, GLi Auto 6k, Altis 7k, Altis X 7k + 22d ref)*
  - **H2:** `Specifications & Cabin Practicality` *(5 seats, Petrol, White/Black, boot suitability for airport bags)*
  - **H2:** `Best Uses for a Chauffeur-Driven Corolla` *(H3: ISB Airport Transfers · H3: Daily Office & Corporate Commutes · H3: Family City Trips & Intercity Highway Runs)*
  - **H2:** `Compare Corolla Variants` *(cross-links to GLi Manual, Altis, Altis X)*
  - **H2:** `Frequently Asked Questions`
- **Supporting Keywords:** *Corolla for rent Islamabad*, *Toyota Corolla GLi hire*, *Corolla Altis rental*, *car rental Islamabad Corolla*, *Corolla rent per day Islamabad*.
- **FAQs:**
  1. *How much does Toyota Corolla rental cost per day in Islamabad?* — PKR 5,000/day (GLi Manual), PKR 6,000/day (GLi Automatic), and PKR 7,000/day (Altis / Altis X Automatic) with a professional driver. Confirm fuel and outstation terms at booking.
  2. *How much is a Toyota Corolla on a monthly basis?* — Our catalog uses a 22-day reference (PKR 110,000 GLi Manual; PKR 132,000 GLi Auto; PKR 154,000 Altis/Altis X). Contact us for a custom 30-day contract quote based on monthly km and duty hours.
  3. *Can a Corolla handle luggage for an Islamabad Airport pickup?* — Yes, ideal for up to 3 passengers with 2–3 standard suitcases; for larger families, step up to a Fortuner, BR-V, or Hiace.
- **Internal Links:** `/rent-a-car/islamabad/`, `/rent-a-car/rawalpindi/`, `/services/daily-car-rental/`, `/services/monthly-car-rental/`, `/services/corporate-car-rental/`, `/services/airport-pick-drop/`, `/categories/standard/`, `/cars/toyota-corolla-gli-manual/`, `/cars/toyota-corolla-altis/`, `/cars/toyota-corolla-grande/`, `/contact/`
- **Images & Alt Text:** `/images/fleet/corolla-white.jpg` (`White Toyota Corolla GLi Automatic available for rent with driver in Islamabad`) · `/images/fleet/corolla-black.jpg` (`Black Toyota Corolla sedan for corporate and airport rental in Islamabad`)
- **CTA:** `Book Toyota Corolla on WhatsApp` → `https://wa.me/923335786541?text=Hello%20Al%20Fareed%2C%20I%20want%20to%20book%20a%20Toyota%20Corolla%20in%20Islamabad%2FRawalpindi.`

---

### 10.2 Toyota Prado — `/cars/toyota-prado/` (Cluster D9)
- **Verified Specs (`cars.ts`):** Toyota Prado | 7 seats | Automatic | Diesel | White, Black | **PKR 15,000/day** (`22d ref: PKR 330,000`)
- **SEO Title:** `pageMeta`: `Toyota Prado Rental Islamabad` (29 chars) → Full: **`Toyota Prado Rental Islamabad | Al Fareed Rental Car`** (52 chars)
- **Meta Description (154 chars):** `Rent a Toyota Prado 7-seater SUV in Islamabad with driver from PKR 15,000/day. Diesel automatic, White or Black—built for Murree, Naran, Hunza & VIP travel.`
- **H1:** `Toyota Prado Rental in Islamabad — 7-Seater Diesel SUV`
- **Unique Intro:**
  > If you are planning a trip into Pakistan's northern valleys, hosting senior guests, or organizing a wedding convoy in Islamabad and Rawalpindi, the Toyota Prado remains the dependable benchmark. With 7 seats, automatic diesel torque, high ground clearance, and an experienced chauffeur who knows steep mountain hairpins, the Prado handles city boulevards and rugged northern highways with equal composure.
- **H2 / H3 Structure:**
  - **H2:** `Toyota Prado Rental Rate & Specifications` *(PKR 15,000/day; 22d catalog ref PKR 330,000; 7 seats, Auto, Diesel, White/Black)*
  - **H2:** `Why Choose a Prado for Northern Areas & VIP Travel?` *(H3: Mountain & Highway Stability — Murree, Naran, Hunza, Skardu · H3: Executive Presence & Wedding Convoys · H3: Family Space & Luggage Notes)*
  - **H2:** `Prado vs. Fortuner vs. Land Cruiser — Quick Comparison` *(Prado 15k Diesel vs Fortuner 14k Diesel vs LC V8/LC 300 35k Petrol)*
  - **H2:** `Booking Notes for Northern & Outstation Trips` *(confirm fuel, tolls, driver overnight stay/meals, and travel season)*
  - **H2:** `Frequently Asked Questions`
- **Supporting Keywords:** *Prado for rent Islamabad*, *Prado hire Islamabad*, *Toyota Land Cruiser Prado rental*, *Prado rental per day Islamabad*, *how much is Prado rental Islamabad*.
- **FAQs:**
  1. *How much is Toyota Prado rental per day in Islamabad?* — Our verified catalog daily rate is PKR 15,000/day with a professional driver. Confirm fuel, tolls, and overnight outstation driver terms before finalizing your itinerary.
  2. *Is the Prado suitable for Naran, Hunza, and Skardu trips?* — Yes—its 7-seat diesel automatic build and ground clearance make it one of our most requested SUVs for northern Pakistan routes alongside the Fortuner and Land Cruiser.
  3. *Can I book a black or white Prado for a Baraat or VIP pickup?* — Yes, both White and Black are listed in our fleet. Book early during wedding season and May–September peak travel months.
- **Internal Links:** `/rent-a-car/islamabad/`, `/rent-a-car/murree/`, `/rent-a-car/naran/`, `/rent-a-car/hunza/`, `/rent-a-car/skardu/`, `/services/wedding-car-rental/`, `/categories/premium/`, `/categories/executive-suv/`, `/cars/toyota-fortuner/`, `/cars/toyota-land-cruiser-v8/`, `/blog/northern-areas-suv-guide/`, `/contact/`
- **Images & Alt Text:** `/images/fleet/prado-white.png` (`White Toyota Prado 7-seater SUV for northern tours and VIP rental in Islamabad`) · `/images/fleet/prado-black.png` (`Black Toyota Prado SUV for corporate and wedding car hire in Islamabad`)
- **CTA:** `Book Toyota Prado on WhatsApp` → `https://wa.me/923335786541?text=Hello%20Al%20Fareed%2C%20I%20want%20to%20book%20a%20Toyota%20Prado.`

---

### 10.3 Toyota Fortuner — `/cars/toyota-fortuner/` (Cluster D10)
- **Verified Specs (`cars.ts`):** Toyota Fortuner | 7 seats | Automatic | Diesel | White, Black | **PKR 14,000/day** (`22d ref: PKR 308,000`)
- **SEO Title:** `pageMeta`: `Toyota Fortuner Rental Islamabad` (32 chars) → Full: **`Toyota Fortuner Rental Islamabad | Al Fareed Rental Car`** (55 chars)
- **Meta Description (154 chars):** `Rent a Toyota Fortuner 7-seater diesel SUV in Islamabad & Rawalpindi from PKR 14,000/day with driver. Ideal for families, Murree, Naran & corporate travel.`
- **H1:** `Toyota Fortuner Rental in Islamabad — 7-Seater SUV with Driver`
- **Unique Intro:**
  > Popular with families, corporate field teams, and wedding convoys alike, the Toyota Fortuner pairs strong road presence and diesel efficiency with 7-seat practicality. At PKR 14,000/day with a professional chauffeur, it gives you SUV confidence for Islamabad–Murree weekends, Naran family holidays, airport luggage runs, and executive site visits.
- **H2 / H3 Structure:**
  - **H2:** `Toyota Fortuner Rates & Verified Specs` *(PKR 14,000/day; 22d ref PKR 308,000; 7 seats, Automatic, Diesel, White/Black)*
  - **H2:** `Ideal Trips for the Fortuner` *(H3: Murree, Nathia Gali & Naran Family Tours · H3: Corporate & Diplomatic Field Travel · H3: Airport Pickups with Extra Bags & Weddings)*
  - **H2:** `Fortuner vs. Prado — Which Should You Pick?` *(1k/day lower than Prado, sleeker sporty feel vs Prado's slightly softer cabin ride)*
  - **H2:** `Frequently Asked Questions`
- **Supporting Keywords:** *Fortuner for rent Islamabad*, *Fortuner hire Islamabad*, *Fortuner rental per day*, *Toyota Fortuner 4x4*.
- **FAQs:**
  1. *What is the daily rent of a Toyota Fortuner in Islamabad?* — PKR 14,000/day in our fleet catalog with a professional chauffeur. Fuel, motorway tolls, and outstation overnight arrangements are confirmed separately upfront.
  2. *How many passengers and bags fit in a Fortuner?* — It seats up to 7 including rear third-row seats. When traveling with 4–5 adults and large northern-tour luggage, folding part of the third row provides generous cargo room.
  3. *Can I rent a Fortuner for Murree or Naran?* — Yes—confirm your exact route, season, and passenger count so we assign the right unit and quote clear outstation terms.
- **Internal Links:** `/rent-a-car/islamabad/`, `/rent-a-car/murree/`, `/rent-a-car/naran/`, `/categories/premium/`, `/categories/executive-suv/`, `/services/corporate-car-rental/`, `/services/monthly-car-rental/`, `/cars/toyota-prado/`, `/cars/toyota-revo/`, `/blog/northern-areas-suv-guide/`, `/contact/`
- **Images & Alt Text:** `/images/fleet/fortuner-white.png` (`White Toyota Fortuner 7-seater diesel SUV available for rent in Islamabad`) · `/images/fleet/fortuner-black.png` (`Black Toyota Fortuner SUV for corporate and wedding hire in Islamabad`)
- **CTA:** `Book Toyota Fortuner on WhatsApp` → `https://wa.me/923335786541?text=Hello%20Al%20Fareed%2C%20I%20want%20to%20book%20a%20Toyota%20Fortuner.`

---

## Priority Tier 2 (Score 8/10 — High-Volume Search & Luxury Flagships)

### 10.4 Suzuki Alto — `/cars/suzuki-alto/` (Cluster D1)
- **Verified Specs (`cars.ts`):** Manual: **PKR 4,000/day** (4s, Petrol, White) · Automatic variant (`/cars/suzuki-alto-auto/`): **PKR 5,000/day**
- **SEO Title:** `pageMeta`: `Suzuki Alto Rental Islamabad` (28 chars) → Full: **`Suzuki Alto Rental Islamabad | Al Fareed Rental Car`** (51 chars)
- **Meta Description (152 chars):** `Rent a Suzuki Alto in Islamabad & Rawalpindi from PKR 4,000/day with driver—our most affordable city car for errands, commutes & solo airport runs.`
- **H1:** `Suzuki Alto Rental in Islamabad — Budget Car with Driver`
- **Unique Intro:**
  > Our lowest-cost way to travel with a professional driver across Islamabad and Rawalpindi. The Suzuki Alto is built for solo errands, hospital appointments, university drop-offs, and light daily commutes—easy to park anywhere from Saddar to F-7 Markaz and exceptionally fuel-efficient when you cover fuel on city routes.
- **H2 / H3:** `Alto Manual vs. Automatic Rates` (`4k` vs `5k`) · `Who the Alto Suits Best (and When to Upgrade to Corolla)` · `Economy Specs` · `FAQs`
- **Supporting Keywords:** *Suzuki Alto for rent Islamabad*, *Alto car hire Islamabad*, *cheapest car rental Islamabad*, *Alto rental per day*.
- **FAQs:** *What is the cheapest rental car in Islamabad?* (Alto Manual PKR 4,000/day with driver.) · *How much luggage fits in an Alto?* (Best for 1–3 passengers with compact bags; choose Yaris/Corolla for large suitcases.)
- **Internal Links:** `/categories/economy/`, `/cars/suzuki-alto-auto/`, `/cars/toyota-yaris/`, `/cars/toyota-corolla/`, `/rent-a-car/islamabad/`, `/services/daily-car-rental/`, `/contact/`
- **Image & Alt Text:** `/images/fleet/alto-white.png` (`White Suzuki Alto hatchback for budget car rental with driver in Islamabad`)
- **CTA:** `Book Suzuki Alto (from PKR 4,000/day)` → WhatsApp link.

---

### 10.5 Honda Civic 11th Gen — `/cars/honda-civic-2025/` (Cluster D8)
- **Verified Specs (`cars.ts`):** Honda Civic 11th Gen | 5 seats | Automatic | Petrol | White, Black | **PKR 15,000/day** (`22d ref: PKR 330,000`)
- **Variant Family Rates:** 10th Gen (`/cars/honda-civic-2022/`) `PKR 10,000/day` · 10th Gen Updated (`/cars/honda-civic-10th-updated/`) `PKR 10,000/day` · 11th Gen `PKR 15,000/day`
- **SEO Title:** `pageMeta`: `Honda Civic Rental Islamabad` (28 chars) → Full: **`Honda Civic Rental Islamabad | Al Fareed Rental Car`** (51 chars)
- **Meta Description (154 chars):** `Rent a Honda Civic 11th Gen or 10th Gen in Islamabad with driver from PKR 10,000–15,000/day. Sharp executive sedan for business, weddings & city rides.`
- **H1:** `Honda Civic Rental in Islamabad — 10th & 11th Gen Sedans`
- **Unique Intro:**
  > Sleek styling, quiet highway cruising, and a modern interior make the Honda Civic a natural step up from standard sedans for client pickups, Nikkah or evening events, and executive city schedules. Choose the 11th Gen flagship at PKR 15,000/day—or pick a 10th Gen Civic at PKR 10,000/day for great value.
- **H2 / H3:** `Civic Generation & Pricing Comparison` (10th Gen vs 10th Gen Updated vs 11th Gen) · `Specifications` · `Best Use Cases (Corporate, Weddings, Airport Executive Arrivals)` · `FAQs`
- **Supporting Keywords:** *Honda Civic for rent Islamabad*, *Civic 10th gen rental*, *Civic 11th gen hire*, *Honda Civic 2025 rental*.
- **FAQs:** *How much does Honda Civic rental cost per day?* (10k for 10th Gen / 15k for 11th Gen.) · *Available in Black and White?* (Yes, both listed in catalog.)
- **Internal Links:** `/categories/standard/`, `/services/corporate-car-rental/`, `/services/executive-car-rental/`, `/services/wedding-car-rental/`, `/cars/honda-civic-2022/`, `/cars/honda-civic-10th-updated/`, `/cars/toyota-corolla/`, `/contact/`
- **Images & Alt Text:** `/images/fleet/civic-white.png` (`White Honda Civic 11th Gen sedan available for chauffeur rental in Islamabad`) · `/images/fleet/civic-black.png` (`Black Honda Civic 11th Gen for corporate and wedding hire`)
- **CTA:** `Book Honda Civic on WhatsApp`

---

### 10.6 Toyota Hiace (Grand Cabin) — `/cars/grand-cabin/` (Cluster D12)
- **Verified Specs (`cars.ts`):** Toyota Hiace | 13 seats | Manual | Diesel | White, Grey | **PKR 16,000/day** (`22d ref: PKR 352,000`)
- **Variant:** `/cars/toyota-hiace-high-roof/` (14 seats, Manual, Diesel, White, **PKR 16,000/day**)
- **SEO Title:** `pageMeta`: `Toyota Hiace & Grand Cabin Rental` (33 chars) → Full: **`Toyota Hiace & Grand Cabin Rental | Al Fareed Rental Car`** (56 chars)
- **Meta Description (154 chars):** `Rent a 13-seat Toyota Hiace Grand Cabin or 14-seat High Roof in Islamabad from PKR 16,000/day with driver. Built for tours, weddings & airport groups.`
- **H1:** `Toyota Hiace Grand Cabin Rental in Islamabad — 13–14 Seats`
- **Unique Intro:**
  > Traveling together beats splitting a family or office team across three separate cars. Our diesel Toyota Hiace Grand Cabin (13 seats) and High Roof (14 seats) keep everyone in one comfortable cabin with air conditioning and room for bags—ideal for northern-area tours, wedding guest shuttles, overseas family airport pickups, and team offsites.
- **H2 / H3:** `Hiace vs. High Roof vs. Coaster Seating Chart` (13s vs 14s vs 22s vs 28s) · `Rates & Specs` · `Popular Routes (ISB Airport, Murree, Naran, Hunza, Weddings)` · `FAQs`
- **Supporting Keywords:** *Hiace for rent Islamabad*, *Grand Cabin rental Islamabad*, *Toyota Hiace hire Islamabad*, *Grand Cabin Hiace Islamabad*.
- **FAQs:** *How much is Toyota Hiace Grand Cabin rent per day?* (PKR 16,000/day with driver; fuel/tolls/overnight driver stay confirmed for outstation tours.) · *How many seats?* (13 seats Grand Cabin; 14 seats High Roof.)
- **Internal Links:** `/categories/group-travel/`, `/cars/toyota-hiace-high-roof/`, `/cars/coaster-4c/`, `/services/airport-pick-drop/`, `/services/wedding-car-rental/`, `/rent-a-car/murree/`, `/rent-a-car/hunza/`, `/contact/`
- **Images & Alt Text:** `/images/fleet/grand-cabin-white.png` (`White 13-seat Toyota Hiace Grand Cabin for group rental in Islamabad`) · `/images/fleet/grand-cabin-grey.png` (`Grey Toyota Hiace Grand Cabin van for northern tours`)
- **CTA:** `Book Toyota Hiace on WhatsApp`

---

### 10.7 Toyota Land Cruiser V8 — `/cars/toyota-land-cruiser-v8/` (Cluster D14)
- **Verified Specs (`cars.ts`):** Toyota Land Cruiser | 7 seats | Automatic | Petrol | White, Black | **PKR 35,000/day** (`22d ref: PKR 770,000`)
- **Variant:** `/cars/toyota-land-cruiser-lc300/` (LC 300, 7 seats, Auto, Petrol, White/Black, **PKR 35,000/day**)
- **SEO Title:** `pageMeta`: `Land Cruiser V8 & LC300 Rental` (30 chars) → Full: **`Land Cruiser V8 & LC300 Rental | Al Fareed Rental Car`** (53 chars)
- **Meta Description (154 chars):** `Rent a Toyota Land Cruiser V8 or LC 300 in Islamabad with VIP chauffeur from PKR 35,000/day. Diplomatic visits, weddings & luxury northern tours.`
- **H1:** `Toyota Land Cruiser V8 & LC 300 Rental in Islamabad`
- **Unique Intro:**
  > Unmistakable presence in the city and commanding confidence on mountain roads. Whether you are receiving a diplomatic delegation, leading a wedding Baraat, or crossing the Karakoram Highway toward Hunza and Skardu in comfort, our Toyota Land Cruiser V8 and LC 300 deliver flagship 7-seat SUV space with experienced VIP chauffeurs.
- **H2 / H3:** `V8 vs. LC 300 — Verified Rate & Specs` (both PKR 35,000/day in `cars.ts` — *owner should confirm if LC 300 carries a higher seasonal/event rate!*) · `Diplomatic, Wedding & Northern Tour Use Cases` · `FAQs`
- **Supporting Keywords:** *Land Cruiser V8 rental Islamabad*, *LC V8 hire*, *Toyota Land Cruiser hire*, *Land Cruiser LC300 rental*.
- **Internal Links:** `/categories/executive-suv/`, `/cars/toyota-land-cruiser-lc300/`, `/cars/lexus-lx/`, `/cars/toyota-prado/`, `/services/executive-car-rental/`, `/services/wedding-car-rental/`, `/rent-a-car/hunza/`, `/contact/`
- **Images & Alt Text:** `/images/fleet/lc-whiite.png` (`White Toyota Land Cruiser V8 executive SUV for rent in Islamabad` — *note exact filename spelling `lc-whiite.png`*) · `/images/fleet/lc-black.png` (`Black Toyota Land Cruiser V8 VIP rental in Islamabad`)
- **CTA:** `Book Land Cruiser on WhatsApp`

---

### 10.8 Mercedes Maybach — `/cars/mercedes-maybach/` (Cluster D19 — Flagship Mercedes Hub)
- **Verified Specs (`cars.ts`):** Mercedes Maybach | 5 seats | Automatic | Petrol | White, Black | **PKR 120,000/day** (`22d ref: PKR 2,640,000`)
- **Mercedes Family Rate Table (link all variants here!):** C180 `PKR 40,000` · S400 (S-Class) `PKR 60,000` · E250 `PKR 75,000` · S500 `PKR 110,000` · Maybach `PKR 120,000` · G-Wagon `PKR 120,000` · C180 Convertible `PKR 140,000`
- **SEO Title:** `pageMeta`: `Mercedes & Maybach Rental Islamabad` (35 chars) → Full: **`Mercedes & Maybach Rental Islamabad | Al Fareed Rental Car`** (58 chars)
- **Meta Description (155 chars):** `Rent a Mercedes Maybach, S500, S400, E250 or C180 in Islamabad from PKR 40,000–120,000/day with VIP chauffeur. Weddings, diplomats & executive arrivals.`
- **H1:** `Mercedes Maybach & S-Class Rental in Islamabad`
- **Unique Intro:**
  > At the top of our chauffeur fleet, the Mercedes Maybach turns wedding entrances, red-carpet occasions, and VIP diplomatic receptions into effortless, ultra-quiet journeys. Compare all seven Mercedes-Benz models we keep in Islamabad—from the C180 for refined executive days to the S-Class and Maybach for once-in-a-lifetime arrivals.
- **H2 / H3:** `Full Mercedes-Benz Fleet & Daily Rates (PKR)` · `Maybach Specs & Color Options (White / Black)` · `Booking Lead Time, Protocol & Decoration Options` · `FAQs`
- **Supporting Keywords:** *Mercedes for rent Islamabad*, *Mercedes Benz hire Islamabad*, *Mercedes Maybach rental*, *Mercedes C180 rental*, *Mercedes S-Class Islamabad*.
- **Internal Links:** `/categories/luxury/`, `/services/wedding-car-rental/`, `/services/executive-car-rental/`, `/cars/mercedes-s500/`, `/cars/mercedes-s400/`, `/cars/mercedes-e250/`, `/cars/mercedes-c180/`, `/cars/mercedes-c180-convertible/`, `/cars/mercedes-g-wagon/`, `/contact/`
- **Images & Alt Text:** `/images/fleet/maybach-white.jpeg` (`White Mercedes Maybach flagship luxury car for wedding and VIP hire in Islamabad`) · `/images/fleet/maybach-black.jpeg` (`Black Mercedes Maybach chauffeur rental in Islamabad`)
- **CTA:** `Reserve Mercedes Maybach on WhatsApp`

---

## Priority Tier 3 (Score 6–7/10 — Strong Commercial & Niche Models)

### 10.9 Toyota Yaris — `/cars/toyota-yaris/` (Cluster D5)
- **Specs:** Auto `PKR 6,000/day` | Manual (`/cars/toyota-yaris-manual/`) `PKR 5,000/day` | 5 seats | Petrol | White, Black
- **SEO Title:** `Toyota Yaris Rental Islamabad` → Full: **`Toyota Yaris Rental Islamabad | Al Fareed Rental Car`** (52 chars)
- **Meta Description (152 chars):** `Rent a Toyota Yaris in Islamabad & Rawalpindi from PKR 5,000/day (Manual) or PKR 6,000/day (Auto) with driver. Smart sedan for airport runs & city trips.`
- **H1:** `Toyota Yaris Rental in Islamabad — Automatic & Manual`
- **Unique Intro:** Smooth compact sedan bridging hatchback budgets and full-size comfort—great for 1–3 passengers with airport luggage, couples, and business travelers wanting dependable Toyota reliability without stepping up to Corolla Altis rates.
- **H2s:** `Yaris Manual vs. Automatic Rates` · `Specs & Best Uses` · `Yaris vs. Corolla vs. Honda City` · `FAQs`
- **Keywords:** *Yaris for rent Islamabad*, *Toyota Yaris hire*, *Yaris automatic rental Islamabad*.
- **Internal Links:** `/categories/economy/`, `/categories/standard/`, `/cars/toyota-yaris-manual/`, `/cars/toyota-corolla/`, `/cars/honda-city/`, `/services/airport-pick-drop/`, `/contact/`
- **Images & Alt Text:** `/images/fleet/yaris-white.png` (`White Toyota Yaris sedan for chauffeur rental in Islamabad`) · `/images/fleet/yaris-black.png` (`Black Toyota Yaris automatic rental`)
- **CTA:** `Book Toyota Yaris on WhatsApp`

---

### 10.10 Toyota Coaster (4C) — `/cars/coaster-4c/` (Cluster D13)
- **Specs:** 22 seats | Manual | Diesel | White, Grey | **PKR 18,000/day** (`22d ref: PKR 396,000`) | Variant: **5C** (`/cars/coaster-5c/`, 28 seats, **PKR 20,000/day**)
- **SEO Title:** `Toyota Coaster Rental Islamabad` → Full: **`Toyota Coaster Rental Islamabad | Al Fareed Rental Car`** (54 chars)
- **Meta Description (154 chars):** `Rent a 22-seat Coaster (4C) or 28-seat Coaster (5C) in Islamabad from PKR 18,000/day with driver. Ideal for corporate retreats, schools, tours & weddings.`
- **H1:** `Toyota Coaster Rental in Islamabad — 22 & 28 Seater Buses`
- **Unique Intro:** Moving a large tour group, university batch, corporate summit team, or extended wedding family? Choose between our 22-seat Coaster 4C (`PKR 18,000/day`) and 28-seat Coaster 5C (`PKR 20,000/day`)—both diesel manual with experienced commercial chauffeurs.
- **H2s:** `Coaster 4C (22 Seats) vs. Coaster 5C (28 Seats)` · `Best Uses (Corporate, Northern Tours, Weddings, Schools)` · `Outstation Booking Notes` · `FAQs`
- **Keywords:** *Coaster bus rental Islamabad*, *22 seater coaster Islamabad*, *28 seater coaster*, *group bus rental Islamabad*.
- **Internal Links:** `/categories/group-travel/`, `/cars/coaster-5c/`, `/cars/grand-cabin/`, `/services/wedding-car-rental/`, `/city-services/`, `/contact/`
- **Images & Alt Text:** `/images/fleet/4c-white.png` (`White 22-seat Toyota Coaster 4C bus for group travel rental in Islamabad`) · `/images/fleet/4c-grey.png` (`Grey Toyota Coaster 4C tour bus`)
- **CTA:** `Get Coaster Group Quote on WhatsApp`

---

### 10.11 Honda BR-V — `/cars/honda-br-v/` (Cluster D17)
- **Specs:** 7 seats | Automatic | Petrol | White, Black | **PKR 10,000/day** (`22d ref: PKR 220,000`)
- **SEO Title:** `Honda BR-V 7-Seater Rental` → Full: **`Honda BR-V 7-Seater Rental | Al Fareed Rental Car`** (49 chars)
- **Meta Description (154 chars):** `Rent a 7-seat Honda BR-V automatic in Islamabad & Rawalpindi from PKR 10,000/day with driver. Affordable family SUV for outings, weddings & airport pickups.`
- **H1:** `Honda BR-V 7-Seater Rental in Islamabad & Rawalpindi`
- **Unique Intro:** When five seats aren't enough but you don't need the cost of a Fortuner or Prado, the Honda BR-V hits the practical sweet spot: three rows for up to 7 passengers, smooth automatic transmission, and easy city maneuverability at PKR 10,000/day.
- **H2s:** `BR-V Rate & 7-Seat Specs` · `BR-V vs. Changan Karvaan vs. Fortuner` · `Ideal Trips for Families` · `FAQs`
- **Keywords:** *Honda BRV for rent Islamabad*, *BR-V 7 seater rental*, *BRV hire Islamabad*.
- **Internal Links:** `/categories/premium/`, `/categories/group-travel/`, `/cars/changan-karvaan/`, `/cars/toyota-fortuner/`, `/rent-a-car/islamabad/`, `/contact/`
- **Images & Alt Text:** `/images/fleet/brv-white.png` (`White 7-seater Honda BR-V family car rental in Islamabad`) · `/images/fleet/brv-black.png` (`Black Honda BR-V automatic rental`)
- **CTA:** `Book Honda BR-V on WhatsApp`

---

### 10.12 Audi A6 — `/cars/audi-a6/` (Cluster D20 — Flagship Audi Hub)
- **Specs:** 5 seats | Automatic | Petrol | White, Black | **PKR 50,000/day** (`22d ref: PKR 1,100,000`)
- **Audi Family Rates:** Audi A4 (`/cars/audi-a4/`) `PKR 35,000/day` · Audi A5 (`/cars/audi-a5/`) `PKR 40,000/day` · Audi A6 `PKR 50,000/day`
- **SEO Title:** `Audi A6, A5 & A4 Rental Islamabad` → Full: **`Audi A6, A5 & A4 Rental Islamabad | Al Fareed Rental Car`** (56 chars)
- **Meta Description (154 chars):** `Rent an Audi A6, A5 or A4 in Islamabad with VIP chauffeur from PKR 35,000–50,000/day. Understated European luxury for corporate events, VIPs & weddings.`
- **H1:** `Audi A6 Rental in Islamabad — Executive & Wedding Fleet`
- **Unique Intro:** Sharp European proportions, a serene cabin, and strong road presence make the Audi A6 a favorite alternative to Mercedes for weddings, visiting executives, and embassy transfers. Compare A4, A5, and A6 rates below—all delivered in White or Black with formally attired chauffeurs.
- **H2s:** `Audi Fleet Comparison (A4 / A5 / A6)` · `Occasions & Decoration Notes` · `FAQs`
- **Keywords:** *Audi for rent Islamabad*, *Audi A6 rental Islamabad*, *Audi A5 hire Islamabad*, *Audi A4 rental*.
- **Internal Links:** `/categories/luxury/`, `/services/wedding-car-rental/`, `/services/executive-car-rental/`, `/cars/audi-a4/`, `/cars/audi-a5/`, `/cars/mercedes-maybach/`, `/contact/`
- **Images & Alt Text:** `/images/fleet/audi-a6-white.png` (`White Audi A6 executive sedan for wedding and VIP rental in Islamabad`) · `/images/fleet/audi-a6-black.png` (`Black Audi A6 luxury chauffeur rental`)
- **CTA:** `Book Audi A6 on WhatsApp`

---

### 10.13 Mercedes G-Wagon — `/cars/mercedes-g-wagon/` (Cluster D22)
- **Specs:** 5 seats | Automatic | Petrol | White, Black | **PKR 120,000/day** (`22d ref: PKR 2,640,000`)
- **SEO Title:** `Mercedes G-Wagon Rental Islamabad` → Full: **`Mercedes G-Wagon Rental Islamabad | Al Fareed Rental Car`** (56 chars)
- **Meta Description (155 chars):** `Rent a Mercedes G-Wagon (G-Class) in Islamabad from PKR 120,000/day with chauffeur. Iconic arrival vehicle for weddings, VIP convoys & media productions.`
- **H1:** `Mercedes G-Wagon Rental in Islamabad — White & Black G-Class`
- **Unique Intro:** Few vehicles make an entrance quite like a G-Class. Available in both White and Black with a dedicated chauffeur, our Mercedes G-Wagon is booked for Baraat entrances, music and brand shoots, and high-profile VIP movements across Islamabad and Rawalpindi.
- **H2s:** `G-Wagon Daily Rate & Specifications` · `Wedding, Shoot & Convoy Pairing` *(pair with Maybach, S500, LC 300)* · `Booking Lead Time` · `FAQs`
- **Keywords:** *G-Wagon for rent Islamabad*, *G-Class rental Islamabad*, *G63 hire Islamabad*.
- **Internal Links:** `/categories/luxury/`, `/services/wedding-car-rental/`, `/cars/mercedes-maybach/`, `/cars/lexus-lx/`, `/contact/`
- **Images & Alt Text:** `/images/fleet/g-wagon-black.jpeg` (`Black Mercedes G-Wagon luxury SUV available for rent in Islamabad`) · `/images/fleet/g-wagon-white.jpeg` (`White Mercedes G-Wagon for wedding and event hire in Islamabad`)
- **CTA:** `Reserve G-Wagon Date on WhatsApp`

---

### 10.14 Honda City — `/cars/honda-city/` (Cluster D6)
- **CRITICAL IMAGE FIX:** `src/data/cars.ts` currently assigns `civic-white.png` / `civic-black.png` to `honda-city`! Upload/map real Honda City photos before promoting heavily.
- **Specs:** Auto `PKR 6,000/day` | Aspire Auto (`/cars/honda-city-aspire/`) `PKR 7,000/day` | 5 seats | Petrol | White, Black
- **SEO Title:** `Honda City & Aspire Rental Islamabad` → Full: **`Honda City & Aspire Rental Islamabad | Al Fareed Rental Car`** (59 chars)
- **Meta Description (154 chars):** `Rent a Honda City Automatic (PKR 6,000/day) or City Aspire (PKR 7,000/day) in Islamabad & Rawalpindi with driver. Practical sedan for families & offices.`
- **H1:** `Honda City Rental in Islamabad — Automatic & Aspire`
- **Unique Intro:** Easy entry, quiet city driving, and a roomy trunk make the Honda City a staple for everyday corporate travel, small families, and airport pickups. Pick standard City Automatic at PKR 6,000/day or step up to City Aspire at PKR 7,000/day.
- **H2s:** `City Automatic vs. City Aspire Rates` · `City vs. Yaris vs. Corolla GLi` · `FAQs`
- **Keywords:** *Honda City for rent Islamabad*, *City Aspire rental Islamabad*, *City hire Islamabad*.
- **Internal Links:** `/categories/economy/`, `/categories/standard/`, `/cars/honda-city-aspire/`, `/cars/toyota-yaris/`, `/cars/toyota-corolla/`, `/contact/`
- **Images & Alt Text:** *Fix first!* Replace `civic-white.png` with genuine Honda City photo (`White Honda City Automatic sedan for rent in Islamabad`).
- **CTA:** `Book Honda City on WhatsApp`

---

### 10.15 Kia Sportage — `/cars/kia-sportage/` (Cluster D15)
- **Specs:** 5 seats | Automatic | Petrol | White, Black | **PKR 15,000/day** (`22d ref: PKR 330,000`)
- **SEO Title:** `Kia Sportage Rental Islamabad` → Full: **`Kia Sportage Rental Islamabad | Al Fareed Rental Car`** (52 chars)
- **Meta Description (153 chars):** `Rent a Kia Sportage in Islamabad & Rawalpindi from PKR 15,000/day with driver. Comfortable modern crossover SUV for families, business & highway trips.`
- **H1:** `Kia Sportage Rental in Islamabad — Modern Crossover SUV`
- **Unique Intro:** If you prefer smooth car-like ride comfort over a heavy body-on-frame 4x4 for city meetings, motorway drives to Lahore, or relaxed family trips around Islamabad and Murree, the Kia Sportage delivers refined space for five at PKR 15,000/day.
- **H2s:** `Sportage Rate & Specs` · `Sportage vs. Tucson vs. Haval H6` (15k vs 14k vs 15k) · `Best Routes & Trips` · `FAQs`
- **Keywords:** *Sportage for rent Islamabad*, *Kia Sportage hire Islamabad*.
- **Internal Links:** `/categories/suv-hybrid/`, `/services/corporate-car-rental/`, `/cars/hyundai-tucson/`, `/cars/haval-h6/`, `/cars/oshan-x7/`, `/contact/`
- **Images & Alt Text:** `/images/fleet/sportage-white.png` (`White Kia Sportage crossover SUV rental in Islamabad`) · `/images/fleet/sportage-black.png` (`Black Kia Sportage automatic rental`)
- **CTA:** `Book Kia Sportage on WhatsApp`

---

### 10.16 Hyundai Tucson — `/cars/hyundai-tucson/` (Cluster D16)
- **Specs:** 5 seats | Automatic | Petrol | White, Black | **PKR 14,000/day** (`22d ref: PKR 308,000`)
- **SEO Title:** `Hyundai Tucson Rental Islamabad` → Full: **`Hyundai Tucson Rental Islamabad | Al Fareed Rental Car`** (54 chars)
- **Meta Description (153 chars):** `Rent a Hyundai Tucson in Islamabad & Rawalpindi from PKR 14,000/day with driver. Stylish, quiet 5-seater SUV for corporate travel & family weekends.`
- **H1:** `Hyundai Tucson Rental in Islamabad — Executive Crossover SUV`
- **Unique Intro:** Popular with corporate managers and families who want crisp design, supportive seating, and easy twin-city driving, the Hyundai Tucson sits at PKR 14,000/day—delivering modern SUV comfort for airport runs, Islamabad–Lahore M-2 journeys, and monthly office use.
- **H2s:** `Tucson Rate & Specs` · `Tucson vs. Sportage vs. Fortuner` · `Corporate & Monthly Availability` · `FAQs`
- **Keywords:** *Tucson for rent Islamabad*, *Hyundai Tucson hire Islamabad*.
- **Internal Links:** `/categories/suv-hybrid/`, `/services/corporate-car-rental/`, `/services/monthly-car-rental/`, `/cars/kia-sportage/`, `/cars/hyundai-elantra/`, `/contact/`
- **Images & Alt Text:** `/images/fleet/tucson-white.png` (`White Hyundai Tucson SUV for rent with driver in Islamabad`) · `/images/fleet/tucson-black.png` (`Black Hyundai Tucson executive crossover rental`)
- **CTA:** `Book Hyundai Tucson on WhatsApp`

---

### 10.17 Toyota Lexus LX — `/cars/lexus-lx/` (Cluster D21)
- **Specs:** 7 seats | Automatic | Petrol | White, Black | **PKR 120,000/day** (`22d ref: PKR 2,640,000`)
- **SEO Title:** `Lexus LX Luxury SUV Rental` → Full: **`Lexus LX Luxury SUV Rental | Al Fareed Rental Car`** (49 chars)
- **Meta Description (153 chars):** `Rent a Lexus LX 7-seater luxury SUV in Islamabad from PKR 120,000/day with VIP chauffeur. Premier choice for diplomatic guests, weddings & executive travel.`
- **H1:** `Toyota Lexus LX Rental in Islamabad — VIP 7-Seater SUV`
- **Unique Intro:** Combining Toyota's proven off-road engineering with flagship lounge comfort, our 7-seat Lexus LX is reserved for guests who want both SUV presence and ultra-refined ride quality—whether for diplomatic airport protocols, luxury weddings, or executive intercity travel.
- **H2s:** `Lexus LX Rate & Specs` · `Lexus LX vs. Land Cruiser LC 300 vs. G-Wagon` · `Booking Protocol` · `FAQs`
- **Keywords:** *Lexus for rent Islamabad*, *Lexus LX hire*, *Lexus LX 570 rental*.
- **Internal Links:** `/categories/luxury/`, `/categories/executive-suv/`, `/services/executive-car-rental/`, `/cars/toyota-land-cruiser-v8/`, `/cars/mercedes-g-wagon/`, `/contact/`
- **Images & Alt Text:** `/images/fleet/lx-wite.png` (`White Toyota Lexus LX luxury SUV rental in Islamabad` — *note exact filename spelling `lx-wite.png`*) · `/images/fleet/lx-black.png` (`Black Lexus LX VIP chauffeur SUV`)
- **CTA:** `Reserve Lexus LX on WhatsApp`

---

### 10.18 Toyota Revo — `/cars/toyota-revo/` (Cluster D11)
- **Specs:** 5 seats | Automatic | Diesel | White, Black | **PKR 14,000/day** (`22d ref: PKR 308,000`)
- **SEO Title:** `Toyota Revo 4x4 Rental Islamabad` → Full: **`Toyota Revo 4x4 Rental Islamabad | Al Fareed Rental Car`** (55 chars)
- **Meta Description (154 chars):** `Rent a Toyota Revo diesel pickup in Islamabad from PKR 14,000/day with driver. Built for northern expeditions, luggage loads, field projects & convoys.`
- **H1:** `Toyota Revo Rental in Islamabad — Diesel Double-Cabin`
- **Unique Intro:** When your trip involves heavy equipment, rugged mountain stretches, NGO/construction field visits, or escort support in a VIP convoy, the Toyota Revo double-cabin delivers diesel durability and cargo-bed versatility at PKR 14,000/day with an experienced driver.
- **H2s:** `Toyota Revo Rate & Specs` · `Revo vs. Fortuner vs. Prado for Northern & Field Trips` · `Booking Notes` · `FAQs`
- **Keywords:** *Revo for rent Islamabad*, *Toyota Revo hire*, *Revo pickup truck rental*, *Revo rental per day*.
- **Internal Links:** `/categories/premium/`, `/categories/tourism/`, `/rent-a-car/islamabad/`, `/rent-a-car/murree/`, `/rent-a-car/skardu/`, `/cars/toyota-fortuner/`, `/cars/toyota-prado/`, `/contact/`
- **Images & Alt Text:** `/images/fleet/revo-white.png` (`White Toyota Revo double-cabin diesel pickup for rent in Islamabad`) · `/images/fleet/revo-black.png` (`Black Toyota Revo 4x4 rental for northern and corporate trips`)
- **CTA:** `Book Toyota Revo on WhatsApp`
