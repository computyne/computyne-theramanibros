import Link from "next/link";
import ServiceQuoteForm from "@/components/shared/ServiceQuoteForm/ServiceQuoteForm";
import Icon from "./HireIcon";
import s from "./design.module.css";
import c from "./content.json";

// Navigation CTAs use the existing Contact Us page, not fragment anchors.
export function QuoteProvider({children}) { return children; }
export function Action({intent="quote",secondary=false,label,role=""}) {
  return <Link href="/contact-us" data-hr-intent={intent} data-hr-selected={role} className={`${s.cta} ${secondary?s.secondary:s.primary}`}>
    {label || c.hero.actions[intent==="consult"?1:0]} <Icon name="arrow" size={16}/>
  </Link>;
}
export function FooterQuote({config}) { return <div className={s.enquiryBackdrop}><ServiceQuoteForm config={config}/></div>; }
