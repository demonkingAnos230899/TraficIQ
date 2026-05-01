export const COUNTRIES = [
  { code: "IN", name: "India", flag: "🇮🇳", primary: true },
  { code: "UAE", name: "United Arab Emirates", flag: "🇦🇪", primary: false },
  { code: "US", name: "United States", flag: "🇺🇸", primary: false },
  { code: "UK", name: "United Kingdom", flag: "🇬🇧", primary: false },
];

export const STATES: Record<string, Array<{ code: string; name: string; countryCode: string }>> = {
  IN: [
    { code: "MH", name: "Maharashtra", countryCode: "IN" },
    { code: "DL", name: "Delhi", countryCode: "IN" },
    { code: "KA", name: "Karnataka", countryCode: "IN" },
    { code: "TN", name: "Tamil Nadu", countryCode: "IN" },
    { code: "GJ", name: "Gujarat", countryCode: "IN" },
    { code: "RJ", name: "Rajasthan", countryCode: "IN" },
    { code: "UP", name: "Uttar Pradesh", countryCode: "IN" },
    { code: "WB", name: "West Bengal", countryCode: "IN" },
    { code: "KL", name: "Kerala", countryCode: "IN" },
    { code: "TS", name: "Telangana", countryCode: "IN" },
    { code: "AP", name: "Andhra Pradesh", countryCode: "IN" },
    { code: "PB", name: "Punjab", countryCode: "IN" },
    { code: "HR", name: "Haryana", countryCode: "IN" },
    { code: "MP", name: "Madhya Pradesh", countryCode: "IN" },
    { code: "OD", name: "Odisha", countryCode: "IN" },
  ],
  UAE: [
    { code: "DXB", name: "Dubai", countryCode: "UAE" },
    { code: "AUH", name: "Abu Dhabi", countryCode: "UAE" },
    { code: "SHJ", name: "Sharjah", countryCode: "UAE" },
    { code: "AJM", name: "Ajman", countryCode: "UAE" },
  ],
  US: [
    { code: "CA", name: "California", countryCode: "US" },
    { code: "TX", name: "Texas", countryCode: "US" },
    { code: "NY", name: "New York", countryCode: "US" },
    { code: "FL", name: "Florida", countryCode: "US" },
    { code: "IL", name: "Illinois", countryCode: "US" },
  ],
  UK: [
    { code: "ENG", name: "England", countryCode: "UK" },
    { code: "SCT", name: "Scotland", countryCode: "UK" },
    { code: "WLS", name: "Wales", countryCode: "UK" },
    { code: "NIR", name: "Northern Ireland", countryCode: "UK" },
  ],
};

export const CITIES: Record<string, Array<{ code: string; name: string; stateCode: string }>> = {
  MH: [
    { code: "MUM", name: "Mumbai", stateCode: "MH" },
    { code: "PUN", name: "Pune", stateCode: "MH" },
    { code: "NGP", name: "Nagpur", stateCode: "MH" },
    { code: "NAS", name: "Nashik", stateCode: "MH" },
  ],
  DL: [
    { code: "NDL", name: "New Delhi", stateCode: "DL" },
    { code: "GGN", name: "Gurgaon", stateCode: "DL" },
    { code: "NOI", name: "Noida", stateCode: "DL" },
  ],
  KA: [
    { code: "BLR", name: "Bengaluru", stateCode: "KA" },
    { code: "MYS", name: "Mysuru", stateCode: "KA" },
    { code: "HBL", name: "Hubballi", stateCode: "KA" },
  ],
  TN: [
    { code: "CHN", name: "Chennai", stateCode: "TN" },
    { code: "COI", name: "Coimbatore", stateCode: "TN" },
    { code: "MDU", name: "Madurai", stateCode: "TN" },
  ],
  GJ: [
    { code: "AMD", name: "Ahmedabad", stateCode: "GJ" },
    { code: "SRT", name: "Surat", stateCode: "GJ" },
    { code: "BRD", name: "Baroda (Vadodara)", stateCode: "GJ" },
  ],
  DXB: [{ code: "DXB_C", name: "Dubai City", stateCode: "DXB" }],
  AUH: [{ code: "AUH_C", name: "Abu Dhabi City", stateCode: "AUH" }],
  CA: [
    { code: "LAX", name: "Los Angeles", stateCode: "CA" },
    { code: "SFO", name: "San Francisco", stateCode: "CA" },
    { code: "SDQ", name: "San Diego", stateCode: "CA" },
  ],
  NY: [
    { code: "NYC", name: "New York City", stateCode: "NY" },
    { code: "BUF", name: "Buffalo", stateCode: "NY" },
  ],
  ENG: [
    { code: "LDN", name: "London", stateCode: "ENG" },
    { code: "MAN", name: "Manchester", stateCode: "ENG" },
    { code: "BHM", name: "Birmingham", stateCode: "ENG" },
  ],
};

export type Severity = "minor" | "moderate" | "serious";
export type LayerType = "national" | "state" | "local";

export interface TrafficLaw {
  id: string;
  category: string;
  title: string;
  description: string;
  section: string;
  severity: Severity;
  minFine: number;
  maxFine: number;
  currency: string;
  pointsDeducted?: number;
  imprisonmentMonths?: number;
  source: string;
  layerType: LayerType;
}

const INDIA_NATIONAL_LAWS: TrafficLaw[] = [
  {
    id: "IN-001",
    category: "Speed",
    title: "Speeding",
    description: "Driving a vehicle at a speed exceeding the prescribed limit on any road.",
    section: "Section 112 & 183, Motor Vehicles Act 2019",
    severity: "moderate",
    minFine: 1000,
    maxFine: 2000,
    currency: "INR",
    pointsDeducted: 2,
    imprisonmentMonths: 0,
    source: "Motor Vehicles (Amendment) Act 2019",
    layerType: "national",
  },
  {
    id: "IN-002",
    category: "Drunk Driving",
    title: "Drunk Driving / DUI",
    description: "Driving under the influence of alcohol with blood alcohol content exceeding 30mg per 100ml of blood.",
    section: "Section 185, Motor Vehicles Act 2019",
    severity: "serious",
    minFine: 10000,
    maxFine: 15000,
    currency: "INR",
    pointsDeducted: 4,
    imprisonmentMonths: 6,
    source: "Motor Vehicles (Amendment) Act 2019",
    layerType: "national",
  },
  {
    id: "IN-003",
    category: "Safety",
    title: "Not Wearing Helmet (Two-Wheeler)",
    description: "Riding a two-wheeler without wearing a protective helmet as prescribed under the Act.",
    section: "Section 129 & 194D, Motor Vehicles Act 2019",
    severity: "moderate",
    minFine: 1000,
    maxFine: 1000,
    currency: "INR",
    pointsDeducted: 1,
    imprisonmentMonths: 0,
    source: "Motor Vehicles (Amendment) Act 2019",
    layerType: "national",
  },
  {
    id: "IN-004",
    category: "Safety",
    title: "Not Wearing Seat Belt",
    description: "Driving a motor vehicle or sitting in a motor vehicle without wearing a seat belt.",
    section: "Section 194B, Motor Vehicles Act 2019",
    severity: "minor",
    minFine: 1000,
    maxFine: 1000,
    currency: "INR",
    pointsDeducted: 1,
    imprisonmentMonths: 0,
    source: "Motor Vehicles (Amendment) Act 2019",
    layerType: "national",
  },
  {
    id: "IN-005",
    category: "Traffic Signals",
    title: "Jumping Red Light",
    description: "Driving through a red traffic signal without stopping at the designated line.",
    section: "Section 177, Motor Vehicles Act 2019",
    severity: "serious",
    minFine: 5000,
    maxFine: 10000,
    currency: "INR",
    pointsDeducted: 2,
    imprisonmentMonths: 0,
    source: "Motor Vehicles (Amendment) Act 2019",
    layerType: "national",
  },
  {
    id: "IN-006",
    category: "Documentation",
    title: "Driving Without Valid License",
    description: "Operating a motor vehicle on a public road without holding a valid driving license.",
    section: "Section 3 & 181, Motor Vehicles Act 2019",
    severity: "serious",
    minFine: 5000,
    maxFine: 10000,
    currency: "INR",
    pointsDeducted: 0,
    imprisonmentMonths: 3,
    source: "Motor Vehicles (Amendment) Act 2019",
    layerType: "national",
  },
  {
    id: "IN-007",
    category: "Documentation",
    title: "Driving Without Vehicle Insurance",
    description: "Driving a motor vehicle that does not have valid third-party insurance coverage.",
    section: "Section 146 & 196, Motor Vehicles Act 2019",
    severity: "serious",
    minFine: 2000,
    maxFine: 4000,
    currency: "INR",
    pointsDeducted: 0,
    imprisonmentMonths: 3,
    source: "Motor Vehicles (Amendment) Act 2019",
    layerType: "national",
  },
  {
    id: "IN-008",
    category: "Mobile Phone",
    title: "Using Mobile Phone While Driving",
    description: "Using a handheld mobile phone or device while operating a motor vehicle.",
    section: "Section 184(e), Motor Vehicles Act 2019",
    severity: "moderate",
    minFine: 1000,
    maxFine: 5000,
    currency: "INR",
    pointsDeducted: 2,
    imprisonmentMonths: 0,
    source: "Motor Vehicles (Amendment) Act 2019",
    layerType: "national",
  },
  {
    id: "IN-009",
    category: "Lane Discipline",
    title: "Wrong-Side Driving",
    description: "Driving on the wrong side of the road or in the opposite direction to traffic flow.",
    section: "Section 184, Motor Vehicles Act 2019",
    severity: "serious",
    minFine: 5000,
    maxFine: 10000,
    currency: "INR",
    pointsDeducted: 3,
    imprisonmentMonths: 0,
    source: "Motor Vehicles (Amendment) Act 2019",
    layerType: "national",
  },
  {
    id: "IN-010",
    category: "Overloading",
    title: "Overloading Passengers",
    description: "Carrying passengers in excess of the registered seating capacity of the vehicle.",
    section: "Section 66 & 194A, Motor Vehicles Act 2019",
    severity: "moderate",
    minFine: 1000,
    maxFine: 2000,
    currency: "INR",
    pointsDeducted: 0,
    imprisonmentMonths: 0,
    source: "Motor Vehicles (Amendment) Act 2019",
    layerType: "national",
  },
  {
    id: "IN-011",
    category: "Emission",
    title: "Driving Polluting Vehicle",
    description: "Operating a vehicle that emits pollutants exceeding the prescribed standards under Environment Protection Act.",
    section: "Section 190(2), Motor Vehicles Act 2019",
    severity: "minor",
    minFine: 1000,
    maxFine: 10000,
    currency: "INR",
    pointsDeducted: 0,
    imprisonmentMonths: 0,
    source: "Motor Vehicles (Amendment) Act 2019 & Environment Protection Act",
    layerType: "national",
  },
  {
    id: "IN-012",
    category: "Racing",
    title: "Motor Racing / Stunts on Public Road",
    description: "Racing, driving in a manner to cause danger, or performing stunts on a public road.",
    section: "Section 189, Motor Vehicles Act 2019",
    severity: "serious",
    minFine: 5000,
    maxFine: 10000,
    currency: "INR",
    pointsDeducted: 4,
    imprisonmentMonths: 12,
    source: "Motor Vehicles (Amendment) Act 2019",
    layerType: "national",
  },
  {
    id: "IN-013",
    category: "Parking",
    title: "Illegal / No Parking Zone Violation",
    description: "Parking a vehicle in a prohibited area, no-parking zone, or blocking traffic.",
    section: "Section 177, Motor Vehicles Act 2019",
    severity: "minor",
    minFine: 500,
    maxFine: 1000,
    currency: "INR",
    pointsDeducted: 0,
    imprisonmentMonths: 0,
    source: "Motor Vehicles (Amendment) Act 2019",
    layerType: "national",
  },
  {
    id: "IN-014",
    category: "Safety",
    title: "Not Giving Way to Emergency Vehicle",
    description: "Failing to give way to an ambulance, fire engine, or police vehicle displaying emergency signals.",
    section: "Section 194E, Motor Vehicles Act 2019",
    severity: "moderate",
    minFine: 10000,
    maxFine: 10000,
    currency: "INR",
    pointsDeducted: 2,
    imprisonmentMonths: 0,
    source: "Motor Vehicles (Amendment) Act 2019",
    layerType: "national",
  },
  {
    id: "IN-015",
    category: "Documentation",
    title: "No Pollution Under Control (PUC) Certificate",
    description: "Operating a vehicle without a valid Pollution Under Control certificate.",
    section: "Section 190(2), Motor Vehicles Act 2019",
    severity: "minor",
    minFine: 1000,
    maxFine: 10000,
    currency: "INR",
    pointsDeducted: 0,
    imprisonmentMonths: 6,
    source: "Motor Vehicles (Amendment) Act 2019",
    layerType: "national",
  },
];

const MH_STATE_LAWS: TrafficLaw[] = [
  {
    id: "MH-001",
    category: "Speed",
    title: "Speeding in Mumbai City Limits",
    description: "Driving above 50 km/h on municipal roads within Mumbai city limits.",
    section: "Section 112, MV Act 2019 + Mumbai Traffic Police SOP",
    severity: "moderate",
    minFine: 2000,
    maxFine: 4000,
    currency: "INR",
    pointsDeducted: 2,
    source: "Maharashtra Motor Vehicles Rules + Mumbai Traffic Police",
    layerType: "state",
  },
  {
    id: "MH-002",
    category: "Lane Discipline",
    title: "Dangerous Driving on Mumbai-Pune Expressway",
    description: "Driving dangerously on the Mumbai-Pune Expressway including tailgating, abrupt lane changes.",
    section: "Section 184, MV Act 2019 + MSRDC Rules",
    severity: "serious",
    minFine: 5000,
    maxFine: 10000,
    currency: "INR",
    pointsDeducted: 3,
    source: "Maharashtra State Road Development Corporation Rules",
    layerType: "state",
  },
  {
    id: "MH-003",
    category: "Parking",
    title: "No-Parking Zone in Mumbai — Vehicle Towing",
    description: "Vehicle parked in no-parking zone in Mumbai is towed; owner must pay towing + parking challan.",
    section: "Section 177, MV Act 2019 + MCGM Bylaws",
    severity: "minor",
    minFine: 1050,
    maxFine: 2000,
    currency: "INR",
    pointsDeducted: 0,
    source: "Mumbai Traffic Police + MCGM Bylaws",
    layerType: "local",
  },
];

const DL_STATE_LAWS: TrafficLaw[] = [
  {
    id: "DL-001",
    category: "Speed",
    title: "Speeding in Delhi School Zones",
    description: "Driving above 25 km/h in designated school zones in Delhi during school hours (7AM-2PM).",
    section: "Section 112, MV Act 2019 + Delhi Traffic Police Order",
    severity: "serious",
    minFine: 2000,
    maxFine: 5000,
    currency: "INR",
    pointsDeducted: 3,
    source: "Delhi Traffic Police Standing Orders",
    layerType: "state",
  },
  {
    id: "DL-002",
    category: "Pollution",
    title: "Odd-Even Traffic Rule (During Emergencies)",
    description: "Driving a private car on odd/even dates based on vehicle registration number during declared pollution emergencies.",
    section: "GRAP Rules + Delhi Motor Vehicles Order",
    severity: "moderate",
    minFine: 20000,
    maxFine: 20000,
    currency: "INR",
    pointsDeducted: 0,
    source: "CAQM Graded Response Action Plan (GRAP)",
    layerType: "state",
  },
];

const GJ_STATE_LAWS: TrafficLaw[] = [
  {
    id: "GJ-001",
    category: "Compounding",
    title: "Vehicle Compounding in Gujarat",
    description: "Police may compound (impound) vehicles for serious traffic violations including drunk driving. Owner must pay compound fee plus fine.",
    section: "Section 206, Motor Vehicles Act 2019",
    severity: "serious",
    minFine: 5000,
    maxFine: 20000,
    currency: "INR",
    pointsDeducted: 4,
    imprisonmentMonths: 6,
    source: "Gujarat Motor Vehicles Rules",
    layerType: "state",
  },
];

const UAE_LAWS: TrafficLaw[] = [
  {
    id: "UAE-001",
    category: "Speed",
    title: "Speeding",
    description: "Exceeding the speed limit set for the road. UAE uses fixed and mobile radar systems extensively.",
    section: "Article 49, Federal Traffic Law No. 21 of 1995",
    severity: "moderate",
    minFine: 300,
    maxFine: 3000,
    currency: "AED",
    pointsDeducted: 4,
    source: "UAE Federal Traffic Law No. 21 of 1995 (amended)",
    layerType: "national",
  },
  {
    id: "UAE-002",
    category: "Safety",
    title: "Not Wearing Seat Belt",
    description: "Driver or passenger not wearing a seat belt. UAE has zero tolerance policy.",
    section: "Article 51, UAE Federal Traffic Law",
    severity: "minor",
    minFine: 400,
    maxFine: 400,
    currency: "AED",
    pointsDeducted: 4,
    source: "UAE Federal Traffic Law No. 21 of 1995",
    layerType: "national",
  },
  {
    id: "UAE-003",
    category: "Drunk Driving",
    title: "Driving Under Influence of Alcohol",
    description: "Any detectable amount of alcohol in blood is prohibited. UAE has zero-tolerance BAC policy.",
    section: "Article 49(1), UAE Federal Traffic Law",
    severity: "serious",
    minFine: 20000,
    maxFine: 20000,
    currency: "AED",
    pointsDeducted: 24,
    imprisonmentMonths: 24,
    source: "UAE Federal Traffic Law + UAE Penal Code",
    layerType: "national",
  },
  {
    id: "UAE-004",
    category: "Mobile Phone",
    title: "Using Mobile Phone While Driving",
    description: "Using a handheld device while driving, including talking, texting, or browsing.",
    section: "Article 54, UAE Federal Traffic Law",
    severity: "moderate",
    minFine: 800,
    maxFine: 800,
    currency: "AED",
    pointsDeducted: 4,
    source: "UAE Federal Traffic Law",
    layerType: "national",
  },
  {
    id: "UAE-005",
    category: "Tailgating",
    title: "Tailgating (Following Too Closely)",
    description: "Driving too close behind another vehicle, not maintaining safe following distance.",
    section: "Article 69, UAE Federal Traffic Law",
    severity: "serious",
    minFine: 1000,
    maxFine: 1000,
    currency: "AED",
    pointsDeducted: 6,
    source: "UAE Federal Traffic Law",
    layerType: "national",
  },
];

const US_LAWS: TrafficLaw[] = [
  {
    id: "US-001",
    category: "Speed",
    title: "Speeding",
    description: "Driving above the posted speed limit. Fines vary significantly by state and how much over the limit you are.",
    section: "State Vehicle Code (varies by state)",
    severity: "moderate",
    minFine: 100,
    maxFine: 500,
    currency: "USD",
    pointsDeducted: 2,
    source: "Uniform Vehicle Code + State Motor Vehicle Laws",
    layerType: "national",
  },
  {
    id: "US-002",
    category: "Drunk Driving",
    title: "DUI — Driving Under the Influence",
    description: "Driving with a BAC of 0.08% or higher. Commercial drivers 0.04%. Under 21: 0.00-0.02%.",
    section: "State DUI Statutes (e.g., CA Vehicle Code 23152)",
    severity: "serious",
    minFine: 500,
    maxFine: 5000,
    currency: "USD",
    pointsDeducted: 6,
    imprisonmentMonths: 6,
    source: "State DUI Laws (All 50 States)",
    layerType: "national",
  },
  {
    id: "US-003",
    category: "Safety",
    title: "Not Wearing Seat Belt",
    description: "Failure to wear a seat belt as required by state law. Most states require all occupants to be belted.",
    section: "State Safety Belt Laws",
    severity: "minor",
    minFine: 25,
    maxFine: 200,
    currency: "USD",
    pointsDeducted: 0,
    source: "National Highway Traffic Safety Administration (NHTSA)",
    layerType: "national",
  },
  {
    id: "US-004",
    category: "Traffic Signals",
    title: "Running a Red Light",
    description: "Proceeding through a red traffic signal. Many intersections have automated enforcement cameras.",
    section: "State Traffic Code",
    severity: "serious",
    minFine: 200,
    maxFine: 500,
    currency: "USD",
    pointsDeducted: 3,
    source: "State Motor Vehicle Code",
    layerType: "national",
  },
];

const UK_LAWS: TrafficLaw[] = [
  {
    id: "UK-001",
    category: "Speed",
    title: "Speeding",
    description: "Exceeding the national speed limit (70mph motorway, 60mph single carriageway, 30mph built-up area).",
    section: "Road Traffic Regulation Act 1984, Section 89",
    severity: "moderate",
    minFine: 100,
    maxFine: 1000,
    currency: "GBP",
    pointsDeducted: 3,
    source: "Road Traffic Regulation Act 1984",
    layerType: "national",
  },
  {
    id: "UK-002",
    category: "Drunk Driving",
    title: "Drink Driving",
    description: "Driving with more than 80mg of alcohol per 100ml of blood in England, Wales, and Northern Ireland. Scotland: 50mg/100ml.",
    section: "Road Traffic Act 1988, Section 5",
    severity: "serious",
    minFine: 2500,
    maxFine: 5000,
    currency: "GBP",
    pointsDeducted: 11,
    imprisonmentMonths: 6,
    source: "Road Traffic Act 1988",
    layerType: "national",
  },
  {
    id: "UK-003",
    category: "Mobile Phone",
    title: "Using Mobile Phone While Driving",
    description: "Using a handheld mobile phone or device while driving. Since 2022, holding and using a device is illegal even if not making a call.",
    section: "Road Traffic Act 1988 + Motor Vehicles (Offences) Regulations 2022",
    severity: "serious",
    minFine: 200,
    maxFine: 1000,
    currency: "GBP",
    pointsDeducted: 6,
    source: "Road Traffic Act 1988 (amended 2022)",
    layerType: "national",
  },
  {
    id: "UK-004",
    category: "Documentation",
    title: "No Insurance",
    description: "Driving without a valid motor insurance policy. Police can seize and destroy the vehicle.",
    section: "Road Traffic Act 1988, Section 143",
    severity: "serious",
    minFine: 300,
    maxFine: 5000,
    currency: "GBP",
    pointsDeducted: 6,
    source: "Road Traffic Act 1988",
    layerType: "national",
  },
];

export const LAWS_DB: Record<string, TrafficLaw[]> = {
  IN: INDIA_NATIONAL_LAWS,
  "IN-MH": [...INDIA_NATIONAL_LAWS, ...MH_STATE_LAWS],
  "IN-DL": [...INDIA_NATIONAL_LAWS, ...DL_STATE_LAWS],
  "IN-GJ": [...INDIA_NATIONAL_LAWS, ...GJ_STATE_LAWS],
  UAE: UAE_LAWS,
  US: US_LAWS,
  UK: UK_LAWS,
};

export const VIOLATION_TYPES = [
  { code: "SPEEDING", name: "Speeding", category: "Speed", severity: "moderate" as Severity },
  { code: "RED_LIGHT", name: "Jumping Red Light", category: "Traffic Signals", severity: "serious" as Severity },
  { code: "DRUNK_DRIVING", name: "Drunk Driving / DUI", category: "Drunk Driving", severity: "serious" as Severity },
  { code: "NO_HELMET", name: "Not Wearing Helmet (Two-Wheeler)", category: "Safety", severity: "moderate" as Severity },
  { code: "NO_SEATBELT", name: "Not Wearing Seat Belt", category: "Safety", severity: "minor" as Severity },
  { code: "NO_LICENSE", name: "Driving Without Valid License", category: "Documentation", severity: "serious" as Severity },
  { code: "NO_INSURANCE", name: "Driving Without Insurance", category: "Documentation", severity: "serious" as Severity },
  { code: "MOBILE_PHONE", name: "Using Mobile Phone While Driving", category: "Mobile Phone", severity: "moderate" as Severity },
  { code: "WRONG_SIDE", name: "Wrong-Side Driving", category: "Lane Discipline", severity: "serious" as Severity },
  { code: "OVERLOADING", name: "Overloading Passengers", category: "Overloading", severity: "moderate" as Severity },
  { code: "NO_PUC", name: "No PUC Certificate", category: "Documentation", severity: "minor" as Severity },
  { code: "ILLEGAL_PARKING", name: "Illegal Parking", category: "Parking", severity: "minor" as Severity },
  { code: "NO_EMERGENCY_WAY", name: "Not Giving Way to Emergency Vehicle", category: "Safety", severity: "moderate" as Severity },
  { code: "RACING", name: "Racing / Stunts on Public Road", category: "Racing", severity: "serious" as Severity },
  { code: "TAILGATING", name: "Tailgating", category: "Lane Discipline", severity: "moderate" as Severity },
];

export const JURISDICTION_METADATA: Record<string, { primaryAct: string }> = {
  IN: { primaryAct: "Motor Vehicles (Amendment) Act 2019" },
  UAE: { primaryAct: "Federal Traffic Law No. 21 of 1995 (amended)" },
  US: { primaryAct: "Uniform Vehicle Code + State Motor Vehicle Laws" },
  UK: { primaryAct: "Road Traffic Act 1988 (as amended)" },
};

export function getLawsForJurisdiction(
  countryCode: string,
  stateCode?: string,
  cityCode?: string,
  category?: string
): TrafficLaw[] {
  const key = stateCode ? `${countryCode}-${stateCode}` : countryCode;
  let laws = LAWS_DB[key] ?? LAWS_DB[countryCode] ?? [];
  if (category) {
    laws = laws.filter((l) => l.category.toLowerCase() === category.toLowerCase());
  }
  return laws;
}

export function getChallanForViolation(
  violationCode: string,
  vehicleType: string,
  countryCode: string,
  stateCode?: string,
  isRepeatOffense = false
): {
  violationTitle: string;
  fineAmount: number;
  currency: string;
  pointsDeducted: number;
  imprisonmentMonths: number;
  legalProcedure: string;
  section: string;
  paymentMethods: string[];
  severity: Severity;
  notes: string;
} | null {
  const laws = getLawsForJurisdiction(countryCode, stateCode);
  const violationType = VIOLATION_TYPES.find((v) => v.code === violationCode);
  if (!violationType) return null;

  const matchedLaw = laws.find(
    (l) => l.category === violationType.category
  );

  if (!matchedLaw) {
    return {
      violationTitle: violationType.name,
      fineAmount: 500,
      currency: countryCode === "IN" ? "INR" : countryCode === "UAE" ? "AED" : countryCode === "UK" ? "GBP" : "USD",
      pointsDeducted: 0,
      imprisonmentMonths: 0,
      legalProcedure: "Pay the challan online at parivahan.gov.in or at the nearest police station.",
      section: "General Traffic Rules",
      paymentMethods: ["Online — parivahan.gov.in", "Police Station Counter", "Traffic Police App"],
      severity: violationType.severity,
      notes: "Fine may vary by jurisdiction.",
    };
  }

  let fine = matchedLaw.minFine;
  if (vehicleType === "commercial") fine = Math.round(fine * 1.5);
  if (isRepeatOffense) fine = fine * 2;

  const procedureMap: Record<string, string> = {
    IN: "Pay online at parivahan.gov.in or e-challan portal. Alternatively, visit the nearest traffic police station. Non-payment may result in vehicle registration block.",
    UAE: "Pay fine within 60 days at any traffic department, RTA website, or Salik portal. Accumulating 24+ black points results in driving ban.",
    US: "Pay online through the issuing court's website or by mail. You may contest the ticket in traffic court. Non-payment may lead to license suspension.",
    UK: "Pay Fixed Penalty Notice within 28 days online or by post. You may choose to attend court to contest. Non-payment increases fine to full court penalty.",
  };

  const paymentMap: Record<string, string[]> = {
    IN: ["Online — parivahan.gov.in / e-challan", "Traffic Police App", "Police Station Counter", "Banks (select)"],
    UAE: ["RTA Website", "Dubai Police App", "Traffic Dept Counter", "Self-service kiosks"],
    US: ["Court website", "By mail (money order/check)", "In-person at court", "Traffic school (some states)"],
    UK: ["GOV.UK payment portal", "By post", "Court appearance", "Speed awareness course (some cases)"],
  };

  return {
    violationTitle: matchedLaw.title,
    fineAmount: fine,
    currency: matchedLaw.currency,
    pointsDeducted: matchedLaw.pointsDeducted ?? 0,
    imprisonmentMonths: matchedLaw.imprisonmentMonths ?? 0,
    legalProcedure: procedureMap[countryCode] ?? "Contact local traffic authority.",
    section: matchedLaw.section,
    paymentMethods: paymentMap[countryCode] ?? ["Local traffic authority"],
    severity: matchedLaw.severity,
    notes: isRepeatOffense
      ? "Repeat offense — fine doubled as per law. License suspension possible."
      : vehicleType === "commercial"
      ? "Commercial vehicle rate applied (1.5x standard fine)."
      : "",
  };
}
