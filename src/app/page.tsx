import Link from "next/link";
import Film from "@/components/Film";
import Deck from "@/components/Deck";
import Words from "@/components/Words";
import { InstagramIcon, WhatsAppIcon } from "@/components/Icons";
import { DECK_FISH, DECK_HIKE, DECK_WORKSHOP, P } from "@/data/photos";
import { INSTAGRAM_POSTS, SITE } from "@/data/site";
import { COTTAGES } from "@/data/cottages";

const LABELS = ["Arrival", "Welcome", "Stay", "Angling", "Hiking", "Workshops", "Instagram", "Book"];

function Amb({ src }: { src: string }) {
  return (
    <div className="amb" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" />
    </div>
  );
}

export default function Home() {
  return (
    <Film labels={LABELS}>
      {/* 0 — arrival */}
      <div className="scene-body hero">
        <div className="photo" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={P.g9.src} alt="" fetchPriority="high" />
        </div>
        <div className="scrim" aria-hidden="true" />
        <div className="in hero-in">
          <p className="kicker rv" style={{ ["--sp" as string]: "-40px" }}>
            WORLD HERITAGE SITE • SOUTHERN DRAKENSBERG • UNDERBERG • SOUTH AFRICA
          </p>
          <h1 className="hero-title rv" style={{ ["--sp" as string]: "-110px" }}>
            Discover Your Wilderness. <em>Connect with Nature.</em>
          </h1>
          <p className="scroll-cue rv" style={{ ["--sp" as string]: "-30px" }}>
            <span>Scroll to begin</span>
            <i />
          </p>
        </div>
      </div>

      {/* 1 — welcome */}
      <div className="scene-body">
        <Amb src={P.g1.src} />
        <div className="in center">
          <div className="glass wide rv" style={{ ["--sp" as string]: "-60px" }}>
            <Words
              className="big-words"
              text="At Giants Cup, we believe in the thrill of the great outdoors, whether it’s casting a line in pristine waters, hiking through breathtaking landscapes, or simply immersing yourself in the serene beauty of the natural world. Our passion for outdoor adventure runs deep, and we’re here to help you experience it all."
            />
            <p className="soft-words">
              From fly fishing in crystal-clear rivers to exploring hidden trails, Giants Cup is your gateway to
              nature’s wonders. Embrace the adventure, make memories, and connect with the wild.
            </p>
          </div>
        </div>
      </div>

      {/* 2 — stay */}
      <div className="scene-body">
        <Amb src={P.g7.src} />
        <div className="in center">
          <div className="glass rv" style={{ ["--sp" as string]: "-70px" }}>
            <p className="eyebrow">Stay</p>
            <h2 className="scene-title">Five places to rest, right beside the water</h2>
            <p className="lede">
              Cottages tucked into the pines and cabins on the hillside, some with their own wood-fired hot tubs. Every
              unit is serviced daily and comes with all linen, crockery and cutlery.
            </p>
            <ul className="chips" aria-label="The five units">
              {COTTAGES.map((c) => (
                <li key={c.id}>
                  <Link href={`/accommodation#${c.id}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
            <p className="from">
              From <strong>R2&nbsp;500</strong> per unit, per night
            </p>
            <div className="btn-row">
              <Link className="btn btn-dark" href="/accommodation">
                Explore the accommodation
              </Link>
              <a className="btn btn-ghost" href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
                Book a night
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 3 — angling */}
      <div className="scene-body">
        <Amb src={P.fish06.src} />
        <div className="in duo">
          <div className="glass rv" style={{ ["--sp" as string]: "-70px" }}>
            <p className="eyebrow">Angling</p>
            <h2 className="scene-title">Fly angling on still water</h2>
            <p className="lede">Strictly fly angling, in accordance with the fishery regulations in force from time to time.</p>
            <dl className="prices">
              <div><dt>Day rod ticket <small>incl. VAT</small></dt><dd>R230</dd></div>
              <div><dt>Boat hire, full day <small>incl. VAT</small></dt><dd>R180</dd></div>
              <div><dt>Boat hire, half day</dt><dd>R90</dd></div>
              <div><dt>Boat hire, short session</dt><dd>R50</dd></div>
            </dl>
            <p className="note">
              Please pre-book your rod ticket. No more than six anglers on the water at a time. Rods and boats are
              charged as booked.
            </p>
            <a className="btn btn-ghost" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> Book a rod on WhatsApp
            </a>
          </div>
          <div className="rv" style={{ ["--sp" as string]: "-110px" }}>
            <Deck photos={DECK_FISH} label="Fly fishing at Giants Cup" />
          </div>
        </div>
      </div>

      {/* 4 — hiking */}
      <div className="scene-body">
        <Amb src={P.hike03.src} />
        <div className="in duo flip">
          <div className="glass rv" style={{ ["--sp" as string]: "-70px" }}>
            <p className="eyebrow">Hiking</p>
            <h2 className="scene-title">Step out onto the Berg</h2>
            <p className="lede">
              Open valleys, quiet ridgelines and suspension bridges, right beside the uKhahlamba Drakensberg World
              Heritage Site. Take the whole day or a slow morning.
            </p>
            <dl className="prices">
              <div><dt>KZN Wildlife hiking permit <small>per person, per day</small></dt><dd>R80</dd></div>
            </dl>
          </div>
          <div className="rv" style={{ ["--sp" as string]: "-110px" }}>
            <Deck photos={DECK_HIKE} label="Hiking and wildlife at Giants Cup" />
          </div>
        </div>
      </div>

      {/* 5 — photographic workshops */}
      <div className="scene-body">
        <Amb src={P.g8.src} />
        <div className="in duo">
          <div className="glass rv" style={{ ["--sp" as string]: "-70px" }}>
            <p className="eyebrow">Photographic workshops</p>
            <h2 className="scene-title">Three hours in the best light on the farm</h2>
            <p className="lede">
              Still lakes, mountain skies and golden hour on the water, with a camera in your hands.
            </p>
            <dl className="prices">
              <div><dt>3 hours <small>per person</small></dt><dd>R1&nbsp;000</dd></div>
            </dl>
            <p className="note">Pre-booking is essential, and workshops are subject to availability.</p>
            <a className="btn btn-ghost" href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> Book a workshop on WhatsApp
            </a>
          </div>
          <div className="rv" style={{ ["--sp" as string]: "-110px" }}>
            <Deck photos={DECK_WORKSHOP} label="Landscapes for the photographic workshops" />
          </div>
        </div>
      </div>

      {/* 6 — instagram */}
      <div className="scene-body">
        <Amb src={P.g10.src} />
        <div className="in center">
          <div className="glass wide rv ig" style={{ ["--sp" as string]: "-60px" }}>
            <div className="ig-head">
              <div>
                <p className="eyebrow">Instagram</p>
                <h2 className="scene-title">Recently, on the reserve</h2>
              </div>
              <a className="btn btn-ghost" href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                <InstagramIcon size={18} /> @giantscupwilderness
              </a>
            </div>
            <ul className="ig-row">
              {INSTAGRAM_POSTS.map((id) => (
                <li key={id}>
                  <iframe
                    src={`https://www.instagram.com/p/${id}/embed/`}
                    title={`Instagram post ${id} from Giants Cup Wilderness Reserve`}
                    loading="lazy"
                    scrolling="no"
                  />
                  <a href={`https://www.instagram.com/p/${id}/`} target="_blank" rel="noopener noreferrer">
                    Open on Instagram
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 7 — book */}
      <div className="scene-body">
        <Amb src={P.g9.src} />
        <div className="in center">
          <div className="glass book rv" style={{ ["--sp" as string]: "-70px" }}>
            <h2 className="scene-title big">The lake is waiting.</h2>
            <p className="lede">Choose your nights, and we’ll have the fire lit.</p>
            <a className="btn btn-dark btn-xl" href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
              Book a night
            </a>
            <p className="book-links">
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {SITE.phoneDisplay}</a>
              <span aria-hidden="true">·</span>
              <Link href="/trout-hatchery">Trout hatchery</Link>
              <span aria-hidden="true">·</span>
              <Link href="/gallery">Gallery</Link>
            </p>
          </div>
        </div>
      </div>
    </Film>
  );
}
