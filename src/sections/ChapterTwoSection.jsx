import { useState } from 'react';
import ChapterTwoDuo from '../components/illustrations/ChapterTwoDuo';
import './ChapterTwoSection.css';

const CHAPTER_TWO_PARTS = [
  {
    id: 'tortoise',
    label: 'Part One',
    heading: 'The Tortoise 🐢',
    tone: 'sage',
    bubbleAuthor: '🐢 Tortoise defense:',
    bubbleQuote: '"Slow and steady wins the race… eventually."',
    reaction: 'Guilty as charged 🐢💨',
    text: "Somewhere along the way, you decided I was a tortoise. Apparently, I am slow, lazy, and take forever to do anything. And honestly, I don't even have a strong argument against that.",
  },
  {
    id: 'rabbit',
    label: 'Part Two',
    heading: 'The Lazy Rabbit 🐰',
    tone: 'rose',
    bubbleAuthor: '🐰 Lazy Rabbit says:',
    bubbleQuote: '"Excuse me, napping mid-race is called self-care."',
    reaction: 'Still never escaping this nickname 😂',
    text: "And then there's you. My Lazy Rabbit. You somehow earned the rabbit title, and I decided the sleepy, lazy rabbit from that famous race story was the perfect representation of you. So naturally, I never let you escape that nickname.",
  },
  {
    id: 'team',
    label: 'Part Three',
    heading: 'Our Unofficial Team',
    tone: 'lavender',
    bubbleAuthor: '🐰 + 🐢 Official Motto:',
    bubbleQuote: '"Zero speed. Maximum chaos. Best friends forever."',
    reaction: '10/10 dream team ✨',
    text: "Honestly, a tortoise and a lazy rabbit becoming best friends makes absolutely no sense. But that's exactly why it suits us. One is slow, the other is lazy, and somehow we still manage to make memories together.",
  },
];

export default function ChapterTwoSection({
  onBackToChapterOne,
  onBackToCover,
  onContinueStory,
}) {
  const [highlightedCard, setHighlightedCard] = useState(null);

  const toggleCard = (id) => {
    setHighlightedCard((prev) => (prev === id ? null : id));
  };

  return (
    <article className="chapter-two" aria-labelledby="chapter-two-heading">
      {/* Soft layered storybook paper backing */}
      <div className="chapter-two__paper-layer chapter-two__paper-layer--rose" aria-hidden="true" />
      <div className="chapter-two__paper-layer chapter-two__paper-layer--lavender" aria-hidden="true" />

      <div className="chapter-two__sheet">
        <div className="chapter-two__inner-frame" aria-hidden="true" />

        {/* Ambient floating stars & sparkles */}
        <div className="chapter-two__ambient" aria-hidden="true">
          <span className="chapter-two__sparkle chapter-two__sparkle--1">✦</span>
          <span className="chapter-two__sparkle chapter-two__sparkle--2">✧</span>
          <span className="chapter-two__sparkle chapter-two__sparkle--3">✦</span>
        </div>

        {/* Top navigation */}
        <header className="chapter-two__topbar chapter-two__reveal chapter-two__reveal--1">
          <div className="chapter-two__nav-group">
            <button
              type="button"
              className="chapter-two__nav-btn"
              onClick={onBackToChapterOne}
            >
              ← Back to Chapter I
            </button>
            <button
              type="button"
              className="chapter-two__nav-btn chapter-two__nav-btn--subtle"
              onClick={onBackToCover}
            >
              Cover
            </button>
          </div>

          <span className="chapter-two__pill">Chapter II · Nickname Lore</span>
        </header>

        {/* Chapter Two Title & Intro */}
        <div className="chapter-two__header chapter-two__reveal chapter-two__reveal--2">
          <p className="chapter-two__kicker">The Official Storybook Origin</p>
          <h1 id="chapter-two-heading" className="chapter-two__title">
            Chapter Two — The Tortoise &amp; The Lazy Rabbit{' '}
            <span aria-hidden="true">🐰🐢</span>
          </h1>
          <p className="chapter-two__intro">
            Every friendship has its own weird traditions. Ours apparently has
            two animal identities. 😂
          </p>
        </div>

        {/* Interactive Sleeping Rabbit & Little Tortoise Stage */}
        <div className="chapter-two__reveal chapter-two__reveal--3">
          <ChapterTwoDuo />
        </div>

        {/* Three Separate Animated Story Cards */}
        <div className="chapter-two__cards">
          {CHAPTER_TWO_PARTS.map((part, index) => {
            const isActive = highlightedCard === part.id;
            return (
              <section
                key={part.id}
                className={`story-panel story-panel--${part.tone} ${
                  isActive ? 'story-panel--active' : ''
                } chapter-two__reveal chapter-two__reveal--${index + 4}`}
                aria-labelledby={`ch2-${part.id}-title`}
              >
                <div className="story-panel__header">
                  <span className="story-panel__badge">{part.label}</span>
                  <button
                    type="button"
                    className="story-panel__react-btn"
                    onClick={() => toggleCard(part.id)}
                    aria-pressed={isActive}
                  >
                    {isActive ? part.reaction : 'Tap for note ✨'}
                  </button>
                </div>

                <h2 id={`ch2-${part.id}-title`} className="story-panel__title">
                  {part.heading}
                </h2>

                <p className="story-panel__text">{part.text}</p>

                <div className="story-panel__bubble">
                  <span className="story-panel__bubble-author">
                    {part.bubbleAuthor}
                  </span>
                  <span className="story-panel__bubble-quote">
                    {part.bubbleQuote}
                  </span>
                </div>
              </section>
            );
          })}
        </div>

        {/* End Button */}
        <footer className="chapter-two__footer chapter-two__reveal chapter-two__reveal--7">
          <button
            type="button"
            className="chapter-two__cta"
            onClick={onContinueStory}
          >
            <span className="chapter-two__cta-shimmer" aria-hidden="true" />
            <span className="chapter-two__cta-label">
              Okay, our story is ridiculous 😂 →
            </span>
          </button>
        </footer>
      </div>
    </article>
  );
}
