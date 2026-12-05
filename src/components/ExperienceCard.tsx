import { useId } from 'react';
import { Plus } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

interface Role {
  name: string;
  responsibilities: readonly string[];
}

interface ExperienceCardProps {
  number: string;
  title: string;
  company: string;
  location?: string;
  period: string;
  responsibilities?: readonly string[];
  roles?: readonly Role[];
  isExpanded: boolean;
  onToggle: () => void;
  bgColor?: string;
}

export default function ExperienceCard({
  number, title, company, location, period, responsibilities, roles,
  isExpanded, onToggle, bgColor = 'bg-[#F3F3F3]',
}: ExperienceCardProps) {
  const { t } = useTranslation();
  const id = useId();
  const sections = roles ?? [{ name: t.experience.responsibilitiesLabel, responsibilities: responsibilities ?? [] }];

  return (
    <article className={`experience-card ${isExpanded ? 'bg-[#B9FF66]' : bgColor}`}>
      <h3>
        <button
          id={`${id}-heading`}
          className="experience-toggle"
          aria-expanded={isExpanded}
          aria-controls={`${id}-content`}
          onClick={onToggle}
        >
          <span className="experience-duration">{number}</span>
          <span className="experience-details">
            <span className="experience-title">{title}</span>
            <span className="experience-company">{company}{location && ` · ${location}`}</span>
            <span className="experience-period">{period}</span>
          </span>
          <span className="experience-toggle-icon" aria-hidden="true"><Plus size={24} /></span>
        </button>
      </h3>
      <div
        id={`${id}-content`}
        className="experience-card-content"
        data-expanded={isExpanded}
        role="region"
        aria-labelledby={`${id}-heading`}
        aria-hidden={!isExpanded}
        inert={!isExpanded}
      >
        <div className="experience-content-inner">
          <div className="experience-responsibilities">
            {sections.map((section) => (
              <div key={section.name}>
                <h4>{section.name}</h4>
                <ul>{section.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
