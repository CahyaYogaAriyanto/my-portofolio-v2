import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { Project } from '../data/projects';
import { useLang } from '../context/LanguageContext';
import './ProjectGallery.css';

const detailImages = import.meta.glob<string>('../assets/project_detail/**/*.{png,jpg,jpeg}', {
  eager: true, import: 'default',
});

interface Props {
  project: Project;
  onClose: () => void;
}

export default function ProjectGallery({ project, onClose }: Props) {
  const { lang } = useLang();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const images = Object.entries(detailImages)
    .filter(([path]) => path.includes(`/${project.detailFolder}/`))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, src]) => src);
  if (images.length === 0) images.push(project.imageSrc);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    dialog?.showModal();
    document.body.classList.add('modal-open');
    return () => {
      dialog?.close();
      document.body.classList.remove('modal-open');
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  const navigate = (direction: number) => setIndex((current) => (current + direction + images.length) % images.length);

  return createPortal(
    <dialog
      ref={dialogRef}
      className="project-gallery"
      aria-labelledby="gallery-title"
      onCancel={onClose}
      onClick={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const outside = event.clientX < bounds.left || event.clientX > bounds.right
          || event.clientY < bounds.top || event.clientY > bounds.bottom;
        if (event.target === event.currentTarget && outside) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') { event.preventDefault(); navigate(-1); }
        if (event.key === 'ArrowRight') { event.preventDefault(); navigate(1); }
      }}
    >
      <header>
        <div className="project-gallery-heading">
          <span className="project-gallery-label">{lang === 'id' ? 'DETAIL PROYEK' : 'PROJECT DETAILS'}</span>
          <h2 id="gallery-title">{project.title}</h2>
        </div>
        <div className="project-gallery-tools">
          <p className="project-gallery-counter" aria-live="polite">{String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</p>
          <button onClick={onClose} aria-label={lang === 'id' ? 'Tutup galeri' : 'Close gallery'}><X /></button>
        </div>
      </header>
      <div className="project-gallery-image" data-single={images.length === 1}>
        {images.length > 1 && <button onClick={() => navigate(-1)} aria-label={lang === 'id' ? 'Gambar sebelumnya' : 'Previous image'}><ArrowLeft /></button>}
        <figure className="project-gallery-canvas">
          <img src={images[index]} alt={`${project.title} — ${index + 1}`} />
        </figure>
        {images.length > 1 && <button onClick={() => navigate(1)} aria-label={lang === 'id' ? 'Gambar berikutnya' : 'Next image'}><ArrowRight /></button>}
      </div>
      {images.length > 1 && (
        <div className="project-gallery-thumbnails">
          {images.map((src, imageIndex) => (
            <button key={src} aria-label={`${lang === 'id' ? 'Lihat gambar' : 'View image'} ${imageIndex + 1}`} aria-pressed={index === imageIndex} onClick={() => setIndex(imageIndex)}>
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </dialog>, document.body,
  );
}
