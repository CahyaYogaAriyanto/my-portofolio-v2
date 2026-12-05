import { useState } from 'react';
import { projects, type Project } from '../data/projects';
import { useTranslation } from '../hooks/useTranslation';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import ProjectCard from './ProjectCard';
import ProjectCarousel from './ProjectCarousel';
import ProjectGallery from './ProjectGallery';
import ProjectViewToggle, { type ProjectView } from './ProjectViewToggle';
import SectionTitle from './SectionTitle';
import './ProjectsSection.css';

type Filter = 'all' | 'website' | 'mobile';

export default function ProjectsSection() {
  const { t } = useTranslation();
  const { ref, isVisible } = useScrollAnimation();
  const [filter, setFilter] = useState<Filter>('all');
  const [view, setView] = useState<ProjectView>('horizontal');
  const horizontal = view === 'horizontal';
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const filtered = projects.filter((project) => filter === 'all' || project.type === filter);
  const filters: { value: Filter; label: string }[] = [
    { value: 'all', label: t.projects.filterAll },
    { value: 'website', label: t.projects.filterWebsite },
    { value: 'mobile', label: t.projects.filterMobile },
  ];

  return (
    <section ref={ref} className={`projects-section scroll-animate ${isVisible ? 'visible' : ''}`}>
      <SectionTitle title={t.projects.sectionTitle} description={t.projects.sectionDesc} />
      <div className="project-toolbar">
        <div className="project-filters" aria-label={t.projectUI.projectType}>
          {filters.map(({ value, label }) => (
            <button key={value} aria-pressed={filter === value} onClick={() => {
              setFilter(value);
            }}>{label}</button>
          ))}
        </div>
        <ProjectViewToggle value={view} onChange={(nextView) => {
          setView(nextView);
        }} />
      </div>
      {horizontal ? <ProjectCarousel key={filter} projects={filtered} onOpen={setSelectedProject} /> : <div
        key={`${filter}-${view}`}
        className="project-track project-track-vertical"
        role="region"
        aria-label={t.projects.sectionTitle}
      >
        {filtered.map((project) => (
          <ProjectCard key={project.title} project={project} onOpen={() => setSelectedProject(project)} />
        ))}
      </div>}
      {selectedProject && <ProjectGallery project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
