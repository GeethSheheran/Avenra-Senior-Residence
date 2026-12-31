import type { ServiceId } from "./content";

export type ServiceDetail = {
  heading: string;
  introduction: string;
  overview: string;
  support: { title: string; text: string }[];
  planning: string[];
  questions: { question: string; answer: string }[];
  related: ServiceId[];
};

export const serviceDetails: Record<ServiceId, ServiceDetail> = {
  "residential-care": {
    heading: "Long-term residential care",
    introduction: "A comfortable place to live, with support for the everyday tasks that have become harder to manage alone. Explore long-term care at Avenra around the person, their routines, and the things that matter to them.",
    overview: "Choosing a residence is about more than accommodation. Families need to understand how daily assistance, personal preferences, companionship, and changing needs fit together. A conversation with Avenra is a chance to describe the support you are looking for and discuss whether residential care is a suitable next step.",
    support: [
      { title: "Daily living", text: "Talk through the level of help needed with personal care, meals, and everyday routines, while recognising the activities a person prefers to do independently." },
      { title: "A familiar rhythm", text: "Share preferred waking times, interests, food preferences, and other details that help a new living arrangement feel more personal." },
      { title: "Connection and comfort", text: "Explore accommodation, housekeeping, and opportunities for companionship alongside the practical care requirements." },
    ],
    planning: ["Describe a typical day and the tasks that currently need assistance.", "Share any mobility, communication, dietary, or medication support needs.", "Ask about accommodation, fees, availability, and how care arrangements are reviewed."],
    questions: [
      { question: "How is long-term care different from a short stay?", answer: "Long-term care is an ongoing living arrangement. Respite care is temporary, often to support a family caregiver or cover a particular period. The right option depends on the person's needs and the family's plans." },
      { question: "Can we discuss the residence before deciding?", answer: "Yes. Contact Avenra to ask about the accommodation and care available, discuss your questions, and enquire about arranging a visit. Availability and suitability should be confirmed with the team." },
    ],
    related: ["accommodation-housekeeping", "nursing-personal-care", "respite-care"],
  },
  "nursing-personal-care": {
    heading: "24-hour nursing and personal care",
    introduction: "Round-the-clock nursing support and everyday personal assistance, considered together. Discuss the level of support your family member needs throughout the day and night with Avenra.",
    overview: "Nursing and personal care needs differ from one person to another. Some families are looking for help with daily living, while others also need health monitoring and support with prescribed care routines. Avenra can discuss these requirements with you so that expectations and the scope of support are clear before a stay is arranged.",
    support: [
      { title: "Day and night needs", text: "Describe the times when assistance is needed, including overnight routines, so the team can discuss the relevant care arrangements." },
      { title: "Personal care", text: "Consider support with washing, dressing, meals, and other daily tasks, with attention to privacy and personal preferences." },
      { title: "Health routines", text: "Discuss existing monitoring requirements and prescribed care with the team, including how medication support fits into the daily routine." },
    ],
    planning: ["Outline current daytime and overnight assistance needs.", "Bring relevant care information and an up-to-date prescribed medication list for discussion.", "Ask the team to explain staffing arrangements, the scope of nursing support, and how families receive updates."],
    questions: [
      { question: "Can nursing and personal assistance be discussed together?", answer: "Yes. Describe both the everyday tasks and nursing needs involved so that Avenra can discuss the overall support required." },
      { question: "What should we confirm before arranging care?", answer: "Confirm the specific nursing tasks, overnight support, professional supervision, fees, and availability directly with Avenra. The arrangements need to reflect the individual's requirements." },
    ],
    related: ["medication-management", "bedridden-patient-care", "residential-care"],
  },
  "rehabilitation-physiotherapy": {
    heading: "Rehabilitation and physiotherapy support",
    introduction: "Support for movement, mobility, and daily independence. Speak with Avenra about rehabilitation needs and how a person's existing professional guidance can inform their stay.",
    overview: "Rehabilitation goals are personal. They may relate to moving around more comfortably, managing everyday activities, or continuing support after an illness or hospital stay. Discuss current abilities, any prescribed rehabilitation plan, and the professional involvement needed before deciding on the care arrangement.",
    support: [
      { title: "Personal goals", text: "Explain which activities matter most to the person, from moving between rooms to participating in everyday routines." },
      { title: "Movement support", text: "Discuss mobility assistance and the rehabilitation or physiotherapy arrangements available for the person's specific needs." },
      { title: "Everyday independence", text: "Consider how movement support fits with personal care, rest, and daily life, rather than treating it as a separate concern." },
    ],
    planning: ["Share any existing rehabilitation plan or professional recommendations.", "Describe current mobility, assistance needs, and any equipment used.", "Confirm therapist availability, session arrangements, costs, and suitability with the team."],
    questions: [
      { question: "Can rehabilitation be discussed after a hospital stay?", answer: "Yes. Contact Avenra with the relevant discharge and rehabilitation information so the team can discuss recovery support and the arrangements required." },
      { question: "Is every rehabilitation programme the same?", answer: "No. Goals and support requirements vary. The professional input, activities, and arrangements should be discussed for the individual; a particular recovery outcome cannot be assumed." },
    ],
    related: ["post-hospitalization-care", "nursing-personal-care", "recreation-social-activities"],
  },
  "post-hospitalization-care": {
    heading: "Care after a hospital stay",
    introduction: "A supported transition following surgery, illness, injury, or an extended hospital stay. Explore how Avenra can help with everyday care needs during recovery.",
    overview: "The period after leaving hospital can bring changes to familiar routines. Families may need to organise personal assistance, meals, prescribed medications, or mobility support. Start by sharing the discharge guidance and practical support needs with Avenra, so that suitability and the care arrangements can be discussed before arrival.",
    support: [
      { title: "Continuity of information", text: "Bring together the discharge information, prescribed routines, and relevant contacts that the team needs to understand the requested support." },
      { title: "Help with daily tasks", text: "Discuss assistance with personal care, meals, comfort, and getting around during the stay." },
      { title: "Planning the next step", text: "Consider the intended length of stay and what support may be needed when returning to the usual living arrangement." },
    ],
    planning: ["Share the anticipated discharge date and relevant hospital guidance.", "List current personal care, mobility, dietary, and prescribed medication needs.", "Confirm whether the required support can be provided and discuss the proposed stay before making arrangements."],
    questions: [
      { question: "Can we enquire before discharge?", answer: "Yes. An early conversation gives you an opportunity to explain the expected support needs and ask about availability. Final arrangements depend on the person's requirements and the team's confirmation." },
      { question: "How long should a recovery stay be?", answer: "There is no single duration that suits everyone. Discuss the expected needs and relevant professional guidance with the team, including how the arrangements might be reviewed." },
    ],
    related: ["rehabilitation-physiotherapy", "medication-management", "respite-care"],
  },
  "bedridden-patient-care": {
    heading: "Bedside care and daily comfort",
    introduction: "Personal assistance for people who spend much of their day in bed and need substantial help with everyday routines. Discuss comfort, dignity, and the required level of support with Avenra.",
    overview: "Bedside support involves closely understanding a person's daily needs and preferences. Personal hygiene, meals, positioning, and comfort may all need assistance. Before arranging a stay, explain the current care requirements and any professional guidance so the team can discuss the support and supervision needed.",
    support: [
      { title: "Personal hygiene", text: "Talk through washing, dressing, and other personal care requirements, including preferences around privacy and communication." },
      { title: "Meals and assistance", text: "Explain the help needed at mealtimes and any prescribed dietary or feeding requirements for the team to review." },
      { title: "Positioning and comfort", text: "Discuss existing positioning and skin-care guidance, comfort needs, and the equipment or assistance involved." },
    ],
    planning: ["Describe the support required across a full day and night.", "Share relevant professional instructions and equipment requirements.", "Ask the team to confirm the care tasks and supervision available for these needs."],
    questions: [
      { question: "Can the family explain familiar routines?", answer: "Yes. Information about communication, comfort, preferences, and daily routines helps the team understand the person as well as the practical care requirements." },
      { question: "Can all bedside care requirements be accommodated?", answer: "Suitability must be discussed individually. Explain the required tasks, equipment, and professional support to Avenra before confirming a stay." },
    ],
    related: ["nursing-personal-care", "nutrition-meals", "medication-management"],
  },
  "memory-care": {
    heading: "Memory care and everyday support",
    introduction: "Compassionate daily support for people experiencing memory loss or cognitive difficulties. Discuss familiar routines, communication preferences, and personal care needs with Avenra.",
    overview: "Families often know the small details that help someone feel understood: a familiar interest, a preferred routine, or a way of communicating. Memory care enquiries should include these details alongside practical support needs. Avenra can discuss the individual's circumstances and the suitability of the available care arrangement.",
    support: [
      { title: "Personal routines", text: "Share familiar habits, interests, and preferences that are important to the person's day." },
      { title: "Everyday assistance", text: "Explain where support is needed with personal care, meals, prescribed medications, or other daily activities." },
      { title: "Companionship", text: "Discuss preferred ways of spending time together, communicating, and participating in everyday life." },
    ],
    planning: ["Describe current daily support and supervision needs.", "Share communication preferences, familiar activities, and relevant care information.", "Discuss the available environment, support arrangements, and suitability directly with the team."],
    questions: [
      { question: "What information is useful for a memory care enquiry?", answer: "Explain the person's everyday needs, communication style, routines, and the level of supervision currently required. Relevant professional care information can also help the discussion." },
      { question: "Can we ask about a short stay?", answer: "Yes. Ask about respite availability and explain the person's memory-related needs. Avenra will need to confirm whether the proposed arrangement is suitable." },
    ],
    related: ["respite-care", "recreation-social-activities", "residential-care"],
  },
  "respite-care": {
    heading: "Short stays and respite care",
    introduction: "Temporary residential support when a family caregiver needs a break or care is needed for a particular period. Talk to Avenra about preferred dates and the support your family member requires.",
    overview: "A short stay needs thoughtful preparation, just as an ongoing care arrangement does. Sharing the person's normal routine, assistance needs, and preferences helps make the enquiry practical. Discuss the proposed dates, what support is available, and the arrangements for arriving and returning home.",
    support: [
      { title: "A planned period of care", text: "Explain the reason for the stay and the preferred dates, whether the family is planning ahead or exploring options." },
      { title: "Continuing routines", text: "Discuss familiar personal care, meals, interests, and prescribed medication routines during the temporary stay." },
      { title: "Family planning", text: "Clarify contact arrangements, what to bring, and the intended next steps at the end of the stay." },
    ],
    planning: ["Provide preferred arrival and departure dates.", "Describe daily care, overnight assistance, mobility, and dietary needs.", "Confirm availability, fees, any minimum stay requirements, and what to bring with the team."],
    questions: [
      { question: "Is respite only for family holidays?", answer: "No. Families may enquire about a temporary stay for a range of reasons, including time to rest or a change in their usual caregiving arrangements." },
      { question: "Can a short stay become a longer arrangement?", answer: "Discuss this possibility with Avenra. A longer stay depends on suitability, availability, and agreed care arrangements; it should not be assumed when booking a temporary stay." },
    ],
    related: ["residential-care", "memory-care", "accommodation-housekeeping"],
  },
  "medication-management": {
    heading: "Medication support and daily routines",
    introduction: "Assistance with prescribed medication routines under appropriate professional supervision. Discuss the support needed, together with relevant health-monitoring requirements, with Avenra.",
    overview: "A medication support enquiry should make the current prescribed routine clear. Families can help by bringing together accurate, up-to-date information and explaining the assistance already needed. The team can then discuss the scope of support and professional supervision as part of the overall care arrangement.",
    support: [
      { title: "Prescribed routines", text: "Share the current medication information and the practical assistance required to follow the prescribed routine." },
      { title: "Professional supervision", text: "Ask how the relevant support is supervised and what information is needed from the person's healthcare professionals." },
      { title: "Daily care coordination", text: "Discuss medication support alongside personal care, meals, and other health-monitoring requirements." },
    ],
    planning: ["Prepare an up-to-date list of prescribed medicines and relevant instructions.", "Explain the current assistance required and relevant changes to the care routine.", "Confirm the scope of support and arrangements for prescriptions and supplies with Avenra."],
    questions: [
      { question: "Does medication support replace prescribing advice?", answer: "No. This service concerns assistance with prescribed routines. Questions about prescribing or changing medicines should be discussed with the person's prescribing professional." },
      { question: "Can medication needs be discussed before arrival?", answer: "Yes. Share the relevant prescribed routine and assistance requirements during the enquiry, so the team can confirm the arrangements needed." },
    ],
    related: ["nursing-personal-care", "post-hospitalization-care", "residential-care"],
  },
  "nutrition-meals": {
    heading: "Meals and individual dietary needs",
    introduction: "Fresh, nutritious meals with attention to individual dietary needs and preferences. Talk to Avenra about what your family member enjoys and any requirements that need to be considered.",
    overview: "Meals are a familiar part of everyday life and an important consideration when choosing care. Discuss food preferences, usual mealtimes, and any professionally advised dietary requirements with the team. The enquiry should also cover whether assistance is needed at mealtimes and what can be accommodated during the stay.",
    support: [
      { title: "Personal preferences", text: "Share favourite foods, preferred routines, and any cultural or personal considerations around meals." },
      { title: "Dietary requirements", text: "Explain allergies and any prescribed dietary requirements so the team can review the arrangements required." },
      { title: "Mealtime assistance", text: "Discuss practical help with eating or drinking and any relevant professional instructions as part of the care enquiry." },
    ],
    planning: ["List food preferences, allergies, and dietary requirements.", "Share relevant professional guidance and the assistance needed at meals.", "Ask what meal arrangements are included and confirm that individual needs can be accommodated."],
    questions: [
      { question: "Can personal food preferences be discussed?", answer: "Yes. Share preferences and familiar meal routines with Avenra so they can be considered alongside dietary and practical requirements." },
      { question: "Are special dietary requirements automatically included?", answer: "Specific requirements should be discussed and confirmed with the team. Explain the details before arranging a stay so the available options are clear." },
    ],
    related: ["residential-care", "bedridden-patient-care", "accommodation-housekeeping"],
  },
  "recreation-social-activities": {
    heading: "Activities and companionship",
    introduction: "Space for conversation, shared interests, and everyday connection. Explore activities and companionship at Avenra around the interests and preferences of each person.",
    overview: "A meaningful day looks different for everyone. Some people enjoy reading or gardening; others prefer conversation, gentle activities, or time to relax. Share what your family member enjoys, how they prefer to participate, and any support needs that affect daily activities.",
    support: [
      { title: "Familiar interests", text: "Discuss reading, gardening, music, and other interests that help make everyday life feel personal." },
      { title: "Time together", text: "Explore opportunities for companionship and social activities, including preferences for quieter or smaller gatherings." },
      { title: "Choice and pace", text: "Talk about the balance between activity and rest, and any assistance needed to take part comfortably." },
    ],
    planning: ["Share favourite interests and preferred ways of spending time.", "Describe any mobility, communication, or participation support needs.", "Ask about current activities and how individual preferences are considered."],
    questions: [
      { question: "Does everyone need to join group activities?", answer: "Personal choice and routines are important. Discuss your family member's preferences with Avenra, including whether they enjoy groups, one-to-one conversation, or quieter time." },
      { question: "Where can we find the current activity arrangements?", answer: "Contact the team to ask what is currently available. Activities and participation arrangements should be confirmed for the person's interests and needs." },
    ],
    related: ["spiritual-emotional-wellbeing", "memory-care", "residential-care"],
  },
  "spiritual-emotional-wellbeing": {
    heading: "Spiritual and emotional wellbeing",
    introduction: "A peaceful setting for reflection, relaxation, and companionship. Share the beliefs, personal routines, and relationships that matter to your family member with Avenra.",
    overview: "Feeling at home includes having room for personal values and familiar ways of finding comfort. Prayer, meditation, quiet time, or conversation may each have a place in someone's day. Discuss these preferences alongside practical care needs so that expectations about the living environment are clear.",
    support: [
      { title: "Personal beliefs", text: "Explain any faith practices or spiritual routines that are important to the person and ask about the arrangements available." },
      { title: "Quiet and reflection", text: "Discuss preferences for relaxation, private time, and a peaceful daily rhythm." },
      { title: "Companionship", text: "Share the kinds of conversation, connection, and familiar interests that help the person feel understood." },
    ],
    planning: ["Describe meaningful beliefs, practices, or everyday rituals.", "Share preferences around quiet time, visitors, and companionship.", "Ask which specific arrangements can be accommodated during the stay."],
    questions: [
      { question: "Can we discuss particular spiritual practices?", answer: "Yes. Explain what matters to your family member and ask the team to confirm the practical arrangements available." },
      { question: "Is this a counselling or clinical mental health service?", answer: "This page describes everyday spiritual and emotional wellbeing through a supportive environment and companionship. Any need for specialist professional support should be raised separately with the team." },
    ],
    related: ["recreation-social-activities", "accommodation-housekeeping", "residential-care"],
  },
  "accommodation-housekeeping": {
    heading: "Accommodation and housekeeping",
    introduction: "Comfortable living spaces supported by regular housekeeping and laundry services. Explore the practical details that help everyday life at Avenra feel welcoming and manageable.",
    overview: "The living environment matters alongside care. Families may want to ask about room arrangements, personal belongings, laundry, and how everyday spaces support the person's routine. Discuss these details with Avenra and enquire about a visit to understand the accommodation currently available.",
    support: [
      { title: "Living spaces", text: "Ask about available accommodation and explain any mobility or personal care needs that affect the choice of room." },
      { title: "Housekeeping and laundry", text: "Discuss the cleaning and laundry arrangements included in the stay, and any specific personal requirements." },
      { title: "Making it personal", text: "Ask what familiar belongings can be brought and how personal preferences can be considered within the living space." },
    ],
    planning: ["Describe room preferences and any accessibility requirements.", "Ask about housekeeping, laundry, belongings, and what is included in the fees.", "Confirm room availability and enquire about viewing the accommodation."],
    questions: [
      { question: "Can we see the accommodation before deciding?", answer: "Contact Avenra to enquire about arranging a visit and the rooms currently available. A visit can help you discuss the environment alongside care requirements." },
      { question: "What should someone bring for a stay?", answer: "Ask the team for guidance before arrival, including clothing, personal belongings, and relevant care information. The details may depend on the type and length of stay." },
    ],
    related: ["residential-care", "respite-care", "nutrition-meals"],
  },
};
