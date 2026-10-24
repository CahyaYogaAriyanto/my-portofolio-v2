import { useEffect, useRef } from 'react';
import { SiTypescript, SiJavascript, SiReact, SiNextdotjs, SiNodedotjs, SiLaravel, SiTailwindcss, SiGit, SiGithub, SiFigma, SiFlutter, SiMysql, SiPostgresql, SiFirebase } from 'react-icons/si';
import { useLang } from '../context/LanguageContext';
import './CoreTechnologySection.css';

const rows = [
  [
    { name: 'TypeScript', Icon: SiTypescript, color: '#3178c6' },
    { name: 'React.js', Icon: SiReact, color: '#149eca' },
    { name: 'Next.js', Icon: SiNextdotjs, color: '#191a23' },
    { name: 'Node.js', Icon: SiNodedotjs, color: '#43853d' },
    { name: 'Laravel', Icon: SiLaravel, color: '#f05340' },
    { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#0891b2' },
    { name: 'JavaScript', Icon: SiJavascript, color: '#d8b600' },
  ],
  [
    { name: 'Git', Icon: SiGit, color: '#f05032' },
    { name: 'GitHub', Icon: SiGithub, color: '#191a23' },
    { name: 'Figma', Icon: SiFigma, color: '#a259ff' },
    { name: 'Flutter', Icon: SiFlutter, color: '#0288d1' },
    { name: 'MySQL', Icon: SiMysql, color: '#00758f' },
    { name: 'PostgreSQL', Icon: SiPostgresql, color: '#336791' },
    { name: 'Firebase', Icon: SiFirebase, color: '#e69500' },
  ],
];

export default function CoreTechnologySection() {
  const { lang } = useLang();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const scroller = document.getElementById('root');
    if (!section || !scroller) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const width = section.querySelector<HTMLElement>('.technology-group')?.offsetWidth ?? 1;
      const offset = reducedMotion.matches ? 0 : (scroller.scrollTop * 0.35) % width;
      section.style.setProperty('--technology-top', `${-offset}px`);
      section.style.setProperty('--technology-bottom', `${offset - width}px`);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(section);
    scroller.addEventListener('scroll', schedule, { passive: true });
    reducedMotion.addEventListener('change', schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      scroller.removeEventListener('scroll', schedule);
      reducedMotion.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <section ref={sectionRef} id="core-technology" className="core-technology" aria-labelledby="technology-title">
      <div className="technology-heading">
        <span className="technology-badge"><span /> TECH STACK</span>
        <h2 id="technology-title">Core Technology Stack<span>.</span></h2>
        <p>{lang === 'id' ? 'Teknologi utama yang saya gunakan untuk membangun produk digital.' : 'The technologies I use to build digital products.'}</p>
      </div>
      <div className="technology-viewport">
        {rows.map((technologies, rowIndex) => (
          <div key={rowIndex} className={`technology-row technology-row-${rowIndex}`}>
            {[0, 1, 2].map((copy) => (
              <ul key={copy} className="technology-group" aria-hidden={copy > 0 ? true : undefined}>
                {technologies.map(({ name, Icon, color }) => (
                  <li key={name} className="technology-item">
                    <span className="technology-icon"><Icon style={{ color }} aria-hidden="true" /></span>
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
