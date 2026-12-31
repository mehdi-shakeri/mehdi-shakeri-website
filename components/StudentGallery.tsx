import Photo from "@/components/Photo";
import { listStudentPhotos } from "@/lib/images";

type Props = {
  title: string;
  text: string;
  folder: "classes" | "projects" | "awards";
  /** Example file names, shown as placeholders while the folder is empty. */
  examples: string[];
};

export default function StudentGallery({ title, text, folder, examples }: Props) {
  const photos = listStudentPhotos(folder);

  return (
    <section className="container page-section" id={folder}>
      <h2 className="section-title">{title}</h2>
      <p className="section-text student-gallery-text">{text}</p>
      <div className="project-gallery">
        {photos.map((photo) => (
          <figure className="student-photo" key={photo.src}>
            <div className="project-image">
              <Photo src={photo.src} alt={photo.caption} file="" />
            </div>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
        {photos.length === 0 &&
          examples.map((name) => (
            <div className="project-image" key={name}>
              <Photo src={null} alt={title} file={`students/${folder}/${name}`} />
            </div>
          ))}
      </div>
    </section>
  );
}
