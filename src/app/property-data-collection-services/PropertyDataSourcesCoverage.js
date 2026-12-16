import s from './hire.module.css';
import Icon from './HireIcon';
const sourceRows = [
    {
        market: "United Kingdom",
        sources: "Rightmove, Zoopla, OnTheMarket, PrimeLocation, Land Registry, EPC Register, Planning Portal, VOA",
        dataTypes: "Listings, sold prices, ownership, EPC ratings, planning, valuations",
    },
    {
        market: "United States",
        sources: "Zillow, Realtor.com, Redfin, Trulia, LoopNet, CoStar (licensed), county assessors, FEMA",
        dataTypes: "Listings, transactions, tax, ownership, flood zones, commercial",
    },
    {
        market: "Australia",
        sources: "Domain, REA Group (realestate.com.au), CoreLogic, PriceFinder, state land titles offices",
        dataTypes: "Listings, sold prices, ownership, valuation, and rental data",
    },
    {
        market: "Canada",
        sources: "REW, Realtor.ca, Centris, provincial land registries, CMHC, Statistics Canada",
        dataTypes: "Listings, ownership, mortgage, market data, demographics",
    },
    {
        market: "Europe",
        sources: "Immobilienscout24, Seloger, Idealista, Funda, Imovirtual, and cadastre databases by country",
        dataTypes: "Listings, transaction data, ownership records, market trends",
    },
    {
        market: "Global Commercial",
        sources: "CoStar, EGi, MSCI Real Estate, national land registries, planning portals",
        dataTypes: "CRE transactions, lease data, valuations, planning",
    },
];

export default function PropertyDataSourcesCoverage(){return <section className={`${s.section} ${s.propertySources}`} aria-labelledby="property-sources"><div className={s.container}><span data-cp-label className={s.eyebrow}>Data sources and platform coverage</span><h2 id="property-sources">Property data collected from major portals and registries</h2><p className={s.sourceIntro}>Property data can be collected from real estate portals, public registries and licensed commercial platforms across the UK, US, Australia, Canada and Europe, with global commercial coverage subject to source access.</p><div data-cp-grid className={s.propertySourceGrid}>{sourceRows.map((row,i)=><article key={row.market} className={s.propertySourceCard}><div className={s.sourceMarket}><Icon name={i===5?'technology':'visibility'}/><h3>{row.market}</h3></div><dl><dt>Portal and registry sources</dt><dd>{row.sources}</dd><dt>Data types covered</dt><dd>{row.dataTypes}</dd></dl></article>)}</div><p className={s.sourceNotice}><Icon name="security"/> Collection is subject to applicable source permissions, licensing, availability and access requirements.</p></div></section>}
