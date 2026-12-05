import Reveal from '../ui/Reveal.jsx';

export default function GuestQuote({ quote }) {
  return (
    <section className="section guest-quote">
      <Reveal as="figure">
        <blockquote>“{quote.text}”</blockquote>
        <figcaption>{quote.author}, Tripadvisor</figcaption>
      </Reveal>
    </section>
  );
}
