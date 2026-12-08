import React, { useEffect, useRef, useState } from 'react';
import './MusicToggle.css';

// Royalty-free ambient track (Pixabay). Replace the src with your own file in
// client/public/ambient.mp3 if you prefer: process.env.PUBLIC_URL + '/ambient.mp3'
const TRACK_SRC =
  'https://cdn.pixabay.com/download/audio/2022/10/25/audio_946bc0eb28.mp3?filename=relaxing-145038.mp3';

const MusicToggle = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const onEnded = () => setIsPlaying(false);
    const onError = () => {
      setHasError(true);
      setIsPlaying(false);
    };

    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);
    return () => {
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audio.pause();
    };
  }, []);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio || hasError) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      audio.volume = 0.35;
      await audio.play();
      setIsPlaying(true);
    } catch (err) {
      setIsPlaying(false);
    }
  };

  return (
    <div className="music-toggle">
      <audio ref={audioRef} src={TRACK_SRC} preload="none" loop />
      <button
        type="button"
        className={`music-toggle-btn ${isPlaying ? 'playing' : ''}`}
        onClick={toggleMusic}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        title={hasError ? 'Music unavailable' : (isPlaying ? 'Pause music' : 'Play music')}
        disabled={hasError}
      >
        <svg
          className="music-icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 18V5l12-2v13" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="19" cy="16" r="2" />
        </svg>
        <span className="music-label">
          {hasError ? 'Music unavailable' : (isPlaying ? 'Music on' : 'Music off')}
        </span>
      </button>
    </div>
  );
};

export default MusicToggle;
