import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Breadcrumb from "../components/Breadcrumb";
import NewsletterSignup from "../components/NewsletterSignup";
import newsletterIllustration from "../assets/newsletterIllustration.svg";
import shudhvayuCarUnit from "../assets/shudhvayu/shudhvayu-car-unit.webp";
import shudhvayuBestBuses from "../assets/shudhvayu/shudhvayu (13).jpg";
import wheelsGlobalLogo from "../assets/shudhvayu/wheels-global-foundation-logo.png";
import {
  Wind, Zap, Clock, Gauge, Scale, ShieldCheck, FileCheck, FlaskConical,
  HandHeart, Mail, Phone, Linkedin, ArrowRight, Users, Building2, Briefcase,
  X, Globe, ChevronRight,
} from "lucide-react";

const C = {
  forest: "#0369A1", forestDark: "#075985", forestDeep: "#0C4A6E",
  gold: "#C8963E", goldLight: "#E8C76A",
  warmBg: "#F8FAFC", cream: "#F0F9FF", white: "#FFFFFF",
  text: "#1F2937", textMid: "#4B5563", textLight: "#6B7280", border: "#E2E8F0",
};

const RAZORPAY_LINK = "https://rzp.io/rzp/7ChwRZ3E";
const STRIPE_LINK = "https://donate.stripe.com/6oU7sL2GU3YVamJgA2ew805";

const DONOR_REGIONS = [
  { key: "us", label: "For USA Donor", flagImg: "https://flagcdn.com/w80/us.png", bg: "#3B82F6", sub: "United States donors are eligible for tax benefits under 501(c)(3).", url: STRIPE_LINK },
  { key: "in", label: "For Indian Donor", flagImg: "https://flagcdn.com/w80/in.png", bg: "#15803D", sub: "Indian donors are eligible for tax benefits under 80G & 12A.", url: RAZORPAY_LINK },
  { key: "row", label: "For Rest of the World Donor", flagImg: null, bg: "#0C4A6E", sub: null, url: STRIPE_LINK },
];

const STATS = [
  { v: "₹500 crore", l: "to raise in one year for cleaner air in Delhi" },
  { v: "₹10,000", l: "puts one ShudhVayu unit on a car" },
  { v: "5 lakh", l: "vehicles the movement can equip at the car rate" },
];

const FEATURES = [
  { Icon: Zap, title: "No electricity, no fuel", desc: "Works only on the vehicle's own airflow." },
  { Icon: Clock, title: "Fits in under a minute", desc: "No drilling, no change to the vehicle." },
  { Icon: Gauge, title: "Works hardest where needed", desc: "The more polluted the air, the more it captures." },
  { Icon: Scale, title: "Every gram counted", desc: "Each filter is weighed, so impact is reported in grams removed." },
];

const PROVEN_STATS = [
  { v: "3", l: "patents granted" },
  { v: "350", l: "units on BEST buses, Mumbai" },
  { v: "11 kg", l: "pollution removed every day in Mumbai" },
  { v: "3.2 kg", l: "captured over 64,178 km in Delhi-NCR" },
  { v: "0.196", l: "g/km captured on a BEST bus" },
];

const CASE_STUDIES = [
  {
    place: "Mumbai.",
    text: "350 ShudhVayu units on BEST buses. The BMC Air Quality Lab measured 0.196 g of pollution captured per km on one bus, about 31 g per bus per day. Together the 350 units remove roughly 11 kg of pollution every day.",
  },
  {
    place: "Delhi-NCR.",
    text: "In December 2022, 49 vehicles ran 64,178 km and captured 3.2 kg of pollution while PM10 levels were 200–420 µg/m³ (report by Prof. Sagnik Dey, IIT Delhi, August 2023). Funded as CSR by RSPL Welfare Foundation (Ghari), which won the CSR Impact Award 2023 for it.",
  },
  {
    place: "DPCC field evaluation",
    text: "on Delhi vehicles found about 50 mg captured per km. Tested since 2018 with a research group at IIT Delhi.",
  },
];

const CERTIFICATIONS = [
  { label: "IIT Delhi", sub: "Verified" },
  { label: "ICAT", sub: "Certified" },
  { label: "DPCC", sub: "Validated, Govt. of Delhi" },
  { label: "BMC Air Quality Lab", sub: "Tested, Mumbai" },
];

const SAMARTHAK_RAKSHAK = [
  { title: "ShudhVayu Samarthak", sub: "Those who fund the filters", text: "A person, institution or company that sponsors ShudhVayu units. Their name or logo is carried on the back of the units they fund, on Delhi's roads every day.", accent: C.forest },
  { title: "ShudhVayu Rakshak", sub: "Those who carry them", text: "A driver, especially an Ola, Uber or other cab driver, who mounts a ShudhVayu unit on their vehicle and keeps it on the road, cleaning the air on every trip.", accent: C.gold },
];

const WAYS_TO_GIVE = [
  { Icon: Users, who: "Individual", audience: "Individuals and families, in India and abroad", contribution: "₹10,000 to ₹5 lakh", funds: "From one car unit (₹10,000) to up to 50 units" },
  { Icon: Building2, who: "Institutional", audience: "Foundations, trusts, associations, schools and universities", contribution: "Flexible", funds: "ShudhVayu for a neighbourhood, route or community the institution cares about" },
  { Icon: Briefcase, who: "CSR", audience: "Companies giving through CSR", contribution: "₹5 lakh to ₹500 crore", funds: "A full programme, from a fleet to a whole city zone, with impact reports for CSR disclosures" },
];

const BECOME_PART_OF = [
  { title: "A measurable change", text: "Your contribution is counted in grams of pollution removed from Delhi's air, and you will see the results." },
  { title: "A visible commitment", text: "Your name or your organisation's name travels on the back of the units you fund, seen across the city every day." },
  { title: "A shared story", text: "You join citizens, institutions and companies who chose to act on one of the world's most talked-about problems in their own city." },
];

const PARTNERS = [
  { name: "DRIIV Foundation", desc: "(Office of the Principal Scientific Adviser): MoU signed; ShudhVayu listed on the DRIIV platform." },
  { name: "Government of Delhi:", desc: "validated on Delhi vehicles by the Delhi Pollution Control Committee (DPCC)." },
  { name: "RSPL Welfare Foundation (Ghari):", desc: "funded ShudhVayu in Delhi-NCR as CSR; CSR Impact Award 2023." },
  { name: "BEST and the BMC Air Quality Lab, Mumbai:", desc: "350 units on BEST buses, tested by the BMC lab." },
  { name: "JSW Group:", desc: "first purchase order." },
  { name: "IIT Delhi, ICAT and DPCC:", desc: "verification, certification and validation." },
];

function Section({ children, style, id }) {
  return <section id={id} style={{ maxWidth: 1000, margin: "0 auto", padding: "56px 24px", scrollMarginTop: 90, ...style }}>{children}</section>;
}

function Eyebrow({ children, color = C.forest }) {
  return (
    <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color, marginBottom: 10 }}>
      {children}
    </div>
  );
}

function DonorRegionModal({ onClose }) {
  return (
    <div
      onClick={onClose}
      style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.55)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{ background: "#fff", borderRadius: 20, padding: "36px 32px", maxWidth: 440, width: "100%", position: "relative", boxShadow: "0 24px 60px rgba(0,0,0,0.3)" }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          style={{ position: "absolute", top: 18, right: 18, background: "none", border: "none", cursor: "pointer", color: C.textLight, padding: 4 }}
        >
          <X size={20} />
        </button>
        <h3 className="sans" style={{ fontSize: 22, fontWeight: 800, color: C.text, textAlign: "center", margin: "0 0 8px" }}>
          Select Donor Region
        </h3>
        <p className="sans" style={{ fontSize: 13, color: C.textLight, textAlign: "center", margin: "0 0 24px" }}>
          Please select your donor region to continue
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {DONOR_REGIONS.map(r => (
            <div key={r.key}>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="sans"
                style={{ display: "flex", alignItems: "center", gap: 12, background: r.bg, color: "#fff", fontWeight: 700, fontSize: 15, padding: "16px 20px", borderRadius: 12 }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 28, height: 28, borderRadius: "50%", background: "rgba(255,255,255,0.25)", overflow: "hidden", flexShrink: 0 }}>
                  {r.flagImg
                    ? <img src={r.flagImg} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    : <Globe size={15} />}
                </span>
                <span style={{ flex: 1 }}>{r.label}</span>
                <ChevronRight size={18} />
              </a>
              {r.sub && (
                <p className="sans" style={{ fontSize: 11.5, color: C.textLight, margin: "6px 2px 0" }}>{r.sub}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DonateCTA({ children, style }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="sans" style={{ border: "none", cursor: "pointer", ...style }}>
        {children}
      </button>
      {open && <DonorRegionModal onClose={() => setOpen(false)} />}
    </>
  );
}

export default function ShudhvayuMovement() {
  useEffect(() => { document.title = "The ShudhVayu Movement — Swasthgram"; }, []);
  const [openWho, setOpenWho] = useState(null);

  return (
    <div style={{ fontFamily: "'Libre Baskerville',Georgia,serif", background: C.warmBg, color: C.text, minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Inter:wght@400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; }
        .sans { font-family: 'Inter', sans-serif; }
        a { text-decoration: none; }
        .sv-hero-ctas { display: flex; gap: 14px; flex-wrap: wrap; }
        .sv-stats, .sv-proven, .sv-features, .sv-certs, .sv-roles, .sv-part-of, .sv-partners { display: grid; gap: 16px; }
        .sv-stats { grid-template-columns: repeat(3, 1fr); }
        .sv-proven { grid-template-columns: repeat(5, 1fr); }
        .sv-features, .sv-certs, .sv-part-of, .sv-partners { grid-template-columns: repeat(4, 1fr); }
        .sv-roles { grid-template-columns: 1fr 1fr; }
        .sv-ways-table th, .sv-ways-table td { text-align: left; padding: 14px 16px; }
        @media (max-width: 860px) {
          .sv-stats { grid-template-columns: 1fr 1fr; }
          .sv-proven { grid-template-columns: 1fr 1fr; }
          .sv-features, .sv-certs, .sv-partners { grid-template-columns: 1fr 1fr; }
          .sv-roles { grid-template-columns: 1fr; }
          .sv-part-of { grid-template-columns: 1fr; }
          .sv-ways-table { font-size: 13px; }
        }
        @media (max-width: 560px) {
          .sv-stats, .sv-proven, .sv-features, .sv-certs, .sv-partners { grid-template-columns: 1fr; }
        }
      `}</style>

      <Header />

      {/* Hero */}
      <div style={{ background: `linear-gradient(135deg, ${C.forestDeep} 0%, ${C.forestDark} 100%)`, padding: "104px 24px 48px", position: "relative" }}>
        <Breadcrumb items={[{ label: "Donate", href: "/donate" }, { label: "ShudhVayu Movement" }]} />
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <Eyebrow color="rgba(255,255,255,0.6)">A Swasthgram Global Foundation Initiative</Eyebrow>
          <h1 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 700, color: "#fff", lineHeight: 1.15, marginBottom: 14 }}>
            The ShudhVayu Movement
          </h1>
          <p className="sans" style={{ fontSize: 16, color: "rgba(255,255,255,0.75)", maxWidth: 560, lineHeight: 1.75, marginBottom: 32 }}>
            Turning Delhi's vehicles into the city's <strong style={{ color: C.goldLight }}>air cleaners</strong>.
          </p>

          <div className="sv-stats" style={{ marginBottom: 32 }}>
            {STATS.map((s, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 12, padding: "18px 16px" }}>
                <div className="sans" style={{ fontSize: "clamp(20px,2.6vw,26px)", fontWeight: 800, color: "#fff", marginBottom: 6 }}>{s.v}</div>
                <div className="sans" style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", lineHeight: 1.5 }}>{s.l}</div>
              </div>
            ))}
          </div>

          <div className="sv-hero-ctas">
            <DonateCTA style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: C.forestDark, fontWeight: 700, fontSize: 15, padding: "16px 32px", borderRadius: 12, boxShadow: "0 4px 20px rgba(0,0,0,0.2)" }}>
              <HandHeart size={18} /> Become a Samarthak
            </DonateCTA>
            <a href="#proven" className="sans" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.3)", color: "#fff", fontWeight: 600, fontSize: 15, padding: "16px 28px", borderRadius: 12 }}>
              See the results <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Dear friend letter */}
      <Section style={{ paddingBottom: 8 }}>
        <p className="sans" style={{ fontSize: 15, lineHeight: 1.85, color: C.textMid, marginBottom: 16 }}>
          Dear friend,
        </p>
        <p className="sans" style={{ fontSize: 15, lineHeight: 1.85, color: C.textMid, marginBottom: 16 }}>
          Every winter, Delhi's air makes headlines around the world. Every day, the people who live here breathe it.
        </p>
        <p className="sans" style={{ fontSize: 15, lineHeight: 1.85, color: C.textMid, marginBottom: 16 }}>
          We believe the vehicles that fill our roads can become part of the answer. <strong style={{ color: C.text }}>ShudhVayu</strong> is a proven, patented technology that lets every bus, cab and car clean the outdoor air as it drives. It is already working on public buses in Mumbai and on vehicles in Delhi-NCR.
        </p>
        <p className="sans" style={{ fontSize: 15, lineHeight: 1.85, color: C.textMid }}>
          Now we are asking people and institutions who care about this city to join us in taking it to every road in Delhi. This page explains what ShudhVayu is, what it has achieved, and how you can be part of it.
        </p>
      </Section>

      {/* Why our roads */}
      <Section style={{ paddingTop: 8 }}>
        <Eyebrow>Why our roads</Eyebrow>
        <h2 style={{ fontSize: "clamp(22px,3vw,30px)", fontWeight: 700, marginBottom: 16, maxWidth: 560 }}>
          The dirtiest air sits right above our roads.
        </h2>
        <p className="sans" style={{ fontSize: 15, lineHeight: 1.85, color: C.textMid, maxWidth: 640, marginBottom: 24 }}>
          That is where people walk, wait for buses, sell goods and travel to work. Most solutions so far either stay in one place, like a fixed purifier, or depend on rules and time. ShudhVayu takes a different path. Instead of waiting for the air to come to a machine, it takes the solution to where the pollution is: <strong style={{ color: C.text }}>on the vehicles themselves, moving through the city every day.</strong>
        </p>
        <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
          <div>
            <div className="sans" style={{ fontSize: 30, fontWeight: 800, color: C.forest }}>7M+</div>
            <div className="sans" style={{ fontSize: 12, color: C.textLight }}>deaths a year linked to air pollution worldwide</div>
          </div>
          <div>
            <div className="sans" style={{ fontSize: 30, fontWeight: 800, color: C.gold }}>99%</div>
            <div className="sans" style={{ fontSize: 12, color: C.textLight }}>of people breathe air above WHO limits</div>
          </div>
        </div>
      </Section>

      {/* What ShudhVayu is */}
      <Section style={{ background: C.cream, maxWidth: "none", padding: "56px 24px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div className="sv-what-is" style={{ display: "flex", gap: 40, alignItems: "center", marginBottom: 28, flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 420px", minWidth: 280 }}>
              <Eyebrow>What ShudhVayu is</Eyebrow>
              <h2 style={{ fontSize: "clamp(22px,3vw,30px)", fontWeight: 700, marginBottom: 16, maxWidth: 560 }}>
                A patented purifier on the roof of a vehicle.
              </h2>
              <p className="sans" style={{ fontSize: 15, lineHeight: 1.85, color: C.textMid, maxWidth: 640 }}>
                As the vehicle moves, outdoor air flows through the unit and its filter captures fine particulate pollution (PM2.5 and PM10). ShudhVayu cleans the outdoor air the vehicle drives through, which is the air everyone on the street breathes.
              </p>
            </div>
            <div style={{ flex: "1 1 320px", minWidth: 260, display: "flex", justifyContent: "center" }}>
              <img src={shudhvayuCarUnit} alt="A ShudhVayu purifier unit mounted on the roof of a car" style={{ width: "100%", maxWidth: 360, borderRadius: 14, boxShadow: "0 12px 32px rgba(3,105,161,0.15)" }} />
            </div>
          </div>
          <div className="sv-features">
            {FEATURES.map((f, i) => (
              <div key={i} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, padding: 20 }}>
                <f.Icon size={22} color={C.forest} style={{ marginBottom: 10 }} />
                <div className="sans" style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{f.title}</div>
                <div className="sans" style={{ fontSize: 12.5, color: C.textLight, lineHeight: 1.6 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Proven on the road */}
      <Section id="proven">
        <Eyebrow>Proven on the road</Eyebrow>
        <div className="sv-proven" style={{ marginBottom: 28 }}>
          {PROVEN_STATS.map((s, i) => (
            <div key={i} style={{ background: `linear-gradient(135deg, ${C.forestDeep}, ${C.forestDark})`, borderRadius: 12, padding: "18px 14px", color: "#fff" }}>
              <div className="sans" style={{ fontSize: 22, fontWeight: 800 }}>{s.v}</div>
              <div className="sans" style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", lineHeight: 1.5, marginTop: 4 }}>{s.l}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 480px", minWidth: 280, display: "flex", flexDirection: "column", gap: 16 }}>
            {CASE_STUDIES.map((c, i) => (
              <div key={i} style={{ borderLeft: `3px solid ${C.forest}`, paddingLeft: 18 }}>
                <p className="sans" style={{ fontSize: 14, lineHeight: 1.8, color: C.textMid, margin: 0 }}>
                  <strong style={{ color: C.text }}>{c.place}</strong> {c.text}
                </p>
              </div>
            ))}
          </div>
          <div style={{ flex: "1 1 280px", minWidth: 240, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <img src={shudhvayuBestBuses} alt="ShudhVayu units mounted on BEST buses in Mumbai" style={{ width: "100%", maxWidth: 340, borderRadius: 14, boxShadow: "0 12px 32px rgba(3,105,161,0.15)" }} />
            <p className="sans" style={{ fontSize: 11, color: C.textLight, textAlign: "center", margin: 0 }}>ShudhVayu on BEST buses, Mumbai.</p>
          </div>
        </div>
      </Section>

      {/* Certifications */}
      <Section style={{ paddingTop: 0 }}>
        <Eyebrow>Certifications and validation</Eyebrow>
        <div className="sv-certs">
          {CERTIFICATIONS.map((cert, i) => (
            <div key={i} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px 14px", textAlign: "center" }}>
              <FileCheck size={18} color={C.forest} style={{ marginBottom: 8 }} />
              <div className="sans" style={{ fontWeight: 700, fontSize: 13 }}>{cert.label}</div>
              <div className="sans" style={{ fontSize: 11, color: C.textLight, marginTop: 2 }}>{cert.sub}</div>
            </div>
          ))}
        </div>
        <p className="sans" style={{ fontSize: 11, color: C.textLight, marginTop: 10 }}>Copies of the reports and certificates are available on request.</p>
      </Section>

      {/* The ask + roles */}
      <Section style={{ background: C.forestDeep, maxWidth: "none", padding: "56px 24px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <Eyebrow color={C.goldLight}>The ShudhVayu Movement</Eyebrow>
          <h2 style={{ fontSize: "clamp(22px,3vw,28px)", fontWeight: 700, color: "#fff", marginBottom: 20, maxWidth: 640 }}>
            Raise ₹500 crore in one year to bring cleaner air to Delhi.
          </h2>
          <div style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 12, padding: 20, marginBottom: 24 }}>
            <p className="sans" style={{ fontSize: 16, fontWeight: 700, color: "#fff", margin: "0 0 8px" }}>
              A ShudhVayu unit for a car starts at ₹10,000. At the car rate, ₹500 crore can equip up to 5 lakh vehicles.
            </p>
            <p className="sans" style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", margin: 0 }}>
              For buses and trucks, the price depends on the size of the vehicle, and we share an exact quote on request.
            </p>
          </div>
          <p className="sans" style={{ fontSize: 14, lineHeight: 1.85, color: "rgba(255,255,255,0.75)", marginBottom: 16 }}>
            This is bigger than one company or one programme. It is a citywide effort where individuals, institutions and companies each fund a part of the solution, and every vehicle carrying a ShudhVayu unit becomes a moving sign of that shared commitment.
          </p>
          <p className="sans" style={{ fontSize: 14, lineHeight: 1.85, color: "rgba(255,255,255,0.75)", marginBottom: 28 }}>
            <strong style={{ color: "#fff" }}>Reaching the vehicles.</strong> With the support of DRIIV Foundation, the Delhi Science & Technology Cluster of the Office of the Principal Scientific Adviser to the Government of India, we will reach vehicles and drivers across Delhi. Our focus is on empowering Ola, Uber and other cab drivers to become ShudhVayu Rakshaks.
          </p>
          <div className="sv-roles">
            {SAMARTHAK_RAKSHAK.map((r, i) => (
              <div key={i} style={{ background: "#fff", borderTop: `3px solid ${r.accent}`, borderRadius: 12, padding: 20 }}>
                <div className="sans" style={{ fontWeight: 700, fontSize: 16 }}>{r.title}</div>
                <div className="sans" style={{ fontSize: 11, color: C.textLight, marginBottom: 10 }}>{r.sub}</div>
                <p className="sans" style={{ fontSize: 13, color: C.textMid, lineHeight: 1.7, margin: 0 }}>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Matching challenge */}
      <Section style={{ background: C.cream, maxWidth: "none", padding: "48px 24px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <Eyebrow>Matching challenge</Eyebrow>
          <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap", marginBottom: 16 }}>
            <h2 style={{ fontSize: "clamp(20px,2.6vw,26px)", fontWeight: 700, maxWidth: 560, margin: 0 }}>
              Wheels Global Foundation will match the first 500 ShudhVayu units, rupee for rupee.
            </h2>
            <img src={wheelsGlobalLogo} alt="Wheels Global Foundation" style={{ height: 110, width: "auto" }} />
          </div>
          <p className="sans" style={{ fontSize: 14, lineHeight: 1.85, color: C.textMid, maxWidth: 680, marginBottom: 24 }}>
            For the first 500 units on the road — ₹10,000 each — every rupee donors give is matched equally by Wheels Global Foundation. You can give any amount; it doesn't need to be a multiple of ₹10,000. Until the 500 units are matched, your gift goes twice as far.
          </p>

          <div className="sv-match-bar" style={{ display: "flex", alignItems: "center", gap: 16, background: `linear-gradient(135deg, ${C.forestDeep}, ${C.forest})`, borderRadius: 14, padding: "22px 24px", marginBottom: 10, flexWrap: "wrap" }}>
            <div style={{ color: "#fff" }}>
              <div className="sans" style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.75)" }}>Your Contribution</div>
              <div className="sans" style={{ fontSize: 24, fontWeight: 800 }}>₹5,000</div>
            </div>
            <div className="sans" style={{ color: "#fff", fontSize: 22, fontWeight: 800 }}>+</div>
            <div style={{ color: "#fff" }}>
              <div className="sans" style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.75)" }}>Wheels Matches</div>
              <div className="sans" style={{ fontSize: 24, fontWeight: 800 }}>₹5,000</div>
            </div>
            <div className="sans" style={{ color: "#fff", fontSize: 22, fontWeight: 800 }}>=</div>
            <div style={{ color: "#fff" }}>
              <div className="sans" style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.75)" }}>Device Cost*</div>
              <div className="sans" style={{ fontSize: 24, fontWeight: 800 }}>₹10,000</div>
            </div>
          </div>
          <p className="sans" style={{ fontSize: 11.5, color: C.textLight, marginBottom: 24 }}>
            *Example for one ₹10,000 car unit, split evenly. The same 1:1 match applies to any amount you give.
          </p>

          <div className="sv-stats">
            <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px 16px" }}>
              <div className="sans" style={{ fontSize: "clamp(20px,2.6vw,26px)", fontWeight: 800, color: C.forest, marginBottom: 6 }}>500</div>
              <div className="sans" style={{ fontSize: 12, color: C.textLight, lineHeight: 1.5 }}>units open to the matching challenge</div>
            </div>
            <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px 16px" }}>
              <div className="sans" style={{ fontSize: "clamp(20px,2.6vw,26px)", fontWeight: 800, color: C.forest, marginBottom: 6 }}>₹10,000</div>
              <div className="sans" style={{ fontSize: 12, color: C.textLight, lineHeight: 1.5 }}>cost of one unit, matched in full</div>
            </div>
            <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px 16px" }}>
              <div className="sans" style={{ fontSize: "clamp(20px,2.6vw,26px)", fontWeight: 800, color: C.forest, marginBottom: 6 }}>1:1</div>
              <div className="sans" style={{ fontSize: 12, color: C.textLight, lineHeight: 1.5 }}>match by Wheels Global Foundation, any amount</div>
            </div>
          </div>
          <DonateCTA style={{ display: "inline-flex", alignItems: "center", gap: 8, background: C.forest, color: "#fff", fontWeight: 700, fontSize: 15, padding: "16px 32px", borderRadius: 12, marginTop: 24 }}>
            <HandHeart size={18} /> Get my gift matched
          </DonateCTA>
          <p className="sans" style={{ fontSize: 12.5, color: C.textMid, marginTop: 14 }}>
            Mention <strong style={{ color: C.text }}>"WHEELS"</strong> in your donation message to qualify for the matching contribution. Matching is available for the first 500 vehicles in Delhi-NCR.
          </p>
        </div>
      </Section>

      {/* Three ways to become a Samarthak */}
      <Section>
        <Eyebrow>Three ways to become a Samarthak</Eyebrow>
        <h2 style={{ fontSize: "clamp(20px,2.6vw,26px)", fontWeight: 700, marginBottom: 20 }}>Every contribution puts cleaner air on the road.</h2>
        <div style={{ overflowX: "auto" }}>
          <table className="sv-ways-table sans" style={{ width: "100%", borderCollapse: "collapse", background: C.white, border: `1px solid ${C.border}`, borderRadius: 12 }}>
            <thead>
              <tr style={{ background: C.forestDeep }}>
                <th style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>Who it is for</th>
                <th style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>Contribution</th>
                <th style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>What it funds</th>
              </tr>
            </thead>
            <tbody>
              {WAYS_TO_GIVE.map((w, i) => (
                <tr key={i} style={{ borderTop: `1px solid ${C.border}` }}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 13 }}><w.Icon size={15} color={C.forest} />{w.who}</div>
                    <div style={{ fontSize: 12, color: C.textLight, marginTop: 4 }}>{w.audience}</div>
                  </td>
                  <td style={{ fontWeight: 700, fontSize: 13, color: C.forest }}>{w.contribution}</td>
                  <td style={{ fontSize: 13, color: C.textMid }}>{w.funds}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="sans" style={{ fontSize: 13, lineHeight: 1.8, color: C.textMid, marginTop: 20 }}>
          For companies, ShudhVayu fits Schedule VII of the Companies Act: environment and air quality, and preventive health care. CSR partners receive quarterly reports and an annual impact report. If this year's CSR budget is already allocated, we'd be glad to be considered in next year's plan.
        </p>
        <p className="sans" style={{ fontSize: 13, lineHeight: 1.8, color: C.textMid }}>
          Swasthgram is registered under CSR-1 and FCRA. Supporters in the US can contribute through Swasthgram Global Foundation (US).
        </p>
      </Section>

      {/* What you become part of */}
      <Section style={{ background: C.cream, maxWidth: "none", padding: "48px 24px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(20px,2.6vw,24px)", fontWeight: 700, marginBottom: 20 }}>What you become part of</h2>
          <div className="sv-part-of">
            {BECOME_PART_OF.map((b, i) => (
              <div key={i} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, padding: 18 }}>
                <div className="sans" style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{b.title}</div>
                <p className="sans" style={{ fontSize: 12.5, color: C.textMid, lineHeight: 1.7, margin: 0 }}>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Who stands with us */}
      <Section>
        <Eyebrow>Who stands with us</Eyebrow>
        <div className="sv-partners">
          {PARTNERS.map((p, i) => (
            <div key={i} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16 }}>
              <p className="sans" style={{ fontSize: 12.5, color: C.textMid, lineHeight: 1.7, margin: 0 }}>
                <strong style={{ color: C.text }}>{p.name}</strong> {p.desc}
              </p>
            </div>
          ))}
        </div>
        <p className="sans" style={{ fontSize: 13, lineHeight: 1.8, color: C.textMid, marginTop: 20 }}>
          Guided by an experienced board and advisors, including Mr. Arjun Malhotra (co-founder, HCL), Mr. Manoj Goel (CEO, ICC; President, IIT Startups) and Mr. Ajay Gupta (NVIDIA).
        </p>
      </Section>

      {/* Our ask / final CTA */}
      <Section style={{ background: `linear-gradient(135deg, ${C.forestDeep}, ${C.forest})`, maxWidth: "none", padding: "56px 24px", borderRadius: 0 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <Eyebrow color={C.goldLight}>Our ask</Eyebrow>
          <h2 style={{ fontSize: "clamp(22px,3vw,28px)", fontWeight: 700, color: "#fff", marginBottom: 20 }}>
            Join the ShudhVayu Movement as a Samarthak.
          </h2>
          <ul className="sans" style={{ color: "rgba(255,255,255,0.85)", fontSize: 14, lineHeight: 2, paddingLeft: 20, marginBottom: 28 }}>
            <li><strong style={{ color: "#fff" }}>Individuals:</strong> contribute between ₹10,000 and ₹5 lakh; ₹10,000 puts one ShudhVayu unit on a car.</li>
            <li><strong style={{ color: "#fff" }}>Institutions:</strong> sponsor ShudhVayu for a neighbourhood, route or community you care about.</li>
            <li><strong style={{ color: "#fff" }}>Companies:</strong> partner with us through CSR, from ₹5 lakh to ₹500 crore.</li>
            <li><strong style={{ color: "#fff" }}>Everyone:</strong> share this page with one person who cares about Delhi's air.</li>
          </ul>
          <DonateCTA style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: C.forest, fontWeight: 700, fontSize: 16, padding: "16px 36px", borderRadius: 12, boxShadow: "0 4px 20px rgba(0,0,0,0.2)" }}>
            <HandHeart size={18} /> Contribute now
          </DonateCTA>
        </div>
      </Section>

      {/* About + contact */}
      <Section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
        <div>
          <Eyebrow>About Swasthgram</Eyebrow>
          <p className="sans" style={{ fontSize: 14, lineHeight: 1.85, color: C.textMid }}>
            Swasthgram Global Foundation works to bring affordable health and clean air to people who need them most. Alongside ShudhVayu, our programmes include <strong style={{ color: C.text }}>Dr. LaBike</strong>, a bike-based mobile lab that takes tests and doctor consultations to villages; <strong style={{ color: C.text }}>Lab in a Box</strong>; and <strong style={{ color: C.text }}>Saksham</strong>, which trains rural youth as lab technicians who serve their own villages.
          </p>
        </div>
        <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, padding: 24 }}>
          <div className="sans" style={{ fontWeight: 700, fontSize: 15, marginBottom: 2 }}>Nancy Taneja</div>
          <div className="sans" style={{ fontSize: 12, color: C.textLight, marginBottom: 14 }}>Project Officer, ShudhVayu | Swasthgram</div>
          <p className="sans" style={{ fontSize: 13, color: C.textMid, lineHeight: 1.7, marginBottom: 16 }}>
            I lead the ShudhVayu Movement's outreach and partnerships, and would be glad to answer questions, share our reports and certificates, or set up a call.
          </p>
          <div className="sans" style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 13 }}>
            <a href="tel:+918750740000" style={{ display: "flex", alignItems: "center", gap: 8, color: C.text }}><Phone size={14} color={C.forest} /> +91 8750740000</a>
            <a href="mailto:shudhvayu@swasthgram.org" style={{ display: "flex", alignItems: "center", gap: 8, color: C.text }}><Mail size={14} color={C.forest} /> shudhvayu@swasthgram.org</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 8, color: C.text }}><Linkedin size={14} color={C.forest} /> LinkedIn</a>
          </div>
        </div>
      </Section>

      <section style={{ background: C.warmBg, padding: "64px 24px" }}>
        <div style={{ maxWidth: 920, margin: "0 auto", background: C.white, border: `1px solid ${C.border}`, borderRadius: 20, overflow: "hidden", display: "flex", flexWrap: "wrap", boxShadow: "0 12px 32px rgba(31,41,55,0.06)" }}>
          <div style={{ flex: "0 0 280px", minWidth: 240, background: C.cream, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
            <img src={newsletterIllustration} alt="" style={{ width: "100%", maxWidth: 280 }} />
          </div>
          <div style={{ flex: "1 1 320px", minWidth: 280, padding: "40px 36px" }}>
            <Eyebrow color={C.gold}>Stay Connected</Eyebrow>
            <h2 style={{ fontFamily: "'Libre Baskerville',Georgia,serif", fontSize: "clamp(22px,3vw,28px)", fontWeight: 700, color: C.text, marginBottom: 10 }}>Subscribe to our newsletter</h2>
            <p className="sans" style={{ fontSize: 14, color: C.textMid, lineHeight: 1.7, marginBottom: 24, maxWidth: 420 }}>
              Campaign updates, new ShudhVayu deployments, and stories from the communities we reach — straight to your inbox.
            </p>
            <div style={{ maxWidth: 360 }}>
              <NewsletterSignup />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
