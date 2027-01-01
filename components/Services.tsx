const services = [
  {
    icon: "✦",
    color: "text-lavender",
    border: "border-lavender/20",
    title: "Individual Preparation & Integration",
    substances: "",
    description:
      "Psychotherapy before and after a psychedelic experience, tailored to your intention. Whether exploring healing, growth, or spiritual deepening — you will not be alone in making sense of it.",
    details: [
      "1 hr intake",
      "2 hr preparation session",
      "2 hr integration session",
      "Follow-up integration sessions as needed",
      "Optional Lumenate Nova light session (no substances)",
    ],
  },
  {
    icon: "◈",
    color: "text-rose",
    border: "border-rose/20",
    title: "Relationship Integration",
    substances: "Partners",
    description:
      "Drawing on 5 years of relationship therapy experience, I help partners prepare for and integrate experiences, opening new depths of connection, communication, and healing.",
    details: [
      "Individual preparation first",
      "Joint preparation sessions",
      "Joint integration sessions",
      "Ongoing relationship work",
    ],
  },
  {
    icon: "❋",
    color: "text-gold",
    border: "border-gold/20",
    title: "Cannabis-Assisted Therapy",
    substances: "Cannabis · Legal in Ontario",
    description:
      "A guided, intentional journey with a legal plant medicine, held in the same careful container of preparation and integration as all of my work.",
    details: [
      "Preparation session",
      "2.5–3 hr guided journey",
      "Integration session",
      "Individual $500–$800 · Group $250–$400",
      "Online or in person",
      "Psychotherapy receipts available",
    ],
    href: "/cannabis",
  },
  {
    icon: "⊹",
    color: "text-teal",
    border: "border-teal/20",
    title: "Group & Community Circles",
    substances: "Community Integration",
    description:
      "Community integration events bringing together those on the path of psychedelic healing. Sign up for the newsletter to be notified.",
    details: [
      "Community integration circles",
      "Harm reduction education",
      "Peer connection & sharing",
      "Newsletter for upcoming events",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-28 px-6 bg-cosmic-alt overflow-hidden">
      <div className="orb orb-purple w-96 h-96 -bottom-20 -left-20 opacity-15" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="section-label mb-4">Services</p>
          <h2 className="font-display text-5xl md:text-6xl font-light">
            Your <span className="gradient-text-gold italic">Journey</span> Begins Here
          </h2>
          <p className="mt-4 font-body text-mist max-w-xl mx-auto leading-relaxed">
            Psychotherapy to prepare for and integrate psychedelic experiences.
            I don&apos;t supply substances or take part in dosing sessions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((s) => (
            <div key={s.title} className={`glass p-8 border ${s.border} hover:scale-[1.01] transition-transform`}>
              <div className={`text-3xl mb-4 ${s.color}`}>{s.icon}</div>
              <h3 className={`font-display text-2xl font-medium mb-1 ${s.color}`}>
                {s.title}
              </h3>
              <p className="section-label mb-4">{s.substances}</p>
              <p className="font-body text-mist text-sm leading-relaxed mb-5">
                {s.description}
              </p>
              <ul className="space-y-2">
                {s.details.map((d, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-star/70 font-body">
                    <span className={`w-1 h-1 rounded-full ${s.color} bg-current`} />
                    {d}
                  </li>
                ))}
              </ul>
              {s.href && (
                <a
                  href={s.href}
                  className={`inline-block mt-6 text-sm ${s.color} underline underline-offset-4 hover:opacity-80 transition-opacity`}
                >
                  Learn more →
                </a>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
