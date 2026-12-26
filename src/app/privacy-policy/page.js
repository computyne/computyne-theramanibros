import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import JsonLd from "@/components/seo/JsonLd";
import s from "./notice.module.css";

const base = "https://www.computyne.com";
const url = base + "/privacy-policy";
const title = "Enquiry Privacy Policy | Computyne";
const description = "See what Computyne receives when you submit an enquiry, how it reaches our team and who to contact about your information.";
const image = "/images/contact-us/hero-v4.webp";

export const metadata = {
  metadataBase: new URL(base), title, description,
  alternates: {canonical: url},
  openGraph: {
    type: "website", url, title, description, siteName: "Computyne",
    images: [{url: image, width: 1875, height: 800, alt: "Illustration of global business connectivity"}],
  },
  twitter: {card: "summary_large_image", title, description, images: [image]},
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage", "@id": url + "#webpage", url, name: "Enquiry privacy notice", description,
      inLanguage: "en", publisher: {"@id": base + "/#organization"}, breadcrumb: {"@id": url + "#breadcrumb"},
    },
    {"@type": "Organization", "@id": base + "/#organization", name: "Computyne", url: base + "/"},
    {
      "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: [
        {"@type": "ListItem", position: 1, name: "Home", item: base + "/"},
        {"@type": "ListItem", position: 2, name: "Enquiry privacy notice", item: url},
      ],
    },
  ],
};

export default function EnquiryPrivacyNotice() {
  return <>
    <JsonLd id="privacy-schema" schema={schema}/>
    <Header/>
    <main className={s.notice}>
      <h1>Enquiry privacy notice</h1>
      <p>This notice covers the information you send through Computyne’s enquiry forms, including sample, pilot and quote requests.</p>
      <h2>What goes into an enquiry?</h2>
      <p>We receive your name, work email, business name, phone number if provided, and message. We also receive the service or option you selected, the type of request and the pages where you started and submitted it.</p>
      <p>Our server adds the submission time and, when available, your IP address and country. Please remove personal or confidential details from examples before sharing them.</p>
      <h2>How does it reach our team?</h2>
      <p>Our email provider delivers the enquiry to <a href="mailto:info@computyne.com">info@computyne.com</a>. Our team uses these details to review your request and respond.</p>
      <h2>How are submissions counted?</h2>
      <p>After a successful submission, the form sends an analytics event with the service, request type and page paths. The event excludes the contact fields and message.</p>
      <h2>Questions about an enquiry?</h2>
      <p>Email <a href="mailto:info@computyne.com">info@computyne.com</a> with the date of your enquiry and the email address you used so we can locate it.</p>
    </main>
    <Footer/>
  </>;
}
