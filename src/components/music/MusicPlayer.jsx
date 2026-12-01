import { useCallback, useEffect, useState } from 'react';
import { audioManager } from '../../utils/audioManager';
import './MusicPlayer.css';

/**
 * FloatingMusicPlayer
 *
 * Uses the singleton audioManager (Web Audio API).
 * - Never autoplays before user clicks.
 * - Starts at 70% volume with working mute, volume slider, play/pause, and SFX toggle.
 * - Persists across all chapter transitions because it lives in App.jsx.
 */
export default function FloatingMusicPlayer() {
  const [activated, setActivated] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(() => audioManager.isMuted());
  const [volume, setVolume] = useState(() => audioManager.getVolume());
  const [sfxOn, setSfxOn] = useState(true);
  const [expanded, setExpanded] = useState(false);

  // Keep sfxEnabled in sync with audioManager.
  useEffect(() => {
    audioManager.setSfxEnabled(sfxOn);
  }, [sfxOn]);

  const handleMusicToggle = useCallback(() => {
    if (!activated) {
      setActivated(true);
      audioManager.setVolume(volume);
      audioManager.startMusic();
      setPlaying(true);
      return;
    }
    const nowPlaying = audioManager.toggleMusic();
    setPlaying(nowPlaying);
  }, [activated, volume]);

  const handleMuteToggle = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      audioManager.setMuted(next);
      return next;
    });
  }, []);

  const handleVolumeChange = useCallback((event) => {
    const nextVol = parseFloat(event.target.value);
    setVolume(nextVol);
    audioManager.setVolume(nextVol);
    if (nextVol > 0 && muted) {
      setMuted(false);
      audioManager.setMuted(false);
    }
  }, [muted]);

  const handleSfxToggle = useCallback(() => {
    setSfxOn((prev) => {
      audioManager.setSfxEnabled(!prev);
      return !prev;
    });
  }, []);

  return (
    <div
      className={`music-player${playing ? ' music-player--playing' : ''}${expanded ? ' music-player--expanded' : ''}`}
      role="region"
      aria-label="Music controls"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      {/* ── Main music pill / button ── */}
      <button
        type="button"
        className="music-player__btn"
        onClick={handleMusicToggle}
        onFocus={() => setExpanded(true)}
        onBlur={() => setExpanded(false)}
        aria-label={playing ? 'Pause background music' : 'Play background music'}
        title={playing ? 'Pause music' : 'Play music'}
      >
        {playing ? (
          <span className="music-player__bars" aria-hidden="true">
            <span className="music-player__bar music-player__bar--1" />
            <span className="music-player__bar music-player__bar--2" />
            <span className="music-player__bar music-player__bar--3" />
            <span className="music-player__bar music-player__bar--4" />
          </span>
        ) : (
          <span className="music-player__icon" aria-hidden="true">
            {activated ? '▶' : '♪'}
          </span>
        )}
      </button>

      {/* ── Label ── */}
      <span className="music-player__label" aria-hidden="true">
        {!activated ? 'Music' : muted ? 'Muted' : playing ? 'Playing' : 'Paused'}
      </span>

      {/* ── Mute, Volume Slider & SFX toggle (shown once activated) ── */}
      {activated && (
        <div className="music-player__controls">
          <button
            type="button"
            className={`music-player__mute-btn${muted ? ' music-player__mute-btn--muted' : ''}`}
            onClick={handleMuteToggle}
            aria-label={muted ? 'Unmute background music' : 'Mute background music'}
            title={muted ? 'Unmute music' : 'Mute music'}
          >
            {muted || volume === 0 ? '🔇' : '🔊'}
          </button>

          <input
            type="range"
            className="music-player__slider"
            min="0"
            max="1"
            step="0.05"
            value={muted ? 0 : volume}
            onChange={handleVolumeChange}
            aria-label="Background music volume"
            title={`Volume: ${Math.round((muted ? 0 : volume) * 100)}%`}
          />

          <button
            type="button"
            className={`music-player__sfx-btn${sfxOn ? ' music-player__sfx-btn--on' : ''}`}
            onClick={handleSfxToggle}
            aria-label={sfxOn ? 'Disable sound effects' : 'Enable sound effects'}
            title={sfxOn ? 'SFX on — click to mute' : 'SFX off — click to enable'}
          >
            {sfxOn ? '🔔' : '🔕'}
          </button>
        </div>
      )}
    </div>
  );
}
