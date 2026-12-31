import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Lightweight, zero-dependency Web Audio ambient synthesizer.
 * Defaults strictly to OFF and never autoplays until explicitly toggled by the user.
 */
export function useAmbientSound() {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);

  const stopAudio = useCallback(() => {
    const ctx = ctxRef.current;
    const gain = masterGainRef.current;
    if (ctx && gain) {
      const now = ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setTargetAtTime(0.0001, now, 0.25);
    }
    window.setTimeout(() => {
      oscillatorsRef.current.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Oscillator already stopped
        }
      });
      oscillatorsRef.current = [];
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => undefined);
        ctxRef.current = null;
      }
      masterGainRef.current = null;
    }, 350);
  }, []);

  const startAudio = useCallback(() => {
    if (typeof window === 'undefined') return false;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    try {
      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;
      filter.Q.value = 1.1;

      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      // Subtle dark cinematic chord drone (D2, A2, F#3 very quiet)
      const freqs = [73.42, 110.0, 146.83];
      const oscs = freqs.map((freq, index) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = index === 2 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        osc.detune.value = index === 1 ? 4 : index === 2 ? -3 : 0;
        oscGain.gain.value = index === 0 ? 0.35 : index === 1 ? 0.22 : 0.08;
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        return osc;
      });

      // Gentle slow LFO breathing on the lowpass cutoff
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.value = 0.08;
      lfoGain.gain.value = 140;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();
      oscs.push(lfo);

      masterGain.gain.setTargetAtTime(0.045, ctx.currentTime, 0.55);

      ctxRef.current = ctx;
      masterGainRef.current = masterGain;
      oscillatorsRef.current = oscs;
      return true;
    } catch {
      return false;
    }
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      if (prev) {
        stopAudio();
        return false;
      }
      return startAudio();
    });
  }, [startAudio, stopAudio]);

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, [stopAudio]);

  return { soundEnabled, toggleSound };
}
