import IndustryPage from "../_industry-shared/IndustryPage";
import content from "./content.json";
import layout from "./layout.json";
import {metadata as pageMetadata, structuredData, quoteConfig} from "./seo";
export const metadata = pageMetadata;
export default function Page(){return <IndustryPage content={content} layout={layout} structuredData={structuredData} quoteConfig={quoteConfig}/>;}
