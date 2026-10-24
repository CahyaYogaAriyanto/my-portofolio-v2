import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/projects';
import { useLang } from '../context/LanguageContext';
import './ProjectCard.css';

interface Props {
  project: Project;
  onOpen: () => void;
}

export default function ProjectCard({ project, onOpen }: Props) {
  const { lang } = useLang();
  const isMobile = project.type === 'mobile';
  const detailLabel = lang === 'id' ? 'Lihat detail' : 'View details';

  return (
    <article className="project-card">
      <button
        className={`project-preview ${isMobile ? 'project-preview-mobile' : ''}`}
        style={{ backgroundColor: project.accent }}
        onClick={onOpen}
        aria-label={`${detailLabel}: ${project.title}`}
      >
        <span className="project-type">{isMobile ? 'MOBILE APP' : 'WEBSITE'}</span>
        <img src={project.imageSrc} alt={project.title} loading="lazy" decoding="async" />
      </button>
      <div className="project-info">
        <ul className="project-tags" aria-label={lang === 'id' ? 'Teknologi' : 'Technologies'}>
          {project.tech.map((tech, index) => (
            <li key={tech} style={index === 0 ? { backgroundColor: project.accent } : undefined}>{tech}</li>
          ))}
        </ul>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-actions">
          <button className="project-details" onClick={onOpen}>{detailLabel} <ArrowRight size={16} /></button>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-external" aria-label={`${lang === 'id' ? 'Buka' : 'Open'} ${project.title}`}><ArrowUpRight size={20} /></a>
          )}
        </div>
      </div>
    </article>
  );
}
