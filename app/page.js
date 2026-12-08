import Link from "next/link";
import Carousel from "../components/Carousel";
import Social from "../components/Social";
import { partners } from "../content/partners";
import { photos } from "../content/photos";
export default function Home() {
  return (<>
    <section className="hero">
      <div className="copy">
        <h1>A seat at the table in Scottsdale</h1>
        <p>Fine dining, good wine and lasting friendships, in a tradition that traces back to the Rôtisseurs royaux of Paris.</p>
        <Link className="button" href="/about">Discover the Chaîne</Link>
      </div>
          </section>
    <Carousel photos={photos} />
    <section className="story">
      <div><strong>1248</strong><p>The written history of the Paris guild of Les Oyers begins.</p></div>
      <div><strong>1610</strong><p>The Rôtisseurs receive a royal charter and coat of arms.</p></div>
      <div><strong>1950</strong><p>The Chaîne is founded in Paris, reviving the old guild&apos;s name.</p></div>
    </section>
    <section className="local">
      <div>
        <h2>Bailliage de Scottsdale</h2>
        <p>Our curated gatherings celebrate the Valley&apos;s culinary talent, from restaurant dinners to evenings in private homes with private chefs.</p>
        <p><a href="mailto:membership@chainescottsdale.com">membership@chainescottsdale.com</a></p>
        <Social />
      </div>
      <div className="venues"><h2>Previous Events</h2><ul>{["Tarbell’s","Vincent on Camelback","Wrigley Mansion","Wayward Scottsdale","Chilte","Anhelo","Belmont"].map((r) => <li key={r}>{r}</li>)}</ul></div>
    </section>
    <section className="partners" id="partners">
      <h2>Chaîne des Rôtisseurs Recognized Restaurant Partners</h2>
      <ul>{partners.map((p, i) => (
        <li key={i}>
          <div className="shot">
            {p.photo ? <img className="event" src={p.photo} alt={p.restaurant} /> : <div className="nophoto">Event photo</div>}
            <span className="badge">
              <img src="/chaine.jpg" alt="Chaîne event" />
              {p.event === "mondiale" && <img src="/mondiale.jpg" alt="Société Mondiale du Vin event" />}
            </span>
          </div>
          <h3>{p.restaurant}</h3><p className="chef">{p.chef}</p><p>{p.style}</p>
        </li>))}
      </ul>
    </section>
    <section className="wine">
      <img className="seal" src="/chaine.jpg" alt="Chaîne des Rôtisseurs emblem" />
      <img src="/mondiale.jpg" alt="Société Mondiale du Vin USA emblem" />
      <div><h2>Société Mondiale du Vin</h2>
        <p>Many of our members have a special interest in wine as collectors, producers, and those learning more about wine or other crafted beverages. To accommodate those members, the Société Mondiale du Vin (“Mondiale”) was created to promote the enjoyment, knowledge and understanding of fine wines and crafted beverages.</p>
        <p>Only members in good standing of the Chaîne des Rôtisseurs may be members of Mondiale. A person — professionally involved in the wine and spirits industry or an amateur connoisseur with special interest and knowledge of wine and crafted spirits — seeking membership in the Société Mondiale du Vin, must complete an application and have his or her Bailli approve of the application and process it through the National Office.</p></div>
    </section>
  </>);
}
