import { Columns2, Rows3 } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import './ProjectViewToggle.css';

export type ProjectView = 'horizontal' | 'vertical';

interface Props {
  value: ProjectView;
  onChange: (view: ProjectView) => void;
}

export default function ProjectViewToggle({ value, onChange }: Props) {
  const { t } = useTranslation();
  const options = [
    { value: 'horizontal' as const, label: t.projectUI.horizontalView, Icon: Columns2 },
    { value: 'vertical' as const, label: t.projectUI.verticalView, Icon: Rows3 },
  ];

  return (
    <div className="project-view-toggle" role="group" aria-label={t.projectUI.layout}>
      {options.map(({ value: view, label, Icon }) => (
        <button key={view} aria-pressed={value === view} onClick={() => onChange(view)}>
          <Icon size={16} aria-hidden="true" /> {label}
        </button>
      ))}
    </div>
  );
}
