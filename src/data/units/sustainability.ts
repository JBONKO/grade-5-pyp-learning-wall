import type { Week } from "../journey";
import type { ArcStep } from "../units";

export const weeks: Week[] = [
  {
    id: "week-1",
    weekLabel: "Week 1",
    title: "Building a place for our questions",
    timelineBlurb: "Students plan their own research spaces and add their questions.",
    whatStudentsWorkedOn:
      "Students chose research questions and built individual spaces on the wall to hold the work as it developed. They measured paper, made borders and added questions about wildlife and habitats. Research packs gave the inquiry another place to grow, including covers linked to the Sustainable Development Goals (SDGs). The wall began with questions and room for the research still to come.",
    mainTeachingPoint:
      "Start with a question, and leave space for the evidence that could help answer it.",
    artifactName: "Student-built research spaces",
    image: "/images/unit3-wk1-building-research-spaces.jpg",
    whyArtifactMattered:
      "Students made decisions about how to organise their own spaces. One question asks how a beach could welcome visitors while protecting wildlife. It gives the research a tension to investigate: what visitors need, what wildlife needs and how a choice might affect both. The SDG signs help locate these individual questions within the unit's wider focus.",
    photoSlots: [],
    gallery: [
      { src: "/images/unit3-wk1-planning-with-rulers.jpg", caption: "Measuring and planning the paper for individual wall spaces." },
      { src: "/images/unit3-wk1-beach-research-question.jpg", caption: "A research question about welcoming beach visitors while protecting wildlife." },
      { src: "/images/unit3-wk1-research-pack-cover.jpg", caption: "Developing a research-pack cover linked to the SDGs." },
      { src: "/images/unit3-wk1-ocean-investigators.jpg", caption: "The SDG 14 sign anchors the Ocean Investigators' wall area." },
    ],
  },
  {
    id: "week-2",
    weekLabel: "Week 2",
    title: "Adding the first wall cards",
    timelineBlurb: "Questions and SDG connections become part of the wall record.",
    whatStudentsWorkedOn:
      "Students began pinning their first cards into their research spaces. The question-and-SDG card asks them to state what they are investigating and explain the connection to a goal. We also moved the spaces into a neater arrangement. The room view records that layout; the closer photographs show the first cards being added.",
    mainTeachingPoint:
      "Explain how your question connects to an SDG. Naming the goal is only the start.",
    artifactName: "The reorganised wall and first question cards",
    image: "/images/unit3-wk2-wall-overview.jpg",
    whyArtifactMattered:
      "The close-up links a question about a giant panda's forest home to Life on Land. This is a starting question and a reason for researching it, rather than an answer supported by facts. Keeping it on the wall gives students something to check their later research against: does this information help answer my question?",
    photoSlots: [],
    gallery: [
      { src: "/images/unit3-wk2-question-and-sdg-card.jpg", caption: "A question-and-SDG card connects panda habitat research to Life on Land." },
      { src: "/images/unit3-wk2-adding-first-cards.jpg", caption: "The first cards go into the individual research spaces." },
    ],
  },
  {
    id: "week-3",
    weekLabel: "Week 3",
    title: "Returning to the evidence",
    timelineBlurb: "Developing wall cards keep research beside the original questions.",
    whatStudentsWorkedOn:
      "Students continued working on their wall cards, with research questions visible beside the developing work. The photograph records this stage in progress. I kept returning to the research itself: finding a useful source, selecting a relevant fact and explaining it in the student's own words.",
    mainTeachingPoint:
      "Check the original source, then explain what the fact tells you about your question.",
    artifactName: "Questions and developing wall cards",
    image: "/images/unit3-wk3-developing-wall-cards.jpg",
    whyArtifactMattered:
      "The wall holds questions and research together so we can revisit the connection between them. Adding another card gives us work to discuss; it does not, on its own, show that a student can explain the evidence.",
    whatDidNotWork:
      "During this research phase, many students forgot the weekend Cornell-notes task or became lost using Magic School. I updated the research room and made the steps more explicit: find the original source, check the fact, select what is relevant, put it in your own words and explain why it matters. AI can support research and revision, but students still need to check and explain the information themselves. These are skills we need to keep practising.",
    photoSlots: [],
  },
  {
    id: "week-4",
    weekLabel: "Week 4",
    title: "Using more of the room for research",
    timelineBlurb: "Energy stations extend the wall into the English research task.",
    whatStudentsWorkedOn:
      "I added energy information stations to more wall spaces around the classroom. Students used the posters to take notes and record advantages and disadvantages of different energy types. In English, these notes support their balanced argument: ‘Should our school use more _____ energy?’ Students choose an energy type, consider both sides and connect their evidence to the needs of our school.",
    mainTeachingPoint:
      "Choose evidence for both sides, then explain why it matters for our school.",
    artifactName: "Energy information stations around the classroom",
    image: "/images/unit3-wk4-energy-research-stations.jpg",
    whyArtifactMattered:
      "The photograph shows students recording notes beside tidal and nuclear energy information. The learning wall now extends beyond the main UOI area. UOI wildlife research and English energy research ask students to practise the same skills: check sources, select useful facts and explain evidence in their own words. I want students to carry these routines into PYPx.",
    photoSlots: [],
  },
];

// Documented weeks only. The unit remains in progress; no end date is assumed.
export const arc: ArcStep[] = weeks.map((week) => ({
  id: week.id,
  label: week.weekLabel,
  title: week.title,
}));
