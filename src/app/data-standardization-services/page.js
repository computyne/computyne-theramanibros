import DataServicePage from "../_data-management-shared/DataServicePage";
import content from "./content.json";
import layout from "./layout.json";
import {metadata as pageMetadata, structuredData, quoteConfig} from "./seo";
export const metadata = pageMetadata;
export default function Page(){return <DataServicePage content={content} layout={layout} structuredData={structuredData} quoteConfig={quoteConfig}/>;}
