export type Language = 'sq' | 'en' | 'de' | 'it' | 'es';

export type LocalizedText = Record<Language, string>;

export interface ServiceItem {
  id: string;
  iconName:
    | 'implants'
    | 'allon'
    | 'veneers'
    | 'zirconia'
    | 'surgery'
    | 'fillings'
    | 'whitening'
    | 'prosthetics'
    | 'orthodontics'
    | 'radiology'
    | 'endodontics'
    | 'pediatric';
  title: string;
  desc: string;
  detail: string;
  bullets: string[];
}

export interface BeforeAfterCase {
  id: string;
  beforeImg: string;
  afterImg: string;
  aspectRatio: '4/5' | '5/9' | '16/9';
  title: LocalizedText;
  tag: LocalizedText;
  description: LocalizedText;
  duration: LocalizedText;
}

export interface VideoReel {
  id: string;
  src: string;
  title: LocalizedText;
  category: LocalizedText;
  caption: LocalizedText;
}

export interface ClinicPhoto {
  id: string;
  src: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: LocalizedText;
}

export interface TeamMember {
  id: string;
  name: string;
  image: string;
  role: LocalizedText;
}

export interface ReviewItem {
  id: string;
  stars: number;
  text: string;
  author: string;
  from: string;
  treatment: string;
}
