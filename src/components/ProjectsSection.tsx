import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { projects, type Project } from '../data/projects';
import { useLang } from '../context/LanguageContext';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import ProjectCard from './ProjectCard';
import ProjectGallery from './ProjectGallery';
import ProjectViewToggle, { type ProjectView } from './ProjectViewToggle';
import SectionTitle from './SectionTitle';
import './ProjectsSection.css';

type Filter = 'all' | 'website' | 'mobile';

export default function ProjectsSection() {
  const { lang, t } = useLang();
  const { ref, isVisible } = useScrollAnimation();
  const trackRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const [view, setView] = useState<ProjectView>('horizontal');
  const horizontal = view === 'horizontal';
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const filtered = projects.filter((project) => filter === 'all' || project.type === filter);
  const filters: { value: Filter; label: string }[] = [
    { value: 'all', label: t.projects.filterAll },
    { value: 'website', label: t.projects.filterWebsite },
    { value: 'mobile', label: t.projects.filterMobile },
  ];

  const scrollToCard = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.children[0] as HTMLElement;
    const card = track.children[index] as HTMLElement;
    track.scrollTo({
      left: card.offsetLeft - first.offsetLeft,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  const updateActiveCard = () => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.children[0] as HTMLElement;
    const step = first.offsetWidth + 24;
    setActiveIndex(Math.min(filtered.length - 1, Math.round(track.scrollLeft / step)));
  };

  return (
    <section ref={ref} className={`projects-section scroll-animate ${isVisible ? 'visible' : ''}`}>
      <SectionTitle title={t.projects.sectionTitle} description={t.projects.sectionDesc} />
      <div className="project-toolbar">
        <div className="project-filters" aria-label={lang === 'id' ? 'Jenis proyek' : 'Project type'}>
          {filters.map(({ value, label }) => (
            <button key={value} aria-pressed={filter === value} onClick={() => {
              setFilter(value);
              setActiveIndex(0);
            }}>{label}</button>
          ))}
        </div>
        <ProjectViewToggle value={view} onChange={(nextView) => {
          setView(nextView);
          setActiveIndex(0);
        }} />
      </div>
      <div
        key={`${filter}-${view}`}
        ref={trackRef}
        className={`project-track ${horizontal ? '' : 'project-track-vertical'}`}
        role="region"
        aria-roledescription={horizontal ? 'carousel' : undefined}
        aria-label={t.projects.sectionTitle}
        tabIndex={horizontal ? 0 : undefined}
        onScroll={horizontal ? updateActiveCard : undefined}
        onKeyDown={(event) => {
          if (!horizontal || event.target !== event.currentTarget) return;
          const next = { ArrowLeft: activeIndex - 1, ArrowRight: activeIndex + 1, Home: 0, End: filtered.length - 1 }[event.key];
          if (next === undefined) return;
          event.preventDefault();
          scrollToCard(Math.max(0, Math.min(next, filtered.length - 1)));
        }}
      >
        {filtered.map((project) => (
          <ProjectCard key={project.title} project={project} onOpen={() => setSelectedProject(project)} />
        ))}
      </div>
      {horizontal && <div className="project-navigation">
        <button className="project-arrow" disabled={activeIndex === 0} onClick={() => scrollToCard(activeIndex - 1)} aria-label={lang === 'id' ? 'Proyek sebelumnya' : 'Previous project'}><ArrowLeft size={20} /></button>
        <div className="project-dots">
          {filtered.map((project, index) => (
            <button key={project.title} aria-label={`${lang === 'id' ? 'Lihat' : 'View'} ${project.title}`} aria-current={activeIndex === index ? 'true' : undefined} onClick={() => scrollToCard(index)} />
          ))}
        </div>
        <button className="project-arrow" disabled={activeIndex === filtered.length - 1} onClick={() => scrollToCard(activeIndex + 1)} aria-label={lang === 'id' ? 'Proyek berikutnya' : 'Next project'}><ArrowRight size={20} /></button>
      </div>}
      {selectedProject && <ProjectGallery project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
