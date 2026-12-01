/**
 * Chapter 3 — "Little Things, Big Memories 💚"
 *
 * HOW TO ADD YOUR TEMPLE / VISIT PHOTO LATER:
 * 1. Save your photo inside `public/photos/` (for example: `public/photos/durga-devi-temple.jpg`).
 * 2. Set `photoSrc: '/photos/durga-devi-temple.jpg'` inside `PART_TWO_TEMPLE` below.
 */

export const CHAPTER_THREE_META = {
  pill: 'Chapter III · Scrapbook & Tradition',
  title: 'Little Things, Big Memories 💚',
  closingConcludingLine:
    "That's only a few things. If I started listing everything, this website would never end. 😂💚",
  nextButtonLabel: 'More memories await →',
};

export const PART_ONE_HEADER = {
  heading: 'Little Things I Love About You 💌',
  intro:
    "Okay, Lazy Rabbit. Here are a few things I secretly appreciate about you. Don't let this get to your head. 😂💚",
};

export const LITTLE_THINGS_CARDS = [
  {
    id: 'card-1',
    number: '01',
    title: 'Your endless talking 🐰',
    stamp: '🐰',
    tapeTone: 'rose',
    message:
      'Even when you have approximately 500 stories to tell in one sitting, somehow I still never run out of patience to listen to you. Well... almost never. 😂',
  },
  {
    id: 'card-2',
    number: '02',
    title: 'Your childish side 😂',
    stamp: '🌼',
    tapeTone: 'sage',
    message:
      "You are literally studying medicine, but maturity still seems to be taking its own sweet time reaching you. Please grow up. Actually, don't. Your childishness is one of the reasons you're fun to be around.",
  },
  {
    id: 'card-3',
    number: '03',
    title: 'Your caring heart 💚',
    stamp: '💚',
    tapeTone: 'cream',
    message:
      'You may hide it behind all your talking, teasing, and nonsense, but you genuinely care about the people you love. And I hope you know that I notice it.',
  },
  {
    id: 'card-4',
    number: '04',
    title: 'Our little secrets 🤫',
    stamp: '🌿',
    tapeTone: 'rose',
    message:
      "From random conversations to secrets that absolutely cannot be told to anyone else, I'm glad I have someone with whom I can be completely myself.",
  },
  {
    id: 'card-5',
    number: '05',
    title: 'My favourite Lazy Rabbit 🐰',
    stamp: '✨',
    tapeTone: 'sage',
    message:
      "Honestly, calling you my Lazy Rabbit makes absolutely no sense because you're actually more active than me. 😂 I don't even know how this nickname ended up being yours, but now it's permanent. No matter how active you are, you're still my Lazy Rabbit, and I'm never giving up this nickname.",
  },
  {
    id: 'card-6',
    number: '06',
    title: 'No matter the distance 💌',
    stamp: '💌',
    tapeTone: 'cream',
    message:
      "We may be busy with our own lives, our engineering and medical dreams, and different cities, but I'm glad that no matter how much time passes, we can still come back and be the same silly us.",
  },
];

export const PART_TWO_TEMPLE = {
  heading: 'Our Little Place 🌿',
  placeLabel: 'Durga Devi Temple · Hirekerur, Karnataka',
  photoSrc: '/photos/T4.jpeg',
  photoAlt: 'Durga Devi Temple, Hirekerur, Karnataka — memory photo',
  photoCaption: 'our peaceful little tradition in Hirekerur 🌿',
  placeholderHint: 'Add a photo of Durga Devi Temple or one of our visits here',
  buttonLabel: 'Our favourite place 🌿',
  paragraphs: [
    'Somehow, whenever we meet, going to Durga Devi temple has become one of our favourite things to do.',
    "It doesn't matter how many times we've been there. We still end up going again whenever we're together. Maybe it's the place, maybe it's the peaceful feeling, or maybe it's simply because we get to go together.",
    'Among all our random plans, endless talks, silly moments, and laughter, this has become one little tradition that belongs to us.',
    'And honestly, I hope we never stop doing this. 💚',
  ],
  closingLine: 'One temple. Countless visits. One favourite person. 💚',
};

/**
 * Gallery 1 — Our Durga Devi Temple Memory (1 photo).
 * To attach your photo: set `photoSrc: '/photos/durga-devi-temple.jpg'`.
 */
export const TEMPLE_MEMORY_GALLERY = [
  {
    id: 'ch3-temple-1',
    number: '01',
    photoSrc: '/photos/T4.jpeg',
    photoAlt: PART_TWO_TEMPLE.photoAlt,
    caption: PART_TWO_TEMPLE.photoCaption,
    tapeTone: 'cream',
    tilt: '-1deg',
    motif: 'floral-wink',
  },
];

/**
 * Gallery 2 — Our Other Friendship Memory (1 photo).
 * To attach your photo: set `photoSrc: '/photos/friendship-memory.jpg'`.
 */
export const FRIENDSHIP_MEMORY_GALLERY = [
  {
    id: 'ch3-friendship-1',
    number: '01',
    photoSrc: '/photos/T5.jpeg',
    photoAlt: 'Our favourite friendship memory together',
    caption: 'just one of my favourite moments with you 💚',
    placeholderTitle: 'Our Friendship Memory',
    placeholderHint: 'Add another favourite photo of us here',
    tapeTone: 'rose',
    tilt: '1.2deg',
    motif: 'heart-leaf',
  },
];
