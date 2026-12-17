import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import s from "./notice.module.css";

export const metadata = {
  title: "Enquiry Privacy Notice | Computyne",
  description: "See what Computyne receives when you submit an enquiry, how it reaches our team and who to contact about your information.",
  alternates: {canonical: "https://www.computyne.com/privacy-policy"},
};

export default function EnquiryPrivacyNotice() {
  return <>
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
