import articles from "../../public/data/blogs.json";
import guides from "./operationsGuides.json";

const blogIndex = [...guides, ...articles];
export default blogIndex;
