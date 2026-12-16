import cleanFragmentLinks from './cleanFragmentLinks';

const getHtmlStringData = async (slug) => {
    if (!slug) return null;

    try {
        const mod = await import(`@/data/blogHtmlData/${slug}.js`);
        return cleanFragmentLinks(mod.default);
    } catch (err) {
        return null;
    }
};

export default getHtmlStringData;
