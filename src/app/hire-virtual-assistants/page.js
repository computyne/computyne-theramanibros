import HirePage from "../_hire-shared/HirePage";
import * as artwork from "./HireArtwork";
import content from "./content.json";
import layout from "./layout.json";
import {metadata as pageMetadata, structuredData, quoteConfig} from "./seo";

export const metadata = pageMetadata;
export default function Page() {
 return <HirePage content={content} layout={layout} artwork={artwork} structuredData={structuredData} quoteConfig={quoteConfig}/>;
}
