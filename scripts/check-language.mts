/**
 * Regression checks for the book-language feature (`npm run check:lang`).
 * Pure helpers only, so it runs without a database, a browser or network.
 */
import { pickArabicVoice, pickEnglishVoice, pickVoiceFor } from '../src/lib/tts.ts';
import {
  normalizeBookLanguage, dirOf, localeOf, speechRecognitionLangOf,
  defaultBookTitle, stringsFor, formatBookDateNumeric,
} from '../src/lib/i18n.ts';

const v = (name: string, lang: string) => ({ name, lang, default: false, localService: true, voiceURI: name }) as SpeechSynthesisVoice;
const voices = [v('Microsoft Zariyah', 'ar-SA'), v('Microsoft Aria', 'en-US'), v('Google UK English', 'en-GB')];

const eq = (got: unknown, want: unknown, label: string) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}: ${JSON.stringify(got)}${ok ? '' : ` (expected ${JSON.stringify(want)})`}`);
  if (!ok) process.exitCode = 1;
};

eq(pickArabicVoice(voices)?.lang, 'ar-SA', 'arabic voice');
eq(pickEnglishVoice(voices)?.lang, 'en-US', 'english voice');
eq(pickVoiceFor('en', voices)?.name, 'Microsoft Aria', 'pickVoiceFor en');
eq(pickVoiceFor('ar', voices)?.name, 'Microsoft Zariyah', 'pickVoiceFor ar');
eq(pickVoiceFor('en', [v('Zariyah', 'ar-SA')]), undefined, 'english book never borrows an arabic voice');
eq(pickVoiceFor('ar', [v('Aria', 'en-US')]), undefined, 'arabic book never borrows an english voice');

eq(normalizeBookLanguage('en'), 'en', 'normalize en');
eq(normalizeBookLanguage('fr'), 'ar', 'normalize unknown -> ar');
eq(normalizeBookLanguage(undefined), 'ar', 'normalize undefined -> ar');
eq(dirOf('en'), 'ltr', 'dir en');
eq(dirOf('ar'), 'rtl', 'dir ar');
eq(speechRecognitionLangOf('en'), 'en-US', 'stt en');
eq(speechRecognitionLangOf('ar'), 'ar-SA', 'stt ar');
eq(localeOf('en'), 'en-GB', 'locale en');
eq(defaultBookTitle('Mary', 'en'), 'The Life Book of Mary', 'default title en');
eq(defaultBookTitle('أبو محمد', 'ar'), 'كتاب حياة أبو محمد', 'default title ar');
eq(formatBookDateNumeric(new Date(Date.UTC(2026, 11, 3, 12)), 'en'), '03/12/2026', 'date en');

const arKeys = Object.keys(stringsFor('ar')).sort();
const enKeys = Object.keys(stringsFor('en')).sort();
eq(enKeys, arKeys, 'ar/en dictionaries have the same keys');
eq(stringsFor('en').ttsVoiceHint.includes('English'), true, 'english voice hint');
eq(stringsFor('en').speechError('not-allowed').startsWith('Microphone'), true, 'english mic error');
