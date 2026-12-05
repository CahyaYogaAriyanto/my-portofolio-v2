import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import SectionTitle from './SectionTitle';
import TeamMemberCard from './TeamMemberCard';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const TeamSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { t } = useTranslation();
  
  const teamMembers = [
    {
      name: t.team.members[0].name,
      position: t.team.members[0].position,
      description: t.team.members[0].description,
      imageSrc: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/uZu43J2mik/treshdut_expires_30_days.png',
      linkedinSrc: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/uZu43J2mik/j75crf1r_expires_30_days.png',
    },
    {
      name: t.team.members[1].name,
      position: t.team.members[1].position,
      description: t.team.members[1].description,
      imageSrc: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/uZu43J2mik/aohcb649_expires_30_days.png',
      linkedinSrc: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/uZu43J2mik/52srcyum_expires_30_days.png',
    },
    {
      name: t.team.members[2].name,
      position: t.team.members[2].position,
      description: t.team.members[2].description,
      imageSrc: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/uZu43J2mik/ffj91c71_expires_30_days.png',
      linkedinSrc: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/uZu43J2mik/yt70dakx_expires_30_days.png',
    },
    {
      name: t.team.members[3].name,
      position: t.team.members[3].position,
      description: t.team.members[3].description,
      imageSrc: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/uZu43J2mik/3v7qyniy_expires_30_days.png',
      linkedinSrc: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/uZu43J2mik/mqkudfxg_expires_30_days.png',
    },
    {
      name: t.team.members[4].name,
      position: t.team.members[4].position,
      description: t.team.members[4].description,
      imageSrc: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/uZu43J2mik/7g5sz804_expires_30_days.png',
      linkedinSrc: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/uZu43J2mik/xammc0iw_expires_30_days.png',
    },
    {
      name: t.team.members[5].name,
      position: t.team.members[5].position,
      description: t.team.members[5].description,
      imageSrc: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/uZu43J2mik/pqhgc2lq_expires_30_days.png',
      linkedinSrc: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/uZu43J2mik/t8auhbh8_expires_30_days.png',
    },
  ];

  return (
    <div ref={ref} className={`w-full max-w-[1440px] scroll-animate ${isVisible ? 'visible' : ''}`}>
      <SectionTitle
        title={t.team.sectionTitle}
        description={t.team.sectionDesc}
      />
      <div className="flex flex-col self-stretch mb-10 gap-10 px-4 lg:px-[100px]">
        <div className="flex flex-col lg:flex-row justify-center items-center self-stretch gap-10">
          {teamMembers.slice(0, 3).map((member, index) => (
            <TeamMemberCard key={index} {...member} />
          ))}
        </div>
        <div className="flex flex-col lg:flex-row justify-center items-center self-stretch gap-10">
          {teamMembers.slice(3, 6).map((member, index) => (
            <TeamMemberCard key={index + 3} {...member} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamSection;
