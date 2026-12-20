import type { Locale } from "@/lib/i18n";
import { workstreams } from "@/lib/workstreams";

const icons = [
  "M8 4h8v4H8z M3 16h7v5H3z M14 16h7v5h-7z M12 8v4 M6 16v-4h12v4",
  "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M3 12h18 M12 3q-8 9 0 18 8-9 0-18",
  "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
];

export default function Workstreams({ locale = "zh" }: { locale?: Locale }) {
  const copy = workstreams[locale];
  return (
    <section className="about-workstreams" aria-labelledby={`${locale}-workstreams-title`}>
      <div className="about-section-label"><p className="eyebrow">{copy.eyebrow}</p><h2 id={`${locale}-workstreams-title`}>{copy.heading}</h2></div>
      <div className="about-showcase-content">
        {locale === "zh" ? (
          <div className="experience-list">
            {copy.pillars.map((pillar, index) => (
              <details key={pillar.title} open>
                <summary>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[index]} /></svg>
                  <span><strong>{pillar.title}</strong>{pillar.services}</span>
                </summary>
                <ul>{pillar.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </details>
            ))}
          </div>
        ) : <>
          <p className="workstreams-intro">{copy.intro}</p>
          <div className="about-stream-list">
            {copy.pillars.map((pillar) => (
              <article className="about-stream" key={pillar.title}>
                <div>
                  <h3>{pillar.title}</h3>
                  <p className="workstreams-services">{pillar.services}</p>
                  <ul>{pillar.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </>}
        <a className="about-more-link" href={copy.companyHref} target="_blank" rel="noreferrer">{copy.companyLink}</a>
      </div>
    </section>
  );
}
