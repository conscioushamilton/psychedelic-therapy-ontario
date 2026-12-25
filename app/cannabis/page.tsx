import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Cannabis-Assisted Therapy | Psychedelic Therapy Ontario",
  description:
    "Cannabis-assisted therapy in Hamilton, Ontario — a guided, legal journey with cannabis, held inside a full container of screening, preparation, and integration.",
};

const whatItIs = [
  {
    title: "A different way to use a familiar plant",
    body: "Most people know cannabis as something to relax with. Taken at a higher, intentional dose, lying down with eyeshades and a guided music journey, it can open a non-ordinary state — emotional, embodied, and often surprisingly insightful.",
  },
  {
    title: "Inward, not recreational",
    body: "What turns this into therapeutic work is the container: a clear intention, a safe and quiet setting, a guide who stays with you the whole time, and integration afterwards so what you discover can actually change your life.",
  },
  {
    title: "Strongly body-centred",
    body: "Many people describe cannabis journeys as deeply somatic — sensations, movement, emotion and memory moving through the body. This makes it a natural fit for the somatic, non-directive way I work.",
  },
  {
    title: "Legal in Ontario",
    body: "Cannabis is legal for adults 19 and over in Ontario. Unlike psilocybin or MDMA, it lets you explore an altered state in a guided setting with a fully legal plant.",
  },
];

const whoFor = [
  "People curious about psychedelic work who want a gentler, legal first step",
  "Rehearsing surrender, curiosity and staying with intensity before a psilocybin or MDMA journey",
  "Exploring stuck emotion, grief, or patterns held in the body",
  "Deepening self-understanding, creativity, and connection",
  "Experienced cannabis users who want to relate to the plant with more intention",
];

const journey = [
  { time: "Session 1", label: "Preparation", body: "Health and mental-health screening, clarifying your intention, practising grounding and breath, and planning dose, setting and music together." },
  { time: "Session 2 · 2.5–3 hr", label: "Journey Session", body: "Arrival and intention, then lying down with eyeshades and music for the journey itself, and a gentle closing. I stay with you throughout." },
  { time: "Session 3", label: "Integration", body: "Making sense of what came up and turning insight into concrete, lasting change." },
];

const formats = [
  {
    title: "In Person",
    body: "Sessions in a calm, private space in Hamilton, set up for comfort with a mat, blankets, eyeshades and a curated music journey.",
  },
  {
    title: "Small Group",
    body: "Journey alongside a small group in a shared, held space, with the same preparation and integration. Ask about upcoming group dates.",
  },
  {
    title: "Online",
    body: "Journey from the comfort of your own home, anywhere in Ontario, with me present by secure video the whole time. We'll prepare your space together, and a trusted person nearby at home is recommended.",
  },
];

const howItWorks = [
  "You bring your own cannabis, bought legally from an authorized Ontario retailer. I do not sell, supply, or provide cannabis.",
  "We plan the type and amount of cannabis carefully together in preparation, starting low and going slow — especially if you are new to higher doses.",
  "Because cannabis-assisted work is integrated as part of psychotherapy, I can provide a psychotherapy receipt for your sessions.",
  "You remain in charge of your experience. The journey is self-directed; I offer presence, grounding, and support if things get intense.",
  "Effects can linger for several hours. Please don't drive for the rest of the day — for in-person sessions, arrange a ride home in advance.",
];

const research = [
  "Cannabis-assisted psychotherapy is a young field. A 2023 case report in Frontiers in Psychiatry described ten sessions of cannabis-assisted psychotherapy with a client living with dissociative PTSD, with marked improvement that lasted more than two years.",
  "In a 2022 survey of cannabis users, many expected that a guided, intentional cannabis session could bring on psychedelic-like experiences such as a sense of boundlessness and could ease low mood. These were expectations, not measured outcomes.",
  "The evidence is still early, small, and mixed. Cannabis is not a proven treatment for any mental-health condition, and this work is offered as harm reduction and a complement to — not a replacement for — medical or psychiatric care.",
];

export default function CannabisPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-cosmos pt-28 pb-20 px-6">
        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <div className="text-center mb-16">
            <p className="section-label mb-4">Services</p>
            <h1 className="font-display text-5xl md:text-7xl font-light">
              <span className="gradient-text-gold italic">Cannabis</span>-Assisted Therapy
            </h1>
            <p className="mt-5 font-body text-mist max-w-2xl mx-auto leading-relaxed">
              A guided, intentional journey with a legal plant medicine — held inside the same
              careful container of screening, preparation, and integration as all of my
              psychedelic work.
            </p>
          </div>

          <div className="space-y-12">

            {/* What it is */}
            <div>
              <h2 className="font-display text-3xl text-teal mb-6 text-center">What Is Cannabis-Assisted Therapy?</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {whatItIs.map((s, i) => (
                  <div key={s.title} className="glass p-7 border border-teal/20">
                    <span className="font-display text-4xl font-light text-teal opacity-40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-xl font-medium text-teal mt-2 mb-2">{s.title}</h3>
                    <p className="font-body text-sm text-mist leading-relaxed">{s.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Who it's for */}
            <div className="glass p-8">
              <h2 className="font-display text-3xl text-rose mb-2">Who It May Be For</h2>
              <p className="font-body text-mist/60 text-sm mb-6">
                Cannabis journeys can stand on their own, or serve as preparation for a
                psilocybin or MDMA journey.
              </p>
              <ul className="space-y-3">
                {whoFor.map((w) => (
                  <li key={w} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-rose shrink-0" />
                    <span className="font-body text-sm text-star/80 leading-relaxed">{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Journey structure */}
            <div>
              <h2 className="font-display text-3xl text-gold mb-6 text-center">Your Journey, Step by Step</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {journey.map((s) => (
                  <div key={s.label} className="glass p-6 border border-gold/20">
                    <p className="section-label mb-2">{s.time}</p>
                    <h3 className="font-display text-lg text-gold mb-2">{s.label}</h3>
                    <p className="font-body text-xs text-mist leading-relaxed">{s.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Online & in person */}
            <div>
              <h2 className="font-display text-3xl text-lavender mb-6 text-center">In Person, Group or Online</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {formats.map((f) => (
                  <div key={f.title} className="glass p-7 border border-lavender/20">
                    <h3 className="font-display text-2xl text-lavender mb-2">{f.title}</h3>
                    <p className="font-body text-sm text-mist leading-relaxed">{f.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div className="glass-gold p-8 text-center">
              <p className="section-label mb-3">The Whole Process</p>
              <p className="font-body text-sm text-mist leading-relaxed max-w-xl mx-auto mb-8">
                One preparation session, one 2.5–3 hour journey, and one integration session.
              </p>
              <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
                <div>
                  <p className="section-label mb-2">Individual</p>
                  <p className="font-display text-5xl text-gold font-light">$500–$800</p>
                </div>
                <div>
                  <p className="section-label mb-2">Group</p>
                  <p className="font-display text-5xl text-gold font-light">$250–$400</p>
                  <p className="font-body text-xs text-mist mt-1">per person</p>
                </div>
              </div>
              <p className="font-body text-xs text-gold/80 mt-6">
                Psychotherapy receipts available.
              </p>
            </div>

            {/* How sessions work */}
            <div className="glass-gold p-8">
              <h2 className="font-display text-3xl text-gold mb-5">How Sessions Work</h2>
              <ul className="space-y-3">
                {howItWorks.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    <span className="font-body text-sm text-star/80 leading-relaxed">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Research */}
            <div className="glass p-8">
              <h2 className="font-display text-3xl text-lavender mb-5">What the Research Says</h2>
              <ul className="space-y-3">
                {research.map((r) => (
                  <li key={r} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-lavender shrink-0" />
                    <span className="font-body text-sm text-star/80 leading-relaxed">{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Safety */}
            <div className="glass p-8 border border-rose/20">
              <h2 className="font-display text-2xl text-rose mb-4">Is It Right for Me?</h2>
              <p className="font-body text-sm text-mist leading-relaxed mb-3">
                Cannabis-assisted work is <strong className="text-star">not recommended</strong> if
                you are under 19, pregnant or breastfeeding, or have a personal or family history
                of psychosis, schizophrenia, or bipolar disorder — Health Canada advises that
                people with a family history of psychosis avoid cannabis. THC raises heart rate
                and blood pressure, so please talk with me and your doctor first if you have
                heart disease, high blood pressure, or a history of stroke.
              </p>
              <p className="font-body text-sm text-mist leading-relaxed mb-3">
                Let me know about any medications you take and any history of problematic
                cannabis use. Anxiety, a racing heart, or feeling overwhelmed can happen,
                especially at higher doses — they pass with time, and you will not be alone
                with them.
              </p>
              <p className="font-body text-xs text-mist/50 leading-relaxed">
                Cannabis-assisted therapy is a harm reduction and wellness practice, not a medical
                treatment. We&apos;ll go through a full screening before any journey, and I may
                suggest a different path if this isn&apos;t the right fit.
              </p>
            </div>

            {/* CTA */}
            <div className="text-center pt-4">
              <p className="font-body text-sm text-mist mb-2">
                Book a free consult to talk through whether a cannabis journey is right for you.
              </p>
              <p className="font-body text-xs text-gold/80 mb-5">
                Psychotherapy receipts available.
              </p>
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-gold/40 text-gold font-medium hover:bg-gold/10 transition-all btn-glow"
              >
                Book a Free Consult
              </a>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
