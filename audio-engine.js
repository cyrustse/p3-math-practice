// Web Audio interactive SFX engine + Bilingual TTS (Cantonese zh-HK / English en-GB)
import { getLang } from './i18n.js';

let audioCtx = null;
let sfxEnabled = true;

function getCtx() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function setSfxEnabled(enabled) {
  sfxEnabled = Boolean(enabled);
}

export function isSfxEnabled() {
  return sfxEnabled;
}

function playTone(freq, duration = 0.2, type = 'triangle', peakGain = 0.24, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.04);
}

export function playSfx(type) {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  if (type === 'correct') {
    playTone(523.25, 0.14, 'triangle', 0.26, 0);      // C5
    playTone(659.25, 0.14, 'triangle', 0.26, 0.08);   // E5
    playTone(783.99, 0.24, 'triangle', 0.28, 0.16);   // G5
  } else if (type === 'wrong') {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(145, now + 0.22);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  } else if (type === 'win') {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      playTone(f, 0.3, 'triangle', 0.26, idx * 0.11);
    });
  } else if (type === 'pop') {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.08);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  } else if (type === 'splash') {
    playTone(392.0, 0.11, 'sine', 0.2, 0);
    playTone(587.33, 0.18, 'sine', 0.22, 0.07);
  } else if (type === 'click') {
    playTone(620, 0.05, 'sine', 0.12, 0);
  }
}

export function speakText(text, lang = getLang()) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const stripped = String(text).replace(/[🔢⚡🍕⏰📐🗺️📝🧮🏅📕🌟🔥⭐🎉💡🎯📦✅🧩🔷🔶🔺]/g, '');

  if (lang === 'en') {
    const clean = stripped
      .replace(/(\d+)\s*\/\s*(\d+)/g, '$1 over $2')
      .replace(/−/g, ' minus ')
      .replace(/×/g, ' times ')
      .replace(/÷/g, ' divided by ')
      .replace(/=/g, ' equals ')
      .replace(/HK\$/g, 'Hong Kong dollars ');
    const utter = new SpeechSynthesisUtterance(clean);
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const enVoice =
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en-gb')) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en-us')) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
    if (enVoice) utter.voice = enVoice;
    utter.lang = enVoice ? enVoice.lang : 'en-GB';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
    return;
  }

  const clean = stripped
    .replace(/\//g, ' 分之 ')
    .replace(/−/g, ' 減 ')
    .replace(/×/g, ' 乘 ')
    .replace(/÷/g, ' 除 ');
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = 'zh-HK';
  utter.rate = 0.94;
  window.speechSynthesis.speak(utter);
}

export function speakCantonese(text) {
  return speakText(text, getLang());
}
