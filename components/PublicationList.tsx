import type { Publication } from "@/lib/cv";

export default function PublicationList({ papers }: { papers: Publication[] }) {
  return (
    <div className="publication-list">
      {papers.map((paper) => (
        <article className="publication" key={paper.title}>
          <p className="publication-year">{paper.year}</p>
          <div>
            <h3>{paper.title}</h3>
            <p className="publication-authors">
              {paper.authors.map((author, index) => (
                <span key={author}>
                  {index > 0 && ", "}
                  {author === "Mehdi Shakeri" ? (
                    <strong>{author}</strong>
                  ) : (
                    author
                  )}
                </span>
              ))}
            </p>
            <p className="publication-venue">{paper.venue}</p>
            {paper.doi && (
              <a
                className="text-link"
                href={`https://doi.org/${paper.doi}`}
                target="_blank"
                rel="noreferrer"
              >
                DOI: {paper.doi} ↗
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
