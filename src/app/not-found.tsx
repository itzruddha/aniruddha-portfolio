import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
export default function NotFound() {
  return <main id="main" className="page-shell inner-page not-found"><p className="eyebrow">404 / A wrong turn</p><h1>This page<br /><em>isn’t here.</em></h1><p>There’s still plenty to explore.</p><Link className="button button-lime" href="/"><ArrowLeft />Back to the portfolio</Link></main>;
}
