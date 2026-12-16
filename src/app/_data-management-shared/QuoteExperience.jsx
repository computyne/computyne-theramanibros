import ServiceQuoteForm from "@/components/shared/ServiceQuoteForm/ServiceQuoteForm";
import Icon from "./HireIcon";
import s from "./design.module.css";

export function Action({intent="quote",secondary=false,label,role="",inline=false,className}) {
 const props = {
   href: "/contact-us",
   "data-hr-intent": intent,
   "data-hr-selected": role,
   className: className || `${s.cta} ${secondary?s.secondary:s.primary}`,
 };
 const content = <>{label} <Icon name="arrow" size={inline ? 18 : 16}/></>;
 return <a {...props} data-scroll-target="get-a-quote" data-quote-intent={intent}>{content}</a>;
}
export function FooterQuote({config}) {
 return <section id="contact" data-hire-section="contact" aria-label={config.title} className={s.enquiryBackdrop}><ServiceQuoteForm config={config}/></section>;
}
