import ServiceQuoteForm from "@/components/shared/ServiceQuoteForm/ServiceQuoteForm";
import Icon from "./HireIcon";
import s from "./design.module.css";

export function Action({intent="quote",secondary=false,label,role=""}) {
 return <a href="/contact-us" data-scroll-target="get-a-quote" data-quote-intent={intent} data-hr-intent={intent} data-hr-selected={role} className={`${s.cta} ${secondary?s.secondary:s.primary}`}>{label} <Icon name="arrow" size={16}/></a>;
}
export function FooterQuote({config}) {
 return <section id="contact" data-hire-section="contact" aria-label={config.title} className={s.enquiryBackdrop}><ServiceQuoteForm config={config}/></section>;
}
