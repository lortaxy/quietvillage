import Reveal from '../ui/Reveal.jsx';
import TourOption from './TourOption.jsx';

export default function TourOptions({ groups, onEnquire }) {
  let optionIndex = 0;

  return (
    <section id="options" className="section tour-options">
      {groups.map((group) => (
        <div key={group.title}>
          <Reveal as="h2" className="tour-options__group-title">
            {group.title}
          </Reveal>
          {group.options.map((option) => {
            const index = optionIndex++;
            return (
              <TourOption
                key={option.tourName}
                option={option}
                reversed={index % 2 === 1}
                onEnquire={onEnquire}
              />
            );
          })}
        </div>
      ))}
    </section>
  );
}
