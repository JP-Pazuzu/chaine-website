import Social from "../components/Social";
import Header from "../components/Header";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "./globals.css";
const title = "Chaîne des Rôtisseurs, Scottsdale";
const description = "The Scottsdale chapter of the Chaîne des Rôtisseurs, an international gastronomic society.";
export const metadata = {
  metadataBase: new URL("https://chainescottsdale.com"), title, description,
  openGraph: { title, description, url: "/", siteName: title, type: "website", images: [{ url: "/images/share/share.jpg", width: 1200, height: 630, alt: "Chaîne des Rôtisseurs table flags" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/share/share.jpg"] },
};
export default function Layout({ children }) {
  return (
    <html lang="en"><body>
      <a className="skip" href="#main">Skip to content</a>
      <Header /><main id="main">{children}</main>
      <footer>Confrérie de la Chaîne des Rôtisseurs®, Bailliage de Scottsdale<br /><Social /></footer>
    </body></html>
  );
}
