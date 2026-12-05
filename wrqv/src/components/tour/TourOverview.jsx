import Reveal from '../ui/Reveal.jsx';

export default function TourOverview({ lede, facts }) {
  return (
    <section className="section tour-overview">
      <Reveal as="p" className="tour-overview__lede">
        {lede}
      </Reveal>
      <Reveal as="dl" className="tour-facts">
        {facts.map(([term, detail]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
