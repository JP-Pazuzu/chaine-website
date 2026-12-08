import Carousel from "../components/Carousel";
import { partners } from "../content/partners";
import { photos } from "../content/photos";
export default function Home() {
  return (<>
    <section className="hero">
      <div className="copy">
        <h1>A seat at the table in Scottsdale</h1>
        <p>Fine dining, good wine and lasting friendships, in a tradition that traces back to the Rôtisseurs royaux of Paris.</p>
        <a className="button" href="#contact">Contact us</a>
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
      </div>
      <div className="venues"><h2>Previous Events</h2><ul>{["Tarbell’s","Vincent on Camelback","Wrigley Mansion/Geordie's","Wayward Scottsdale","Chilte","Anhelo","Belmont"].map((r) => <li key={r}>{r}</li>)}</ul></div>
    </section>
    <section className="partners" id="partners">
      <h2>Chaîne des Rôtisseurs Recognized Restaurant Partners</h2>
      <ul>{partners.map((p, i) => (
        <li key={i}>
          <div className="shot">
            {p.photo ? <img className="event" src={p.photo} alt={p.restaurant} /> : <div className="nophoto">Event photo</div>}
            <span className="badge">
              <img src="/badge-chaine.png" alt="Chaîne event" />
              {p.event === "mondiale" && <img src="/badge-mondiale.png" alt="Société Mondiale du Vin event" />}
            </span>
          </div>
          <h3>{p.restaurant}</h3><p className="chef">Chef {p.chef.replace(/^Chef\s+/i, "")}</p><p>{p.style}</p>
        </li>))}
      </ul>
    </section>
    <section className="wine">
      <img className="seal" src="/chaine.jpg" alt="Chaîne des Rôtisseurs emblem" />
      <img src="/mondiale.jpg" alt="Société Mondiale du Vin USA emblem" />
      <div><h2>Société Mondiale du Vin</h2><p>For members with a special interest in wine and crafted beverages, Mondiale promotes their enjoyment, knowledge and understanding. It is open to Chaîne members in good standing.</p></div>
    </section>
    <section className="contact" id="contact">
      <div>
        <h2>Contact us</h2>
        <p>For membership and general questions, email us.</p>
        <p><a className="button" href="mailto:membership@chainescottsdale.com">membership@chainescottsdale.com</a></p>
        <p><a href="https://www.instagram.com/chaine.scottsdale/">Instagram: @chaine.scottsdale</a><br /><a href="https://www.facebook.com/profile.php?id=61552652531351">Find us on Facebook</a></p>
      </div>
    </section>
  </>);
}
