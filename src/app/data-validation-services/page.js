import Service from "../_managed-data/Service";
import ServiceQuoteForm from "@/components/shared/ServiceQuoteForm/ServiceQuoteForm";
import c from "./content.json";
import { graph, route, pageMetadata, quoteConfig } from "./seo";
export const metadata = pageMetadata;
export default function Page() {
  return (
    <Service c={c} graph={graph} route={route}>
      <ServiceQuoteForm id="service-enquiry" config={quoteConfig} />
    </Service>
  );
}
