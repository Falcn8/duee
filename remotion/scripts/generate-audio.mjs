import {mkdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const sampleRate = 44100;
const durationSeconds = 28;
const frames = sampleRate * durationSeconds;
const channels = 2;
const bytesPerSample = 2;
const pcmBytes = frames * channels * bytesPerSample;
const buffer = Buffer.alloc(44 + pcmBytes);

buffer.write('RIFF', 0);
buffer.writeUInt32LE(36 + pcmBytes, 4);
buffer.write('WAVE', 8);
buffer.write('fmt ', 12);
buffer.writeUInt32LE(16, 16);
buffer.writeUInt16LE(1, 20);
buffer.writeUInt16LE(channels, 22);
buffer.writeUInt32LE(sampleRate, 24);
buffer.writeUInt32LE(sampleRate * channels * bytesPerSample, 28);
buffer.writeUInt16LE(channels * bytesPerSample, 32);
buffer.writeUInt16LE(bytesPerSample * 8, 34);
buffer.write('data', 36);
buffer.writeUInt32LE(pcmBytes, 40);

const notes = [130.81, 196.0, 293.66];
const transitions = [0, 3, 13, 20];

for (let i = 0; i < frames; i += 1) {
  const t = i / sampleRate;
  const fadeIn = Math.min(1, t / 2.2);
  const fadeOut = Math.min(1, (durationSeconds - t) / 2.8);
  const breathing = 0.72 + 0.28 * Math.sin((Math.PI * 2 * t) / 9.5);
  let value = 0;

  notes.forEach((frequency, index) => {
    const drift = 1 + 0.0018 * Math.sin(t * (0.31 + index * 0.08));
    value += Math.sin(Math.PI * 2 * frequency * drift * t + index * 0.7) * (0.035 / (index + 1));
  });

  transitions.forEach((start, index) => {
    const local = t - start;
    if (local >= 0 && local < 2.6) {
      const env = Math.exp(-local * 1.8) * Math.min(1, local * 6);
      value += Math.sin(Math.PI * 2 * (392 + index * 24) * local) * 0.035 * env;
      value += Math.sin(Math.PI * 2 * (523.25 + index * 18) * local) * 0.018 * env;
    }
  });

  value *= fadeIn * fadeOut * breathing;
  const left = Math.max(-1, Math.min(1, value * (0.98 + 0.02 * Math.sin(t * 0.7))));
  const right = Math.max(-1, Math.min(1, value * (0.98 + 0.02 * Math.cos(t * 0.6))));
  const offset = 44 + i * 4;
  buffer.writeInt16LE(Math.round(left * 32767), offset);
  buffer.writeInt16LE(Math.round(right * 32767), offset + 2);
}

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(scriptDir, '..', 'public');
await mkdir(publicDir, {recursive: true});
await writeFile(path.join(publicDir, 'duee-ambient.wav'), buffer);
