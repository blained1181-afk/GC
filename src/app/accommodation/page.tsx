import type { Metadata } from "next";
import Film from "@/components/Film";
import Deck from "@/components/Deck";
import JumpLink from "@/components/JumpLink";
import StoryDialog from "@/components/StoryDialog";
import { COTTAGES, rand } from "@/data/cottages";
import { SITE } from "@/data/site";
import { P } from "@/data/photos";

export const metadata: Metadata = {
  title: "Accommodation",
  description:
    "Five private cottages and cabins at Giants Cup Wilderness Reserve: Duckbay, Otter Cove, Lakeside, Hillside and Bamboo, with rates from 1 December 2026.",
};

const IDS = ["stay", ...COTTAGES.map((c) => c.id)];
const LABELS = ["Stay", ...COTTAGES.map((c) => c.name.replace(" Cottage", "").replace(" Cabin", " cabin"))];

export default function AccommodationPage() {
  return (
    <Film labels={LABELS} ids={IDS} per={125}>
      <div className="scene-body">
        <div className="amb" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={P.g5.src} alt="" />
        </div>
        <div className="in center">
          <div className="glass wide rv" style={{ ["--sp" as string]: "-70px" }}>
            <p className="eyebrow">Accommodation</p>
            <h1 className="scene-title big">Five places to rest.</h1>
            <p className="lede">
              Pine-glade cottages by the water and hillside cabins with wood-fired hot tubs. Each one private, each
              one serviced daily, none of them far from the lake.
            </p>
            <ul className="chips" aria-label="Jump to a unit">
              {COTTAGES.map((c) => (
                <li key={c.id}>
                  <JumpLink to={c.id}>{c.name}</JumpLink>
                </li>
              ))}
            </ul>
            <p className="note">Scroll to step from one to the next.</p>
          </div>
        </div>
      </div>

      {COTTAGES.map((c) => (
        <div className="scene-body" key={c.id}>
          <div className="amb" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.slides[0].src} alt="" />
          </div>
          <div className="in duo unit">
            <div className="rv" style={{ ["--sp" as string]: "-100px" }}>
              <Deck photos={c.slides} label={`Photos of ${c.name}`} />
            </div>
            <div className="glass rv" style={{ ["--sp" as string]: "-60px" }}>
              <h2 className="scene-title">{c.name}</h2>
              <p className="unit-price">
                <strong>{rand(c.price)}</strong> per night · sleeps {c.sleeps}
              </p>
              <p className="lede">{c.lede}</p>
              <ul className="chips small" aria-label="Highlights">
                {c.facts.slice(0, 4).map(([k, v]) => (
                  <li key={k}>
                    <b>{k}</b> {v}
                  </li>
                ))}
              </ul>
              <div className="btn-row">
                <a className="btn btn-dark" href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
                  Book {c.name}
                </a>
                <StoryDialog name={c.name} body={c.body} facts={c.facts} />
              </div>
              <p className="note">
                Rates {SITE.ratePeriod}. The last 3 km of access is along a primitive road; a high-clearance vehicle is
                strongly recommended.
              </p>
            </div>
          </div>
        </div>
      ))}
    </Film>
  );
}
