import picture1 from '../assets/image_project/website/picture-1.png';
import pigFriends from '../assets/image_project/website/pig-friends.png';
import beeCook from '../assets/image_project/website/beeCook.png';
import trihanggo from '../assets/image_project/website/trihanggo.png';
import plagbleg from '../assets/image_project/website/plagbleg.png';
import sayurMart from '../assets/image_project/website/sayur-mart.png';
import klinikHewan from '../assets/image_project/website/KlinikHewan.png';
import klinikKecantikan from '../assets/image_project/website/KlinikKecantikan.png';
import trilokasMobile from '../assets/image_project/mobile/Trilokas-mobile.png';
import pmbsma from '../assets/image_project/mobile/pmbsma.png';
import kenzyToys from '../assets/image_project/mobile/KenzyToys.jpg';
import klinikGigi from '../assets/image_project/mobile/KlinikGigi.jpg';

export type ProjectType = 'website' | 'mobile';

export interface Project {
  title: string;

  tech: string[];
  imageSrc: string;
  type: ProjectType;
  accent: string;
  liveUrl?: string;
  detailFolder?: string;
}

export const projects: Project[] = [
  {
    title: 'Pig Friends',
    tech: ['React', 'Tailwind CSS', 'Flask','Fuzzy Mamdani'],
    imageSrc: pigFriends,
    type: 'website',
    accent: '#B9FF66',
    detailFolder: 'pig_friend',
  },
  {
    title: 'Plagbleg',
    tech: ['React', 'flask', 'Express'],
    imageSrc: plagbleg,
    type: 'website',
    accent: '#C8B4FA',
    detailFolder: 'plagbleg',
  },
  {
    title: 'BeeCook',
    tech: ['React', 'Firebase', 'Tailwind CSS'],
    imageSrc: beeCook,
    type: 'website',
    accent: '#FFA500',
    detailFolder: 'beeCook',
  },
  {
    title: 'Trihanggo',
    tech: ['Laravel', 'MySQL', 'Bootstrap'],
    imageSrc: trihanggo,
    type: 'website',
    accent: '#10B981',
    detailFolder: 'Trihanggo',
  },
  {
    title: 'Klinik Hewan Dashboard',
    tech: ['Vue Js', 'Node.js', 'MySQL'],
    imageSrc: klinikHewan,
    type: 'website',
    accent: '#60A5FA',
    detailFolder: 'klinik_hewan',
  },
  {
    title: 'Klinik Kecantikan Dashboard',
    tech: ['React Js', 'Tailwind CSS', 'PostgreSQL'],
    imageSrc: klinikKecantikan,
    type: 'website',
    accent: '#F472B6',
    detailFolder: 'klinik_kecantikan',
  },
  {
    title: 'Triloka',
    tech: ['Flutter', 'Dart', 'Firebase','Deep Learning'],
    imageSrc: trilokasMobile,
    type: 'mobile',
    accent: '#FFD166',
    detailFolder: 'trilokas',
  },
  {
    title: 'Kenzy Toys',
    tech: ['Flutter', 'Dart', 'Firebase'],
    imageSrc: kenzyToys,
    type: 'mobile',
    accent: '#FCD34D',
    detailFolder: 'kenzy_toys',
  },
  {
    title: 'Klinik Gigi',
    tech: ['Flutter', 'Firebase','Flask'],
    imageSrc: klinikGigi,
    type: 'mobile',
    accent: '#34D399',
    detailFolder: 'klinik_gigi',
  },
  {
    title: 'Deteksi Angka',
    tech: ['Flask', 'Tailwind CSS','KNN'],
    imageSrc: picture1,
    type: 'website',
    accent: '#FF6B6B',
    detailFolder: 'detection_image',
  },
  {
    title: 'Sayur Mart',
    tech: ['React Js', 'Supabase'],
    imageSrc: sayurMart,
    type: 'website',
    accent: '#6EE7B7',
    detailFolder: 'sayur_mart',
  },
  {
    title: 'PMB SMA',
    tech: ['Flutter', 'Dart', 'Firebase'],
    imageSrc: pmbsma,
    type: 'mobile',
    accent: '#93C5FD',
    detailFolder: 'pmb_sma',
  },
];
