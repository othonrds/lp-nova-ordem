'use client';

import { useEffect, useRef, useState } from 'react';

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const animationRef = useRef<number>();
  const [audioInitialized, setAudioInitialized] = useState(false);
  const hasAttemptedConnectionRef = useRef(false); // Track connection attempts

  // Initialize audio context on component mount
  useEffect(() => {
    // Create a simple oscillator to test visualization
    const setupTestOscillator = () => {
      if (!audioContextRef.current) return;
      
      const oscillator = audioContextRef.current.createOscillator();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(440, audioContextRef.current.currentTime);
      
      const gainNode = audioContextRef.current.createGain();
      gainNode.gain.value = 0; // Silent oscillator, just for testing
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContextRef.current.destination);
      
      oscillator.start();
      setTimeout(() => oscillator.stop(), 100); // Stop after 100ms
    };

    // Initialize audio context
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      audioContextRef.current = new AudioContext();
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 256;
      
      const bufferLength = analyserRef.current.frequencyBinCount;
      dataArrayRef.current = new Uint8Array(bufferLength);
      
      // Test the audio context with a silent oscillator
      setupTestOscillator();
      
      console.log("Audio context initialized successfully");
    } catch (error) {
      console.error("Failed to initialize audio context:", error);
    }

    return () => {
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
    };
  }, []);

  // Set up audio element event listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const setAudioData = () => {
      setDuration(audio.duration);
    };

    const setAudioTime = () => {
      setCurrentTime(audio.currentTime);
    };

    // Events
    audio.addEventListener('loadedmetadata', setAudioData);
    audio.addEventListener('timeupdate', setAudioTime);

    // Cleanup
    return () => {
      audio.removeEventListener('loadedmetadata', setAudioData);
      audio.removeEventListener('timeupdate', setAudioTime);
    };
  }, []);

  // Connect audio element to Web Audio API when ready
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioContextRef.current || !analyserRef.current || audioInitialized || hasAttemptedConnectionRef.current) return;

    const connectAudio = () => {
      // Mark that we've attempted a connection to prevent duplicate attempts
      hasAttemptedConnectionRef.current = true;
      
      try {
        if (sourceRef.current) {
          // Already connected
          return;
        }

        // Connect the audio element to the analyser
        sourceRef.current = audioContextRef.current!.createMediaElementSource(audio);
        sourceRef.current.connect(analyserRef.current!);
        analyserRef.current!.connect(audioContextRef.current!.destination);
        
        setAudioInitialized(true);
      } catch (error) {
        // If we get an "already connected" error, just mark as initialized
        if (error instanceof DOMException && error.message.includes('already connected')) {
          setAudioInitialized(true);
          console.log("Audio already connected, continuing with visualization");
        } else {
          console.error("Failed to connect audio element:", error);
        }
      }
    };

    // Connect on first user interaction
    const handleInteraction = () => {
      connectAudio();
      document.removeEventListener('click', handleInteraction);
    };

    document.addEventListener('click', handleInteraction);
    
    return () => {
      document.removeEventListener('click', handleInteraction);
    };
  }, [audioInitialized]);

  // Animation for visualization
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw a static waveform when not playing
    const drawStaticWave = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerY = canvas.height / 2;
      const amplitude = canvas.height / 4;
      const frequency = 0.05;
      
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      
      for (let x = 0; x < canvas.width; x++) {
        const y = centerY + Math.sin(x * frequency) * amplitude * 0.3;
        ctx.lineTo(x, y);
      }
      
      ctx.strokeStyle = 'rgba(163, 255, 0, 0.5)';
      ctx.lineWidth = 2;
      ctx.stroke();
    };

    // Animation function for live audio visualization
    const animate = () => {
      if (!isPlaying || !analyserRef.current || !dataArrayRef.current) {
        drawStaticWave();
        return;
      }

      try {
        // Get frequency data
        analyserRef.current.getByteFrequencyData(dataArrayRef.current);
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const barCount = dataArrayRef.current.length;
        const barWidth = canvas.width / barCount;
        const barGap = 1;
        
        for (let i = 0; i < barCount; i++) {
          // Get normalized height (0-1) from frequency data
          const percent = dataArrayRef.current[i] / 255;
          const height = canvas.height * percent * 0.8;
          
          // Calculate x position
          const x = i * (barWidth + barGap);
          
          // Draw mirrored bars (top and bottom)
          const centerY = canvas.height / 2;
          const barHeight = Math.max(2, height / 2); // Minimum height of 2px
          
          // Gradient color based on frequency intensity
          const intensity = Math.min(1, percent * 1.5);
          const green = Math.floor(255 * intensity);
          const alpha = 0.3 + (0.7 * intensity);
          
          // Top bar
          ctx.fillStyle = `rgba(163, ${green}, 0, ${alpha})`;
          ctx.fillRect(x, centerY - barHeight, barWidth, barHeight);
          
          // Bottom bar (slightly shorter)
          ctx.fillRect(x, centerY, barWidth, barHeight * 0.8);
        }
      } catch (error) {
        console.error("Error in animation:", error);
        drawStaticWave();
      }
      
      animationRef.current = requestAnimationFrame(animate);
    };

    // Start animation
    animate();
    
    // Set up animation loop
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying]);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    // Resume audio context if suspended
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume().catch(error => {
        console.error("Failed to resume AudioContext:", error);
      });
    }

    // Connect audio if not already connected
    if (!audioInitialized && audioContextRef.current && analyserRef.current && !hasAttemptedConnectionRef.current) {
      try {
        hasAttemptedConnectionRef.current = true;
        sourceRef.current = audioContextRef.current.createMediaElementSource(audio);
        sourceRef.current.connect(analyserRef.current);
        analyserRef.current.connect(audioContextRef.current.destination);
        setAudioInitialized(true);
      } catch (error) {
        // If we get an "already connected" error, just mark as initialized
        if (error instanceof DOMException && error.message.includes('already connected')) {
          setAudioInitialized(true);
        } else {
          console.error("Failed to connect audio on play:", error);
        }
      }
    }

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(error => {
        console.error("Failed to play audio:", error);
      });
    }
    setIsPlaying(!isPlaying);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = Number(e.target.value);
    setCurrentTime(audio.currentTime);
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-black/50 p-6 rounded-lg border border-[#D4AF37]/20">
      <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">
        <span className="text-[#D4AF37]">Nossa IA tem um recado pra você:</span>
      </h2>
      
      {/* Animated GIF with looping effect */}
      <div className="mb-6 flex justify-center overflow-hidden">
        <div className="relative w-full max-w-md">
          <img 
            src="https://imagedelivery.net/xVIHcLAprA3z5a44SkpIlA/b6b83604-9b08-4cba-de0b-68b6c2d2f900/public" 
            alt="IA Assistant" 
            className="w-full h-auto animate-breathe"
          />
        </div>
      </div>
      
      <div className="mb-4">
        <canvas 
          ref={canvasRef} 
          width={800} 
          height={100} 
          className="w-full h-24 bg-black/30 rounded-md"
        />
      </div>
      
      <div className="flex items-center justify-between mb-2">
        <span className="text-[#D4AF37]">{formatTime(currentTime)}</span>
        <button 
          onClick={togglePlayPause}
          className="bg-[#D4AF37] hover:bg-[#B8860B] text-black font-medium px-4 py-2 rounded-full"
        >
          {isPlaying ? 'Pausar' : 'Reproduzir'}
        </button>
        <span className="text-[#D4AF37]">{formatTime(duration)}</span>
      </div>
      
      <input
        type="range"
        min={0}
        max={duration || 0}
        value={currentTime}
        onChange={handleTimeChange}
        className="w-full h-2 bg-[#D4AF37]/20 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#D4AF37]"
      />
      
      <audio ref={audioRef} src="/audio_bia.mp3" preload="metadata" />
    </div>
  );
} 