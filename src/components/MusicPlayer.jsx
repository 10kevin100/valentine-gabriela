import React, { useRef, useState, useEffect } from "react";

export default function MusicPlayer({ src, autoPlay = false, muted = false }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  useEffect(() => {
    if (autoPlay && audioRef.current) {
      // Intentar reproducir sin interacción del usuario
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setPlaying(true);
          })
          .catch((error) => {
            console.log("Autoplay bloqueado:", error);
            // Si el autoplay falla, marcar como no reproduciendo
            setPlaying(false);
          });
      }
    }
  }, [autoPlay]);

  return (
    <div className="flex items-center justify-center">
      <button
        onClick={togglePlay}
        className="w-12 h-12 bg-white/90 text-pink-700 rounded-full font-bold shadow-lg hover:scale-110 transition flex items-center justify-center text-xl"
        title={playing ? "Pausar música" : "Reproducir música"}
      >
        {playing ? "⏸️" : "▶️"}
      </button>
      <audio ref={audioRef} src={src} loop preload="auto" autoPlay={autoPlay} muted={muted} />
    </div>
  );
}
