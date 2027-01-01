const substances = [
  "Psilocybin",
  "MDMA",
  "Ketamine",
  "5-MeO-DMT",
  "Cannabis",
];

const sessionSteps = [
  { label: "Intake", duration: "1 hr" },
  { label: "Preparation", duration: "2 hr" },
  { label: "Integration", duration: "2 hr" },
  { label: "Follow-up", duration: "as needed" },
];

export default function HowIWork() {
  return (
    <section id="how-i-work" className="relative py-28 px-6 bg-cosmic overflow-hidden">
      <div className="orb orb-teal w-80 h-80 top-10 -right-20 opacity-10" />
      <div className="orb orb-rose w-64 h-64 bottom-10 -left-16 opacity-10" />

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <p className="section-label mb-4">How I Work</p>
          <h2 className="font-display text-5xl md:text-6xl font-light">
            How I Work <span className="gradient-text-gold italic">with Clients</span>
          </h2>
        </div>

        <div className="space-y-6">
          {/* Legal context */}
          <div className="glass p-8">
            <h3 className="font-display text-2xl text-lavender mb-4">The Legal Landscape</h3>
            <p className="font-body text-mist leading-relaxed mb-4">
              Legal pathways to psychedelic-assisted therapy in Canada include Health Canada approved
              clinical trials, the Special Access Program, section 56(1) exemptions and ketamine
              clinics. The process can be cumbersome and costly. If you are only
              interested in the legal path, please take a look at the amazing work{" "}
              <a
                href="https://therapsil.ca"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal hover:text-teal-light underline underline-offset-4 transition-colors"
              >
                TheraPsil
              </a>{" "}
              has been doing.
            </p>
            <p className="font-body text-mist leading-relaxed">
              My role is psychotherapy: preparation before a psychedelic experience and integration
              after it. I don&apos;t supply, sell, recommend or help obtain substances, I don&apos;t advise on
              dosing, and I&apos;m not present while clients are under the influence outside a legal
              program with a medical professional on site.
            </p>
          </div>

          {/* Unique position */}
          <div className="glass-gold p-8">
            <h3 className="font-display text-2xl text-gold mb-4">Grounded in Clinical Practice</h3>
            <p className="font-body text-mist leading-relaxed mb-4">
              I led a ketamine-assisted therapy program at a Hamilton clinic from its launch in 2022,
              and I had the privilege of being invited to CRPO&apos;s psychedelic-assisted therapy
              working group in 2023–2024.
            </p>
            <p className="font-body text-mist leading-relaxed">
              That said, I deeply acknowledge the many experienced practitioners and pioneers who
              came before, and I am profoundly grateful for their work.
            </p>
          </div>

          {/* Substances & session */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass p-8">
              <h3 className="font-display text-2xl text-rose mb-5">Experiences I Help Integrate</h3>
              <ul className="space-y-3">
                {substances.map((s) => (
                  <li key={s} className="flex items-center gap-3 font-body text-sm text-mist">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-body text-xs text-mist/50 leading-relaxed">
                Preparation and integration for other experiences too. For medical questions, I&apos;ll encourage you to talk with a physician.
              </p>
            </div>

            <div className="glass p-8">
              <h3 className="font-display text-2xl text-teal mb-5">Session Structure</h3>
              <div className="space-y-3">
                {sessionSteps.map((s, i) => (
                  <div key={s.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-lg text-teal/40">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-body text-sm text-mist">{s.label}</span>
                    </div>
                    <span className="section-label text-mist/50">{s.duration}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-5 border-t border-lavender/10 font-body text-xs text-mist/50 leading-relaxed space-y-1">
                <p>I do not supply, sell, recommend or help obtain substances, and I do not advise on dosing.</p>
              </div>
            </div>
          </div>

          {/* Associates note */}
          <div className="glass p-6 text-center">
            <p className="font-body text-sm text-mist leading-relaxed">
              If you wish to work with a male-female dyad or a female practitioner,
              please visit the{" "}
              <span className="text-lavender font-medium">Associates</span> section for referrals to my colleagues.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
