/**
 * Book language: every life book is written (and read aloud) in one language.
 * Arabic stays the product default; English books flip direction, dates,
 * speech-to-text and the text-to-speech voice.
 */

export type BookLanguage = 'ar' | 'en';

export const BOOK_LANGUAGES = ['ar', 'en'] as const;

export const DEFAULT_BOOK_LANGUAGE: BookLanguage = 'ar';

export function isBookLanguage(value: unknown): value is BookLanguage {
  return value === 'ar' || value === 'en';
}

/** Never trust stored/remote values: anything unknown reads as Arabic. */
export function normalizeBookLanguage(value: unknown): BookLanguage {
  return isBookLanguage(value) ? value : DEFAULT_BOOK_LANGUAGE;
}

export function dirOf(language: BookLanguage): 'rtl' | 'ltr' {
  return language === 'en' ? 'ltr' : 'rtl';
}

export function localeOf(language: BookLanguage): string {
  return language === 'en' ? 'en-GB' : 'ar-EG';
}

/** BCP-47 tag for the Web Speech recognition engine. */
export function speechRecognitionLangOf(language: BookLanguage): string {
  return language === 'en' ? 'en-US' : 'ar-SA';
}

export function textAlignOf(language: BookLanguage): string {
  return language === 'en' ? 'text-left' : 'text-right';
}

export function formatBookDate(date: Date, language: BookLanguage): string {
  return date.toLocaleDateString(localeOf(language));
}

export function formatBookDateNumeric(date: Date, language: BookLanguage): string {
  return date.toLocaleDateString(localeOf(language), {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}

export function defaultBookTitle(nickname: string, language: BookLanguage): string {
  return language === 'en' ? `The Life Book of ${nickname}` : `كتاب حياة ${nickname}`;
}

export function defaultStoryTitle(language: BookLanguage): string {
  return language === 'en' ? 'A recorded memory' : 'حكاية مسجلة من الذاكرة';
}

/** Label of a language, shown in the language picker and badges. */
export const LANGUAGE_LABELS: Record<BookLanguage, { native: string; hint: { ar: string; en: string } }> = {
  ar: { native: 'العربية', hint: { ar: 'تسجيل وقراءة بالصوت العربي', en: 'Arabic recording and voice' } },
  en: { native: 'English', hint: { ar: 'تسجيل وقراءة بالصوت الإنجليزي', en: 'English recording and voice' } },
};

export interface BookStrings {
  // Cover
  coverBadge: string;
  coverCollection: string;
  coverSubtitle: (name: string) => string;
  coverMeta: (room: string, age: number) => string;
  openBook: string;
  printWholeBook: string;
  editBook: string;
  deleteBook: string;
  readingHint: string;

  // Index
  closeBook: string;
  generalIndex: string;
  printWholeBookShort: string;
  indexTitle: string;
  indexSubtitle: string;
  recordNewStory: string;
  recordNewStoryHint: string;
  emptyBookTitle: string;
  emptyBookHint: string;
  duration: string;
  pageLabel: (page: number) => string;
  indexFooterPage: string;
  totalStories: string;
  deleteStory: string;

  // Record studio
  recordBackToIndex: string;
  recordPageBadge: string;
  recordTitle: string;
  recordIntro: string;
  recordResetError: string;
  recordStart: string;
  recordStopHint: string;
  recordReady: string;
  recordRetry: string;
  recordIdleStatus: (name: string) => string;
  recordListening: string;
  recordReviewStatus: string;
  recordErrorStatus: string;
  recordInterim: string;
  recordExtractedLabel: string;
  recordTitlePlaceholder: string;
  recordContentPlaceholder: string;
  recordSave: string;
  recordFooter: string;
  recordNoText: string;
  recordUnsupported: string;
  recordStartFailed: string;
  recordStopFailed: string;
  recordNotSupportedHere: string;
  speechError: (code: string) => string;

  // Story page
  storyBackToIndex: string;
  edit: string;
  delete: string;
  print: string;
  printSingleTitle: string;
  recordedOn: string;
  recordedDuration: string;
  ttsPreparing: string;
  ttsPlaying: string;
  ttsIdle: string;
  ttsVoiceHint: string;
  ttsStop: string;
  ttsListen: string;
  cancel: string;
  saveChanges: string;
  previousStory: string;
  nextStory: string;
  generalIndexShort: string;
  endOfChapters: string;
  pageOf: (page: number) => string;
  storyMissing: string;
  ttsUnsupported: string;
  ttsNoStart: string;

  // Print view
  printPreviewTitle: string;
  printPreviewHint: string;
  printCancel: string;
  printConfirm: string;
  printCollection: string;
  printResident: (name: string) => string;
  printMeta: (age: number, date: string) => string;
  printQuote: string;
  printEmpty: string;
  printChapter: (index: number) => string;
  printRecordedOn: string;
  printDuration: string;
  printTags: string;
  printFooter: (nickname: string, page: number) => string;
  printExitHint: string;
}

const ar: BookStrings = {
  coverBadge: 'مبادرة التوثيق الشفهي لكبار السن',
  coverCollection: 'The Life Book Collection',
  coverSubtitle: (name) => `حكايات وتجارب ${name}`,
  coverMeta: (room, age) => `الجناح: ${room} | العمر: ${age} عاماً`,
  openBook: 'فتح كتاب الحياة (الفهرس)',
  printWholeBook: 'طباعة الكتاب كاملاً للمقيم أو أسرته',
  editBook: 'تعديل الكتاب',
  deleteBook: 'حذف الكتاب',
  readingHint: '📖 اتجاه التصفح عربي أصيل (من اليمين إلى اليسار) — انقر لفتح الغلاف الأيمن',

  closeBook: 'إغلاق الكتاب (الغلاف)',
  generalIndex: 'الفهرس العام',
  printWholeBookShort: 'طباعة الكتاب كاملاً',
  indexTitle: 'فهرس الحكايات والذكريات',
  indexSubtitle: 'اضغط على أي عنوان لقراءة أو الاستماع إلى تفاصيل الحكاية الموثقة',
  recordNewStory: 'تسجيل حكاية جديدة بالصوت',
  recordNewStoryHint: 'يتم تحويل الصوت مباشرة إلى نص قابل للمراجعة والتحرير قبل حفظ الحكاية.',
  emptyBookTitle: 'الكتاب لا يزال في بدايته، لم تسجل أي حكاية بعد.',
  emptyBookHint: 'ابدأ بتسجيل أول حكاية لتبقى إرثاً طيباً للمقيم وأسرته.',
  duration: 'المدة',
  pageLabel: (page) => `الصفحة ${page}`,
  indexFooterPage: 'الصفحة ١ (الفهرس)',
  totalStories: 'إجمالي الحكايات',
  deleteStory: 'حذف الحكاية',

  recordBackToIndex: 'العودة للفهرس',
  recordPageBadge: 'صفحة ٢: استوديو التوثيق الصوتي',
  recordTitle: '🎙️ تسجيل حكاية جديدة',
  recordIntro: 'تحدث بحرية، وسيتم تحويل صوتك إلى نص مباشر يمكنك مراجعته وتحريره قبل الحفظ.',
  recordResetError: 'إعادة تهيئة التسجيل',
  recordStart: 'ابدأ التسجيل',
  recordStopHint: 'انقر للإيقاف',
  recordReady: 'جاهز للمراجعة',
  recordRetry: 'أعد المحاولة',
  recordIdleStatus: (name) => `🟢 وضع الاستماع جاهز لصوت ${name}`,
  recordListening: '🔴 جاري الاستماع الآن... تحدث بوضوح',
  recordReviewStatus: '✅ جاهز للمراجعة: تم تحويل الصوت إلى نص ويمكنك تعديله قبل الحفظ.',
  recordErrorStatus: '❌ تعذر إكمال التفريغ الصوتي. استخدم "إعادة تهيئة التسجيل" ثم حاول من جديد.',
  recordInterim: '✍️ جارٍ تحويل الكلام إلى نص:',
  recordExtractedLabel: 'النص المستخرج من الصوت (قابل للتعديل):',
  recordTitlePlaceholder: 'عنوان الحكاية المولد',
  recordContentPlaceholder: 'سيظهر هنا النص المحوّل من صوتك...',
  recordSave: 'حفظ الحكاية في الفهرس وفتح صفحتها 📖',
  recordFooter: 'صفحة تسجيل مخصصة لتمكين كبار السن من التوثيق الشفهي بسهولة تامة',
  recordNoText: 'لا يوجد نص محفوظ بعد. ابدأ التسجيل ثم أعد المحاولة.',
  recordUnsupported: 'المتصفح الحالي لا يدعم تحويل الصوت إلى نص. استخدم Chrome أو Edge.',
  recordStartFailed: 'تعذر بدء التسجيل حالياً. حاول مرة أخرى بعد لحظات.',
  recordStopFailed: 'تعذر إيقاف التسجيل حالياً. حاول مرة أخرى.',
  recordNotSupportedHere: 'الميزة غير مدعومة في هذا المتصفح.',
  speechError: (code) => {
    if (code === 'not-allowed' || code === 'service-not-allowed') {
      return 'لم يتم منح إذن استخدام الميكروفون. يرجى السماح بالوصول ثم إعادة المحاولة.';
    }
    if (code === 'no-speech') {
      return 'لم يتم التقاط صوت واضح. تحدث بوضوح ثم حاول مرة أخرى.';
    }
    if (code === 'audio-capture') {
      return 'تعذر الوصول إلى الميكروفون. تأكد من توصيله وإعداده بشكل صحيح.';
    }
    if (code === 'network') {
      return 'حدث خطأ في الاتصال أثناء تحويل الصوت إلى نص. حاول مرة أخرى.';
    }
    return 'حدث خطأ أثناء تحويل الصوت إلى نص. يرجى إعادة المحاولة.';
  },

  storyBackToIndex: 'العودة للفهرس (صفحة ١)',
  edit: 'تعديل',
  delete: 'حذف',
  print: 'طباعة 🖨️',
  printSingleTitle: 'طباعة هذه الحكاية فقط بالخط الكبير',
  recordedOn: 'تاريخ التوثيق',
  recordedDuration: 'المدة المسجلة',
  ttsPreparing: 'جاري تحضير الصوت...',
  ttsPlaying: 'جاري تلاوة الحكاية بالصوت...',
  ttsIdle: 'الاستماع الصوتي للذكريات (TTS)',
  ttsVoiceHint: 'قراءة عربية واضحة (صوت زارية — السعودية)',
  ttsStop: 'إيقاف القراءة الصوتية',
  ttsListen: 'الاستماع للنص الصوتي',
  cancel: 'إلغاء',
  saveChanges: 'حفظ التعديلات',
  previousStory: 'الحكاية السابقة',
  nextStory: 'الحكاية التالية',
  generalIndexShort: 'الفهرس العام',
  endOfChapters: 'نهاية الفصول',
  pageOf: (page) => `الصفحة ${page}`,
  storyMissing: 'الحكاية غير متوفرة',
  ttsUnsupported: 'المتصفح لا يدعم القراءة الصوتية. استخدم Chrome أو Edge.',
  ttsNoStart: 'لم يبدأ الصوت. تأكد أن الخادم يعمل (npm run dev:server) ثم أعد المحاولة.',

  printPreviewTitle: 'معاينة طباعة كتاب الحياة الشامل',
  printPreviewHint: 'كل حكاية تبدأ في صفحة منفصلة تلقائياً بفضل تحسينات فواصل الصفحات (page-break)',
  printCancel: 'إلغاء والعودة',
  printConfirm: 'تأكيد الطباعة الآن 🖨️',
  printCollection: 'Wanis Care Home Collection',
  printResident: (name) => `النزيل: ${name}`,
  printMeta: (age, date) => `العمر: ${age} سنة | تاريخ الانضمام للدار: ${date}`,
  printQuote:
    '"هذه الصفحات تجمع خلاصة تجارب وحكايات من زمن جميل، أُعدت بكل عناية ومحبة لتبقى إرثاً ينير دروب الأجيال القادمة."',
  printEmpty: 'لا توجد حكايات مسجلة في هذا الكتاب بعد.',
  printChapter: (index) => `الفصل ${index}`,
  printRecordedOn: 'تاريخ التسجيل',
  printDuration: 'المدة الأصلية',
  printTags: 'الوسوم المستخرجة بالذكاء الاصطناعي:',
  printFooter: (nickname, page) => `كتاب حياة ${nickname} — صفحة ${page}`,
  printExitHint:
    '💡 عند اكتمال الطباعة، اضغط على زر (إلغاء والعودة) بالأعلى للرجوع إلى واجهة التصفح التفاعلية ثلاثية الأبعاد.',
};

const en: BookStrings = {
  coverBadge: 'An oral history initiative for older adults',
  coverCollection: 'The Life Book Collection',
  coverSubtitle: (name) => `Stories and memories of ${name}`,
  coverMeta: (room, age) => `Room: ${room} | Age: ${age}`,
  openBook: 'Open the life book (contents)',
  printWholeBook: 'Print the whole book for the resident or family',
  editBook: 'Edit book',
  deleteBook: 'Delete book',
  readingHint: '📖 English book — reads left to right. Click the cover to open it.',

  closeBook: 'Close the book (cover)',
  generalIndex: 'Contents',
  printWholeBookShort: 'Print the whole book',
  indexTitle: 'Stories and memories',
  indexSubtitle: 'Choose any title to read the story or listen to it out loud',
  recordNewStory: 'Record a new story',
  recordNewStoryHint: 'Your voice becomes text you can review and edit before the story is saved.',
  emptyBookTitle: 'This book is just beginning — no story has been recorded yet.',
  emptyBookHint: 'Record the first story so it stays with the resident and their family.',
  duration: 'Length',
  pageLabel: (page) => `Page ${page}`,
  indexFooterPage: 'Page 1 (contents)',
  totalStories: 'Stories in total',
  deleteStory: 'Delete story',

  recordBackToIndex: 'Back to contents',
  recordPageBadge: 'Page 2: recording studio',
  recordTitle: '🎙️ Record a new story',
  recordIntro: 'Speak freely. Your voice is turned into text you can review and edit before saving.',
  recordResetError: 'Reset the recorder',
  recordStart: 'Start recording',
  recordStopHint: 'Tap to stop',
  recordReady: 'Ready to review',
  recordRetry: 'Try again',
  recordIdleStatus: (name) => `🟢 Ready to listen to ${name}`,
  recordListening: '🔴 Listening now… speak clearly',
  recordReviewStatus: '✅ Ready to review: your words are in text and you can edit them before saving.',
  recordErrorStatus: '❌ The transcription could not finish. Use "Reset the recorder" and try again.',
  recordInterim: '✍️ Turning speech into text:',
  recordExtractedLabel: 'Text from the recording (editable):',
  recordTitlePlaceholder: 'Story title',
  recordContentPlaceholder: 'Your transcribed words will appear here…',
  recordSave: 'Save the story and open its page 📖',
  recordFooter: 'A recording page built so older adults can tell their story with ease',
  recordNoText: 'There is no text yet. Start recording, then try again.',
  recordUnsupported: 'This browser does not support speech to text. Use Chrome or Edge.',
  recordStartFailed: 'Recording could not start. Please try again in a moment.',
  recordStopFailed: 'Recording could not stop. Please try again.',
  recordNotSupportedHere: 'This feature is not supported in this browser.',
  speechError: (code) => {
    if (code === 'not-allowed' || code === 'service-not-allowed') {
      return 'Microphone permission was not granted. Allow access and try again.';
    }
    if (code === 'no-speech') {
      return 'No clear speech was picked up. Speak clearly and try again.';
    }
    if (code === 'audio-capture') {
      return 'The microphone could not be reached. Check that it is connected and selected.';
    }
    if (code === 'network') {
      return 'A network error interrupted the transcription. Please try again.';
    }
    return 'Something went wrong while turning speech into text. Please try again.';
  },

  storyBackToIndex: 'Back to contents (page 1)',
  edit: 'Edit',
  delete: 'Delete',
  print: 'Print 🖨️',
  printSingleTitle: 'Print just this story in large type',
  recordedOn: 'Recorded on',
  recordedDuration: 'Length',
  ttsPreparing: 'Preparing the voice…',
  ttsPlaying: 'Reading the story aloud…',
  ttsIdle: 'Listen to this memory (TTS)',
  ttsVoiceHint: 'Clear English narration (Aria — United States)',
  ttsStop: 'Stop the narration',
  ttsListen: 'Listen to this story',
  cancel: 'Cancel',
  saveChanges: 'Save changes',
  previousStory: 'Previous story',
  nextStory: 'Next story',
  generalIndexShort: 'Contents',
  endOfChapters: 'End of the book',
  pageOf: (page) => `Page ${page}`,
  storyMissing: 'This story is not available',
  ttsUnsupported: 'This browser does not support read-aloud. Use Chrome or Edge.',
  ttsNoStart: 'The audio did not start. Make sure the server is running, then try again.',

  printPreviewTitle: 'Print preview — the complete life book',
  printPreviewHint: 'Every story starts on its own page automatically.',
  printCancel: 'Cancel and go back',
  printConfirm: 'Print now 🖨️',
  printCollection: 'Wanis Care Home Collection',
  printResident: (name) => `Resident: ${name}`,
  printMeta: (age, date) => `Age: ${age} | Joined the home: ${date}`,
  printQuote:
    '"These pages gather a lifetime of experience and stories, prepared with care so they stay a light for the generations to come."',
  printEmpty: 'No stories have been recorded in this book yet.',
  printChapter: (index) => `Chapter ${index}`,
  printRecordedOn: 'Recorded on',
  printDuration: 'Original length',
  printTags: 'Tags:',
  printFooter: (nickname, page) => `The Life Book of ${nickname} — page ${page}`,
  printExitHint: '💡 When printing is done, use "Cancel and go back" above to return to the book.',
};

const BOOK_STRINGS: Record<BookLanguage, BookStrings> = { ar, en };

export function stringsFor(language: BookLanguage): BookStrings {
  return BOOK_STRINGS[normalizeBookLanguage(language)];
}
