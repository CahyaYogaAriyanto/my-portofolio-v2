import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/projects';
import { useTranslation } from '../hooks/useTranslation';
import './ProjectCard.css';

interface Props {
  project: Project;
  onOpen: () => void;
}

export default function ProjectCard({ project, onOpen }: Props) {
  const { t } = useTranslation();
  const content = t.projects.content[project.title as keyof typeof t.projects.content];
  const isMobile = project.type === 'mobile';
  const detailLabel = t.projectUI.details;

  return (
    <article className="project-card">
      <button
        className={`project-preview ${isMobile ? 'project-preview-mobile' : ''}`}
        style={{ backgroundColor: project.accent }}
        onClick={onOpen}
        aria-label={`${detailLabel}: ${content.title}`}
      >
        <span className="project-type">{isMobile ? t.projectUI.mobileApp : t.projectUI.website}</span>
        <img src={project.imageSrc} alt={content.title} loading="lazy" decoding="async" />
      </button>
      <div className="project-info">
        <ul className="project-tags" aria-label={t.projectUI.technologies}>
          {project.tech.map((tech, index) => (
            <li key={tech} style={index === 0 ? { backgroundColor: project.accent } : undefined}>{tech}</li>
          ))}
        </ul>
        <h3>{content.title}</h3>
        <p>{content.description}</p>
        <div className="project-actions">
          <button className="project-details" onClick={onOpen}>{detailLabel} <ArrowRight size={16} /></button>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-external" aria-label={`${t.projectUI.open} ${content.title}`}><ArrowUpRight size={20} /></a>
          )}
        </div>
      </div>
    </article>
  );
}
