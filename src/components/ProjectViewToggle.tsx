import { Columns2, Rows3 } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import './ProjectViewToggle.css';

export type ProjectView = 'horizontal' | 'vertical';

interface Props {
  value: ProjectView;
  onChange: (view: ProjectView) => void;
}

export default function ProjectViewToggle({ value, onChange }: Props) {
  const { lang } = useLang();
  const options = [
    { value: 'horizontal' as const, label: lang === 'id' ? 'View horizontal' : 'Horizontal view', Icon: Columns2 },
    { value: 'vertical' as const, label: lang === 'id' ? 'View vertikal' : 'Vertical view', Icon: Rows3 },
  ];

  return (
    <div className="project-view-toggle" role="group" aria-label={lang === 'id' ? 'Tampilan proyek' : 'Project layout'}>
      {options.map(({ value: view, label, Icon }) => (
        <button key={view} aria-pressed={value === view} onClick={() => onChange(view)}>
          <Icon size={16} aria-hidden="true" /> {label}
        </button>
      ))}
    </div>
  );
}
