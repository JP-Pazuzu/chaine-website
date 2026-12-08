import Link from "next/link";
import Social from "./Social";
import { nav } from "../content/site";
export default function Header() {
  return (
    <header>
      <Link href="/" className="brand"><img src="/images/logos/chaine.jpg" alt="" width="52" height="52" />Chaîne des Rôtisseurs, Scottsdale</Link>
      <nav>{nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}<Social /></nav>
    </header>
  );
}
