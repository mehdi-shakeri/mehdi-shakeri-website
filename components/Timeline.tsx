type Entry = {
  title: string;
  place: string;
  period: string;
  points: string[];
};

export default function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <div className="timeline">
      {entries.map((entry) => (
        <article
          className="timeline-entry"
          key={`${entry.title}-${entry.place}`}
        >
          <p className="timeline-period">{entry.period}</p>
          <div>
            <h3>{entry.title}</h3>
            <p className="timeline-place">{entry.place}</p>
            <ul>
              {entry.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
