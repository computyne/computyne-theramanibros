import { getAllCaseStudies, getCaseStudyCards } from "@/libs/caseStudies";
import { abs, buildMetadata, listingSchema, socialImage } from "@/libs/caseStudySeo";
import CaseStudiesClient from "./caseStudiesClient";
import JsonLd from "./JsonLd";
import "./caseStudies.css";

const title = "Case Studies | Computyne";
const description =
  "Explore Computyne case studies across data processing, document extraction, data quality, logistics, ecommerce and AI-enabled workflows.";

export const metadata = buildMetadata({
  title,
  description,
  url: abs("/case-studies"),
  keywords: ["data processing case studies", "BPO success stories", "data entry outsourcing", "document processing", "data cleansing"],
  images: [socialImage(getAllCaseStudies()[0])],
});

export default function CaseStudiesPage() {
  const cases = getCaseStudyCards();
  const faqs = [
    {
      question: "What services do Computyne's case studies cover?",
      answer: "The projects cover data entry, cleansing and validation, document processing, web research and catalogue management. Search for a task such as invoice processing or survey data entry to see how a team approached it.",
    },
    {
      question: "Which industries are covered in these case studies?",
      answer: "You can filter the collection by industry, including logistics, healthcare, financial services, real estate, recruitment, telecom and ecommerce. Use the search box to narrow the results by service or location.",
    },
    {
      question: "What information does each case study include?",
      answer: "Each case study describes the client, the challenge, the work Computyne carried out and the reported results.",
    },
    {
      question: "How can I discuss a similar project with Computyne?",
      answer: "Use the enquiry form below to request pricing or discuss a project. You can also call +1 402-513-7304.",
    },
  ];

  return (
    <>
      <JsonLd data={listingSchema(cases, { title, description, faqs })} />
      <CaseStudiesClient cases={cases} faqs={faqs} />
    </>
  );
}
