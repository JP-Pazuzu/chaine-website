import Social from "../components/Social";
import Header from "../components/Header";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "./globals.css";
export const metadata = { title: "Chaîne des Rôtisseurs, Scottsdale", description: "The Scottsdale chapter of the Chaîne des Rôtisseurs, an international gastronomic society." };
export default function Layout({ children }) {
  return (
    <html lang="en"><body>
      <Header /><main>{children}</main>
      <footer>Confrérie de la Chaîne des Rôtisseurs®, Bailliage de Scottsdale<br /><Social /></footer>
    </body></html>
  );
}
