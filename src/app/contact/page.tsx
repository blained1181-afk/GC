import type { Metadata } from "next";
import Film from "@/components/Film";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { SITE } from "@/data/site";
import { P } from "@/data/photos";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Giants Cup Wilderness Reserve at Goschen Farm, Drakensberg Gardens Road, Underberg. Phone, WhatsApp, email and directions.",
};

const LABELS = ["Contact", "Getting there", "Booking safely"];
const sp = (v: string) => ({ ["--sp" as string]: v });

function Amb({ src }: { src: string }) {
  return (
    <div className="amb" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" />
    </div>
  );
}

export default function ContactPage() {
  return (
    <Film labels={LABELS} per={130}>
      <div className="scene-body">
        <Amb src={P.g9.src} />
        <div className="in duo">
          <div className="glass rv" style={sp("-70px")}>
            <p className="eyebrow">Contact</p>
            <h1 className="scene-title">Come and find us</h1>
            <address className="addr">
              <strong>Goschen Farm</strong>, Drakensberg Gardens Road, Underberg, Southern Drakensberg
            </address>
            <ul className="contact-list">
              <li>
                <span className="ico"><WhatsAppIcon /></span>
                <div><b>WhatsApp (quickest)</b><a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">{SITE.phoneDisplay}</a></div>
              </li>
              <li>
                <span className="ico"><PhoneIcon /></span>
                <div><b>Call</b><a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a></div>
              </li>
              <li>
                <span className="ico"><MailIcon /></span>
                <div><b>Email</b><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
              </li>
              <li>
                <span className="ico"><PhoneIcon /></span>
                <div><b>Fish sales</b><a href={`tel:${SITE.fishPhoneTel}`}>{SITE.fishPhoneDisplay}</a></div>
              </li>
            </ul>
            <a className="btn btn-dark" href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
              Book a night
            </a>
          </div>
          <div className="rv map" style={sp("-100px")}>
            <iframe
              src={SITE.mapsEmbed}
              title="Map showing Giants Cup Wilderness Reserve at Goschen Farm"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a className="btn btn-ghost" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>

      <div className="scene-body">
        <Amb src={P.g1.src} />
        <div className="in center">
          <div className="glass wide rv" style={sp("-60px")}>
            <p className="eyebrow">Getting there</p>
            <h2 className="scene-title">Five turns from the N3</h2>
            <ol className="route">
              <li>Take the N3 Johannesburg/Durban. At Howick (Howick South), turn onto the R617 (local route 99) and follow it through Bulwer to Underberg.</li>
              <li>Go past the Underberg Hotel on your left. About 3 km out of town you will see a bridge over the Umzimkulu river.</li>
              <li>Before the bridge, turn right onto the Drakensberg Gardens Resorts road and follow it for exactly 11 kilometres.</li>
              <li>At the 11 km mark you will see a small green sign reading GOSCHEN. Turn onto the Goschen servitude and follow the track to the gate in the electric fence.</li>
              <li>Pass through the gate, making sure it is closed behind you, and follow the track through the pines to the farmhouse.</li>
            </ol>
          </div>
        </div>
      </div>

      <div className="scene-body">
        <Amb src={P.g8.src} />
        <div className="in center">
          <div className="glass rv prose" style={sp("-60px")}>
            <h2 className="scene-title">Drive with care</h2>
            <p>
              The R617 passes through tribal trust land and there is often livestock in the road. The last half
              kilometre along the farm servitude is rough and not suitable for ultra-low sports vehicles; for the final
              3 km a high-clearance vehicle is strongly recommended.
            </p>
            <h2 className="scene-title small">Booking safely</h2>
            <p>
              Giants Cup will never contact guests from unfamiliar email addresses or phone numbers. If anything about a
              message or payment request seems suspicious, please check with us directly on {SITE.phoneDisplay} or{" "}
              {SITE.email} before you pay.
            </p>
            <a className="btn btn-dark" href={SITE.bookUrl} target="_blank" rel="noopener noreferrer">
              Book a night
            </a>
          </div>
        </div>
      </div>
    </Film>
  );
}
