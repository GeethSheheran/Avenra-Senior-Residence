export type CareService = {
  id: string;
  title: string;
  description: string;
  image: string;
};

// Illustrative Unsplash photography; sources are in public/images/services/credits.json.
export const careServices = [
  {
    id: "residential-care",
    title: "Long-term care",
    description: "Comfortable accommodation and personalized daily care for seniors who require ongoing assistance.",
    image: "/images/services/community.jpg",
  },
  {
    id: "nursing-personal-care",
    title: "24-hour nursing",
    description: "Round-the-clock nursing support, health monitoring and assistance with daily living activities.",
    image: "/images/services/nursing.jpg",
  },
  {
    id: "rehabilitation-physiotherapy",
    title: "Rehabilitation & movement",
    description: "Personalized rehabilitation programs to improve mobility, physical strength, independence and overall well-being.",
    image: "/images/services/movement.jpg",
  },
  {
    id: "post-hospitalization-care",
    title: "Recovery after hospital",
    description: "Supportive care for individuals recovering from surgery, illness, injuries or extended hospital stays.",
    image: "/images/services/recovery.jpg",
  },
  {
    id: "bedridden-patient-care",
    title: "Bedside care",
    description: "Specialized assistance with personal hygiene, feeding, positioning, comfort and pressure sore prevention.",
    image: "/images/services/comfort.jpg",
  },
  {
    id: "memory-care",
    title: "Memory care",
    description: "Compassionate and personalized support for individuals experiencing memory loss and cognitive difficulties.",
    image: "/images/services/memories.jpg",
  },
  {
    id: "respite-care",
    title: "Short stays & respite",
    description: "Temporary residential care that provides family caregivers with peace of mind and an opportunity to rest.",
    image: "/images/services/companionship.jpg",
  },
  {
    id: "medication-management",
    title: "Medication support",
    description: "Assistance with prescribed medications and routine health monitoring under appropriate professional supervision.",
    image: "/images/services/medication.jpg",
  },
  {
    id: "nutrition-meals",
    title: "Meals made for you",
    description: "Fresh, nutritious meals prepared according to individual dietary needs and health requirements.",
    image: "/images/services/nutrition.jpg",
  },
  {
    id: "recreation-social-activities",
    title: "Activities & companionship",
    description: "Reading, gardening, gentle exercises, music and social activities to promote emotional and mental well-being.",
    image: "/images/services/activities.jpg",
  },
  {
    id: "spiritual-emotional-wellbeing",
    title: "Peace of mind",
    description: "A peaceful and supportive environment for prayer, meditation, relaxation and companionship.",
    image: "/images/services/garden.jpg",
  },
  {
    id: "accommodation-housekeeping",
    title: "A comfortable home",
    description: "Comfortable living spaces, regular housekeeping, laundry services and a clean, welcoming environment.",
    image: "/images/services/bedroom.jpg",
  },
] as const satisfies readonly CareService[];

export type ServiceId = (typeof careServices)[number]["id"];
export const serviceHref = (id: string) => `/services/${id}`;
