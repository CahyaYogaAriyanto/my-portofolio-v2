import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Project } from '../data/projects';
import { useTranslation } from '../hooks/useTranslation';
import ProjectCard from './ProjectCard';

interface Props {
  projects: Project[];
  onOpen: (project: Project) => void;
}

export default function ProjectCarousel({ projects, onOpen }: Props) {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const swipeStart = useRef<number | null>(null);
  const [width, setWidth] = useState(640);
  const [turn, setTurn] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [overview, setOverview] = useState(false);
  const count = projects.length;
  const active = ((turn % count) + count) % count;
  const angle = 360 / Math.max(count, 1);
  const radius = count > 2 ? (width + 36) / (2 * Math.tan(Math.PI / count)) : width * .65;

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.min(1200, Math.max(1, entry.contentRect.width - 40)));
    });
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  useEffect(() => clearTimers, []);

  useEffect(() => {
    if (reducedMotion) {
      clearTimers();
      setOverview(false);
      setRotation(turn);
    }
  }, [reducedMotion, turn]);

  const navigate = (next: number) => {
    if (count < 2 || next === turn) return;
    clearTimers();
    setTurn(next);
    if (reducedMotion) {
      setRotation(next);
      return;
    }
    const zoomOutTime = overview ? 0 : 500;
    setOverview(true);
    timers.current.push(setTimeout(() => setRotation(next), zoomOutTime));
    // Let the rotation finish, then hold the selected project for three seconds.
    timers.current.push(setTimeout(() => setOverview(false), zoomOutTime + 900 + 3000));
  };

  const select = (index: number) => {
    const delta = ((index - active + count + count / 2) % count) - count / 2;
    navigate(turn + delta);
  };

  const focusProject = (index: number) => {
    clearTimers();
    const delta = ((index - active + count + count / 2) % count) - count / 2;
    const next = turn + delta;
    setTurn(next);
    setRotation(next);
    // Bring the selected card to the front before moving the camera in.
    if (delta === 0 || reducedMotion) {
      setOverview(false);
    } else {
      timers.current.push(setTimeout(() => setOverview(false), 900));
    }
  };

  const style = {
    '--carousel-width': `${width}px`,
    '--carousel-radius': `${radius}px`,
    '--carousel-rotation': `${-rotation * angle}deg`,
    '--carousel-scale': Math.min(.85, Math.max(.42, width * 1.8 / (2 * radius + width))),
  } as CSSProperties;

  return <>
    <div
      ref={viewportRef}
      className={`project-carousel ${overview ? 'is-overview' : ''} ${reducedMotion ? 'is-reduced-motion' : ''}`}
      style={style}
      role="region"
      aria-roledescription={t.projectUI.carousel}
      aria-label={t.projects.sectionTitle}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        const next = { ArrowLeft: turn - 1, ArrowRight: turn + 1, Home: turn - active, End: turn + count - 1 - active }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        navigate(next);
      }}
      onTouchStart={(event) => { swipeStart.current = event.touches[0].clientX; }}
      onTouchCancel={() => { swipeStart.current = null; }}
      onTouchEnd={(event) => {
        if (swipeStart.current === null) return;
        const delta = event.changedTouches[0].clientX - swipeStart.current;
        swipeStart.current = null;
        if (Math.abs(delta) > 50) navigate(turn + (delta < 0 ? 1 : -1));
      }}
    >
      <div className="project-carousel-camera">
        <div className="project-carousel-ring">
          {projects.map((project, index) => <div
            key={project.title}
            className={`project-carousel-panel ${index === active ? 'is-active' : ''}`}
            style={{ '--panel-angle': `${index * angle}deg` } as CSSProperties}
            aria-hidden={!overview && index !== active}
            inert={!overview && index !== active}
          >
            {overview && index === active && <span className="project-carousel-active-title">{t.projects.content[project.title as keyof typeof t.projects.content].title}</span>}
            <div className="project-carousel-card" inert={overview}>
              <ProjectCard project={project} onOpen={() => onOpen(project)} />
            </div>
            {overview && <button
              className="project-carousel-select"
              aria-label={`${t.projectUI.view} ${project.title}`}
              onClick={() => focusProject(index)}
            />}
          </div>)}
        </div>
      </div>
    </div>
    <div className="project-navigation">
      <button className="project-arrow" disabled={count < 2} onClick={() => navigate(turn - 1)} aria-label={t.projectUI.previousProject}><ArrowLeft size={20} /></button>
      <div className="project-dots">
        {projects.map((project, index) => <button key={project.title} aria-label={`${t.projectUI.view} ${project.title}`} aria-current={active === index ? 'true' : undefined} onClick={() => select(index)} />)}
      </div>
      <button className="project-arrow" disabled={count < 2} onClick={() => navigate(turn + 1)} aria-label={t.projectUI.nextProject}><ArrowRight size={20} /></button>
    </div>
  </>;
}
