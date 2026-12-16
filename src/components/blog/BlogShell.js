import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import BackToTop from "@/components/shared/others/BackToTop";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";

/**
 * Single page shell for /blog and /blog/[slug].
 *
 * One place controls the header, sticky header, spacing wrapper and
 * Footer so every blog page renders identical chrome. These are the shared site
 * components, not a recreated footer.
 *
 * VERIFY: BLOG_HEADER_TYPE and the <main> class must match the v11 case-study
 * page. If the case-study page uses a different headerType or wrapper class,
 * change it here and the whole blog follows.
 */
const BLOG_HEADER_TYPE = 5;

export default function BlogShell({ children }) {
  return (
    <>
      <BackToTop />
      <Header headerType={BLOG_HEADER_TYPE} />
      <Header headerType={BLOG_HEADER_TYPE} isStickyHeader={true} />
      <main className="top-space-15">
        {children}
      </main>
      <Footer />
      <ClientWrapper />
    </>
  );
}
