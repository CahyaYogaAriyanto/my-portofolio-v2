import { useEffect, useState } from 'react';
import SectionTitle from './SectionTitle';
import ExperienceCard from './ExperienceCard';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useTranslation } from '../hooks/useTranslation';
import { useExperienceStack } from '../hooks/useExperienceStack';
import './ExperienceSection.css';

export default function ExperienceSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useTranslation();
  const { trackRef, activeIndex } = useExperienceStack(t.experience.items.length);

  useEffect(() => setExpandedIndex(activeIndex), [activeIndex]);

  return (
    <div ref={ref} className={`experience-section w-full max-w-[1440px] scroll-animate ${isVisible ? 'visible' : ''}`}>
      <SectionTitle title={t.experience.sectionTitle} description={t.experience.sectionDesc} />
      <div ref={trackRef} className="experience-stack">
        <div className="experience-stack-stage">
          {t.experience.items.map((experience, index) => (
            <div
              key={index}
              className="experience-stack-card"
              data-active={activeIndex === index}
              style={{ top: index * 14, zIndex: index + 1 }}
              aria-hidden={activeIndex !== index}
              inert={activeIndex !== index}
            >
              <ExperienceCard
                number={experience.number}
                title={experience.title}
                company={experience.company}
                location={experience.location}
                period={experience.period}
                responsibilities={'responsibilities' in experience ? experience.responsibilities : undefined}
                roles={'roles' in experience ? experience.roles : undefined}
                isExpanded={expandedIndex === index}
                onToggle={() => setExpandedIndex((current) => current === index ? null : index)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
