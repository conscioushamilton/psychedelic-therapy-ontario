import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Breathwork Journey Preparation | Psychedelic Therapy Ontario",
  description:
    "Conscious connected breathwork in Hamilton, Ontario — a substance-free way to reach an altered state and prepare for a psychedelic journey. $250 per 90-minute session.",
};

const howItWorks = [
  {
    title: "Continuous, connected breath",
    body: "You lie down comfortably and breathe in a continuous circle — each inhale flows straight into the exhale with no pause in between, usually through a relaxed, open mouth.",
  },
  {
    title: "Your body chemistry shifts",
    body: "Breathing more fully than usual lowers the carbon dioxide in your blood. Research suggests this physiological shift is closely tied to the altered state that follows.",
  },
  {
    title: "An altered state emerges",
    body: "Many people experience waves of emotion, vivid memories or imagery, strong body sensations, a sense of expansion or oneness, or deep stillness. Every session is different.",
  },
  {
    title: "You hold the dial",
    body: "The intensity follows your breath. Slow down or return to normal breathing and the state softens within minutes — you are always in charge of how deep you go.",
  },
];

const research = [
  "A 2025 study in Communications Psychology found that circular breathwork can produce altered states of consciousness comparable on questionnaires to those of psychedelics, and that the depth of the experience was predicted by drops in CO₂.",
  "A small 2026 randomized study (Frontiers in Psychology) found that a single high-ventilation breathwork session produced more “oceanic boundlessness” and visionary experience than a body-scan meditation.",
  "The research is still early and samples are small — breathwork is not the same as a psychedelic experience, but it shares enough features to be a meaningful rehearsal.",
];

const whyPrepare = [
  "Feel what it is like for your ordinary sense of self to loosen — and practise trusting the process",
  "Learn to ride waves of intensity, emotion, or physical sensation without fighting them",
  "Discover your breath as an anchor you can return to during a challenging moment in a journey",
  "Meet and release stored emotion before the medicine day, so you arrive lighter",
  "Rehearse the lying-down, eyes-closed, music-guided setting of a journey session",
  "Get to know your guide and how we work together when things get big",
];

const sessionFlow = [
  { time: "15 min", label: "Arrival & Intention", body: "Check-in, safety screening, and setting an intention for the session." },
  { time: "40–60 min", label: "Connected Breathing", body: "Guided continuous breathing with an evocative music journey, at a pace you can adjust." },
  { time: "10 min", label: "Rest", body: "Return to natural breath and let the experience settle in stillness." },
  { time: "15 min", label: "Integration", body: "Share what came up and connect it to your upcoming journey." },
];

export default function BreathworkPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-cosmos pt-28 pb-20 px-6">
        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <div className="text-center mb-16">
            <p className="section-label mb-4">Preparation</p>
            <h1 className="font-display text-5xl md:text-7xl font-light">
              <span className="gradient-text-gold italic">Breathwork</span> as a Doorway
            </h1>
            <p className="mt-5 font-body text-mist max-w-2xl mx-auto leading-relaxed">
              Your breath alone can take you into a profoundly altered state. Conscious
              connected breathwork is one of the most powerful ways to prepare body and mind
              for a psychedelic journey — no substance required.
            </p>
          </div>

          <div className="space-y-12">

            {/* Intro */}
            <div className="glass p-8">
              <h2 className="font-display text-3xl text-lavender mb-4">What is Conscious Connected Breathwork?</h2>
              <p className="font-body text-mist leading-relaxed mb-4">
                Conscious connected breathwork is a circular breathing practice in which the inhale
                and exhale are linked without any pause. Sustained for twenty minutes or more, this
                simple pattern can open a non-ordinary state of consciousness — emotional,
                visionary, and deeply embodied.
              </p>
              <p className="font-body text-mist leading-relaxed">
                It is the shared foundation of several well-known approaches, including Rebirthing
                and Holotropic Breathwork. In our sessions we draw on this tradition in a gentle,
                trauma-informed way, always guided by your pace and your body.
              </p>
            </div>

            {/* Co-facilitation & receipts */}
            <div className="glass-gold p-8">
              <h2 className="font-display text-3xl text-gold mb-4">Two Guides, One Session</h2>
              <p className="font-body text-mist leading-relaxed mb-4">
                I pair up with certified breathwork facilitators to offer this experience. They
                bring specialised training in guiding the breath; I bring the psychotherapy container — so you are supported
                both in the body and in whatever comes up emotionally.
              </p>
              <p className="font-body text-mist leading-relaxed">
                Because breathwork is integrated as part of psychotherapy, I can provide a
                psychotherapy receipt for your session.
              </p>
            </div>

            {/* How it works */}
            <div>
              <h2 className="font-display text-3xl text-teal mb-6 text-center">How the Breath Creates an Altered State</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {howItWorks.map((s, i) => (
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

            {/* Why prepare */}
            <div className="glass p-8">
              <h2 className="font-display text-3xl text-rose mb-2">Why It Prepares You for a Journey</h2>
              <p className="font-body text-mist/60 text-sm mb-6">
                The skills that make a psychedelic journey go well — surrender, curiosity, and
                staying with intensity — can be practised with the breath first.
              </p>
              <ul className="space-y-3">
                {whyPrepare.map((w) => (
                  <li key={w} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-rose shrink-0" />
                    <span className="font-body text-sm text-star/80 leading-relaxed">{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Session flow */}
            <div>
              <h2 className="font-display text-3xl text-gold mb-6 text-center">What a Session Looks Like</h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                {sessionFlow.map((s) => (
                  <div key={s.label} className="glass p-6 border border-gold/20">
                    <p className="section-label mb-2">{s.time}</p>
                    <h3 className="font-display text-lg text-gold mb-2">{s.label}</h3>
                    <p className="font-body text-xs text-mist leading-relaxed">{s.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div className="glass-gold p-8 text-center">
              <p className="section-label mb-3">Individual Session</p>
              <p className="font-display text-5xl text-gold font-light mb-1">
                $250 <span className="text-xl text-mist">/ 90 min</span>
              </p>
              <p className="font-body text-sm text-mist leading-relaxed mt-4 max-w-xl mx-auto">
                One-on-one guided breathwork, co-facilitated with a certified breathwork
                facilitator. Each session includes intention-setting, about 40–60 minutes of
                guided breathing, rest, and integration. Book it on its own, or as extra
                preparation before your medicine journey.
              </p>
              <p className="font-body text-xs text-gold/80 mt-3">
                Psychotherapy receipts available.
              </p>
            </div>

            {/* Safety */}
            <div className="glass p-8 border border-rose/20">
              <h2 className="font-display text-2xl text-rose mb-4">Is It Right for Me?</h2>
              <p className="font-body text-sm text-mist leading-relaxed mb-3">
                Breathwork is safe for most healthy adults, but because it is physically
                activating, it is <strong className="text-star">not recommended</strong> if you
                are pregnant, or have epilepsy or a seizure history, cardiovascular disease
                (including past heart attack, stroke, or aneurysm), uncontrolled high blood
                pressure, glaucoma or a detached retina, or have had recent surgery. Please talk
                with me — and your doctor — if you have any of these, or a history of psychosis
                or severe mental health conditions.
              </p>
              <p className="font-body text-sm text-mist leading-relaxed mb-3">
                Tingling, changes in temperature, or temporary tightness in the hands or face are
                common and pass once the breath returns to normal.
              </p>
              <p className="font-body text-xs text-mist/50 leading-relaxed">
                Breathwork is a wellness and preparation practice, not a medical treatment.
                We&apos;ll go through a health screening before your first session.
              </p>
            </div>

            {/* CTA */}
            <div className="text-center pt-4">
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-gold/40 text-gold font-medium hover:bg-gold/10 transition-all btn-glow"
              >
                Book a Breathwork Session
              </a>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
