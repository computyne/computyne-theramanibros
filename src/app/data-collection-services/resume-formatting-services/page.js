// The supplied nested page declares the top-level resume page as its canonical URL.
// Preserve its URL while avoiding duplicate content and a duplicate route bundle.
import { permanentRedirect } from 'next/navigation';
export default function LegacyResumeFormattingPage() {
  permanentRedirect('/resume-formatting-services');
}
