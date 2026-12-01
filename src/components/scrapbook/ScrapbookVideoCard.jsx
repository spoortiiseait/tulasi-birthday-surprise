import { useEffect, useRef, useState } from 'react';

const PLACEHOLDER_TOTAL_SECONDS = 12;

function formatSeconds(sec) {
  const whole = Math.max(0, Math.floor(sec));
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export default function ScrapbookVideoCard({ video }) {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef(null);

  // Sync simulated reel timer when playing a placeholder clip
  useEffect(() => {
    if (!isOpened || !isPlaying || video.videoSrc) {
      return undefined;
    }

    const interval = setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= PLACEHOLDER_TOTAL_SECONDS) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpened, isPlaying, video.videoSrc]);

  // Sync volume & mute to real <video> element when present
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = volume;
      videoRef.current.muted = isMuted;
    }
  }, [volume, isMuted, isOpened]);

  const handleOpenAndPlay = () => {
    setIsOpened(true);
    setIsPlaying(true);
    if (video.videoSrc) {
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.play().catch(() => {
            setIsPlaying(false);
          });
        }
      });
    }
  };

  const handleTogglePlay = () => {
    if (video.videoSrc && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }

    setIsPlaying((prev) => !prev);
  };

  const handleVolumeChange = (e) => {
    const nextVol = Number(e.target.value);
    setVolume(nextVol);
    if (nextVol > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const handleClosePlayer = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setIsPlaying(false);
    setIsOpened(false);
    setElapsed(0);
  };

  const effectiveVolume = isMuted ? 0 : volume;
  const progressPercent = (elapsed / PLACEHOLDER_TOTAL_SECONDS) * 100;

  return (
    <figure
      className="video-card"
      style={{ '--video-tilt': video.tilt }}
    >
      <span
        className={`note-tape note-tape--${video.tapeTone}`}
        aria-hidden="true"
      />

      <div className="video-card__screen">
        {/* Filmstrip top edge */}
        <div className="video-card__filmbar" aria-hidden="true">
          <span>● REC</span>
          <span>{video.number}</span>
        </div>

        {!isOpened ? (
          /* Thumbnail state (never autoplays) */
          <div className="video-card__thumb">
            <div className="video-card__thumb-glow" aria-hidden="true" />
            <div className="video-card__thumb-art" aria-hidden="true">
              <span className="video-card__thumb-icons">🐰 🎥 🐢</span>
              <span className="video-card__thumb-sub">
                {video.videoSrc ? 'Tap play to watch' : 'Video memory placeholder'}
              </span>
            </div>

            <button
              type="button"
              className="video-card__play-btn"
              onClick={handleOpenAndPlay}
              aria-label={`Play ${video.number}: ${video.caption}`}
            >
              <span className="video-card__play-triangle" aria-hidden="true">
                ▶
              </span>
            </button>

            <span className="video-card__duration">{video.duration}</span>
          </div>
        ) : (
          /* Active Video Player */
          <div className="video-card__player-wrap">
            <button
              type="button"
              className="video-card__close-btn"
              onClick={handleClosePlayer}
              aria-label={`Close ${video.number} player`}
            >
              ✕
            </button>

            {video.videoSrc ? (
              <video
                ref={videoRef}
                src={video.videoSrc}
                poster={video.posterSrc || undefined}
                controls
                playsInline
                preload="metadata"
                className="video-card__native-video"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />
            ) : (
              <div
                className={`video-card__reel ${
                  isPlaying ? 'video-card__reel--playing' : ''
                }`}
              >
                <div className="video-card__reel-stage" aria-hidden="true">
                  <span className="video-card__reel-emoji">🐰 🎬 🐢</span>
                  <span className="video-card__reel-sparkle">✦ ✧ ✦</span>
                </div>
                <p className="video-card__reel-status">
                  {isPlaying ? 'Playing placeholder clip...' : 'Paused'}
                </p>
                <p className="video-card__reel-note">
                  Add your video file in <code>chapterFourData.js</code>
                </p>
              </div>
            )}

            {/* Custom Controls Bar (play/pause + volume) */}
            <div className="video-card__controls">
              <button
                type="button"
                className="video-card__ctrl-btn"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
              >
                {isPlaying ? '⏸' : '▶'}
              </button>

              {!video.videoSrc && (
                <div className="video-card__progress-wrap" aria-label="Playback progress">
                  <div className="video-card__progress-bar">
                    <div
                      className="video-card__progress-fill"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <span className="video-card__time">
                    {formatSeconds(elapsed)} / {formatSeconds(PLACEHOLDER_TOTAL_SECONDS)}
                  </span>
                </div>
              )}

              <div className="video-card__volume-group">
                <button
                  type="button"
                  className="video-card__ctrl-btn video-card__ctrl-btn--mute"
                  onClick={() => setIsMuted((prev) => !prev)}
                  aria-label={isMuted || effectiveVolume === 0 ? 'Unmute volume' : 'Mute volume'}
                >
                  {isMuted || effectiveVolume === 0 ? '🔇' : '🔊'}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={effectiveVolume}
                  onChange={handleVolumeChange}
                  className="video-card__volume-slider"
                  aria-label="Video volume"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <figcaption className="video-card__caption">{video.caption}</figcaption>
    </figure>
  );
}
