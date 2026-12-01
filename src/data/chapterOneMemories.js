/**
 * Chapter 1 — Friendship Timeline & Polaroid Photo Slots
 *
 * HOW TO ADD YOUR OWN PHOTOS LATER:
 * 1. Put your photos inside `public/photos/` (for example: `public/photos/memory-1.jpg`).
 * 2. Set `photoSrc: '/photos/memory-1.jpg'` on the stage you want to update.
 * 3. Optional: update `photoCaption` or `photoAlt` to match your photo!
 */

export const CHAPTER_ONE_STORY = {
  chapterTag: 'Chapter I · Where It All Began',
  themeQuote:
    '“Some friendships just happen… and some quietly become a part of your life.”',
  leadNote:
    'Our friendship started in 6th standard. Neither of us knew back then how many years of laughter, silly conversations, secrets, teasing, support, and unforgettable memories were waiting ahead of us.',
  highlightedPassage: [
    'Somewhere back in 6th standard, two girls became friends without knowing how many memories, silly conversations, secrets, laughs and years were waiting ahead of them.',
    'And somehow… here we are.',
  ],
};

export const FRIENDSHIP_TIMELINE = [
  {
    id: 'stage-1',
    stepNumber: '01',
    badge: 'Chapter 1 · Part I',
    title: 'The Beginning — 6th Standard',
    note:
      'Two girls sitting in class, talking way too much, trading little secrets, and laughing over things nobody else understood—without any idea that this was the start of a forever kind of friendship.',
    sticker: 'ribbon',
    tilt: '-1.8deg',
    tapeTone: 'rose',
    photoSrc: '/photos/T1.jpeg',
    photoLabel: '6th Standard Days',
    photoCaption: 'where two strangers turned into best friends ♡',
    placeholderHint: 'Add a school memory photo here',
  },
  {
    id: 'stage-2',
    stepNumber: '02',
    badge: 'Chapter 1 · Part II',
    title: 'Growing Up — All our silly memories',
    note:
      'Years of endless teasing, dramatic stories, late-night overthinking, childish jokes, and even a few stubborn fights—always ending the same way: understanding each other, forgiving, and moving forward together.',
    sticker: 'heart-sparkle',
    tilt: '1.6deg',
    tapeTone: 'lavender',
    photoSrc: '/photos/T2.jpeg',
    photoAlt: 'Memory placeholder for growing up and silly memories',
    photoLabel: 'Silly & Unfiltered',
    photoCaption: 'a thousand laughs, secrets & inside jokes ✨',
    placeholderHint: 'Add a favorite throwback photo here',
  },
  {
    id: 'stage-3',
    stepNumber: '03',
    badge: 'Chapter 1 · Part III',
    title: 'Today — Different paths, same friendship',
    note:
      "We may be following different paths now — you are busy chasing your medical dreams in Bangalore, and I'm here pursuing my engineering dreams — but at the moment we talk, it feels like we're right back to being the same silly people we have always been. Nothing changes between us, no matter how much life changes around us. We still laugh at the most stupid things, tease each other, share secrets, and act like we haven't grown up at all. And honestly, that's one of my favourite things about us. 💗",
    sticker: 'bunny-tortoise',
    tilt: '-1.4deg',
    tapeTone: 'cream',
    photoSrc: '/photos/T3.jpeg',
    photoAlt: 'Memory placeholder for us today across different paths',
    photoLabel: 'Always Us',
    photoCaption: 'different cities, same Lazy Rabbit & Tortoise 🐰🐢',
    placeholderHint: 'Add a recent photo of us here',
  },
];
