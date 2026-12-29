import Image from "next/image";

const STATEMENTS = [
  { title: "Our Mission", image: "family", alt: "A family standing together in a car showroom", from: "left", text: "To make buying and selling a vehicle straightforward, with clear listings, prices you can see and help from a person when you have a question." },
  { title: "Our Vision", image: "workshop", alt: "A mechanic checking a car in a workshop", from: "right", text: "To be the first place people look for anything they drive or ride, from a family car to a golf cart, a dirt bike or the part that keeps it running." },
];

const VALUES = [
  { title: "Clear information", text: "Photos, price and details on the listing, so you can compare before you contact us." },
  { title: "Straight answers", text: "Ask about any item. We tell you what we know about it." },
  { title: "No surprises", text: "We confirm the details with you before you pay." },
];

export function MissionVision() {
  return (
    <section aria-label="Our mission and vision" className="mt-16 bg-panel py-14">
      <div className="mx-auto max-w-[1218px] px-6">
        <div className="grid gap-5 md:grid-cols-2">
          {STATEMENTS.map((s) => (
            <article key={s.title} data-reveal={s.from} className="overflow-clip rounded-[14px] bg-paper shadow-card">
              <div className="relative aspect-[16/9]">
                <Image src={`/images/company/${s.image}.jpg`} alt={s.alt} fill sizes="(min-width: 768px) 585px, 100vw" className="object-cover" />
              </div>
              <div className="border-t-4 border-brand-red p-6">
                <h2 className="headline text-2xl text-dark">{s.title}</h2>
                <p className="mt-2 text-base leading-7 text-dark">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
        <ul className="mt-5 grid gap-5 md:grid-cols-3">
          {VALUES.map((v) => (
            <li key={v.title} className="rounded-[14px] bg-dark p-6 text-paper">
              <h3 className="headline text-lg">{v.title}</h3>
              <p className="mt-2 text-sm leading-6 text-paper/80">{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
