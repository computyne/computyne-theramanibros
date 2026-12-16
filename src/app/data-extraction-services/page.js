import Service from "../_managed-data/Service";
import Enquiry from "./Enquiry";
import c from "./content.json";
import { graph, route, pageMetadata, quoteConfig } from "./seo";
export const metadata = pageMetadata;
export default function Page() {
  return (
    <Service c={c} graph={graph} route={route}>
      <Enquiry config={quoteConfig} />
    </Service>
  );
}
