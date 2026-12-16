import Link from 'next/link';
export default function HomeQuoteButton({className,children}){return <Link href="/contact-us" className={className}>{children}</Link>}
