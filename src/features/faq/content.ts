import { careServices } from "@/features/services/content";

export const faqs = [
  { image: "/images/services/companionship.jpg", imageAlt: "Older adults sharing a warm moment together", question: "What care is available at Avenra?", answer: "Our services include long-term residential care, 24-hour nursing, rehabilitation, recovery after hospital, memory care, and short stays. Support is shaped around each person’s daily needs.", keywords: /care|service|support|offer/i },
  { image: "/images/services/bedroom.jpg", imageAlt: "A comfortable bedroom for a short stay", question: "Can I arrange a short stay?", answer: "Short stays and respite care provide temporary residential support and give family caregivers time to rest. Speak with our team about your preferred dates and care needs.", keywords: /short|respite|temporary|stay/i },
  { image: "/images/services/activities.jpg", imageAlt: "Shared activities and companionship", question: "What is everyday life like?", answer: "There is room for conversation, reading, gardening, gentle movement, and shared activities, alongside time to relax. Personal routines and interests are an important part of feeling at home.", keywords: /daily|everyday|activit|garden|life/i },
  { image: "/images/services/nutrition.jpg", imageAlt: "Fresh meals prepared for residents", question: "Are meals and housekeeping included in your services?", answer: "Our services cover nutritious meals tailored to dietary needs, housekeeping, and laundry. Our team can discuss the details of a care arrangement with you.", keywords: /meal|food|diet|nutrition|housekeep|laundry/i },
  { image: "/images/services/recovery.jpg", imageAlt: "Support during recovery", question: "Can you help after a hospital stay?", answer: "Avenra offers recovery support after surgery, illness, or a hospital stay, as well as rehabilitation and movement services. Contact our team to discuss the support that may be suitable.", keywords: /hospital|recover|surgery|rehab|movement/i },
  { image: "/images/services/community.jpg", imageAlt: "A welcoming senior living community", question: "How do I find out about fees and availability?", answer: "Fees and availability need to be confirmed with the Avenra team. You can prepare an enquiry on our contact page with the type of care you are interested in.", keywords: /price|fee|cost|availab|room|book|visit|contact/i },
];

export const demoQuestions = ["Can I arrange a short stay?", "What is everyday life like?", "How do I find out about fees and availability?"];
export const welcomeMessage = "Hello, welcome to Avenra. Ask me about our care services or everyday living.";

export function getDemoReply(message: string): string {
  const text = message.trim();
  if (/^(hi|hello|hey|good morning)[!.\s]*$/i.test(text)) return "Hello! What would you like to know about life at Avenra? You can ask about care, short stays, meals, or activities.";
  if (/thank/i.test(text)) return "You’re very welcome. Is there anything else you would like to know?";
  // Match specific services before the more general care overview.
  const service = careServices.find((item) => text.toLowerCase().includes(item.title.toLowerCase()));
  if (service) return service.description;
  const faq = [faqs[4], faqs[5], faqs[3], faqs[2], faqs[1], faqs[0]].find((item) => item.keywords.test(text));
  return faq?.answer ?? "This demo can help with Avenra’s care services, short stays, meals, and everyday life. For a personal question, please use our contact page to prepare an enquiry for the team.";
}
