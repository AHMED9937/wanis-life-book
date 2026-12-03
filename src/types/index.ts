import { BookLanguage } from '../lib/i18n';

export interface Story {
  id: string;
  title: string;
  date: string;
  content: string;
  audioDuration: string;
  aiTags: string[];
}

export interface Resident {
  id: string;
  name: string;
  nickname: string;
  age: number;
  roomNumber: string;
  admissionDate: string;
  coverTitle: string;
  coverColor: 'emerald' | 'burgundy' | 'sapphire' | 'amber';
  /** Language the book is written, recorded and read aloud in. */
  language: BookLanguage;
  stories: Story[];
  _lifeBookId?: string;
}
