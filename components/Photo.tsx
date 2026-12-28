import { ImageIcon } from "lucide-react";

type Props = {
  src: string | null;
  alt: string;
  /** Where to save the real photo. Shown only while developing. */
  file: string;
  /** Show the whole photo instead of cropping it to fill the frame. */
  contain?: boolean;
};

/** Shows the photo, or a placeholder until the file is added to public/. */
export default function Photo({ src, alt, file, contain }: Props) {
  if (src) {
    return (
      <img src={src} alt={alt} className={contain ? "photo-contain" : undefined} />
    );
  }

  return (
    <div className="photo-placeholder" role="img" aria-label={`${alt} (photo coming soon)`}>
      <ImageIcon size={38} strokeWidth={1.4} aria-hidden="true" />
      <span>Photo coming soon</span>
      {process.env.NODE_ENV === "development" && <code>public/{file}.jpg</code>}
    </div>
  );
}
