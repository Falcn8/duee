import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const colors = {
  background: '#eef2f7',
  backgroundDeep: '#dbe3ee',
  ink: '#101827',
  muted: '#5e6c80',
  navy: '#1a2d4a',
  pale: '#f8fafe',
  line: '#cbd4e1',
  blue: '#5076b8',
};

const fontFamily = '"Avenir Next", "SF Pro Display", "Helvetica Neue", Arial, sans-serif';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};

const fade = (frame, start, end) => interpolate(frame, [start, end], [0, 1], clamp);

const Scene = ({children}) => (
  <AbsoluteFill
    style={{
      fontFamily,
      color: colors.ink,
      background:
        'radial-gradient(circle at 16% 8%, rgba(255,255,255,0.95), rgba(255,255,255,0) 34%), radial-gradient(circle at 92% 84%, rgba(187,203,224,0.62), rgba(187,203,224,0) 38%), linear-gradient(145deg, #f2f5f9 0%, #e8edf4 58%, #dfe7f0 100%)',
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.22,
        backgroundImage:
          'linear-gradient(rgba(45,64,92,.10) 1px, transparent 1px), linear-gradient(90deg, rgba(45,64,92,.10) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
        maskImage: 'linear-gradient(to bottom, black, transparent 88%)',
      }}
    />
    {children}
  </AbsoluteFill>
);

const Wordmark = ({size = 80, light = false}) => (
  <div
    style={{
      fontSize: size,
      fontWeight: 650,
      letterSpacing: '-0.05em',
      lineHeight: 0.92,
      color: light ? '#f7f9fc' : colors.ink,
    }}
  >
    duee
  </div>
);

const Pill = ({children, delay = 0, frame}) => {
  const reveal = spring({frame: frame - delay, fps: 30, config: {damping: 18, stiffness: 120}});
  return (
    <div
      style={{
        opacity: reveal,
        transform: `translateY(${interpolate(reveal, [0, 1], [22, 0])}px)`,
        border: `1px solid ${colors.line}`,
        borderRadius: 999,
        padding: '15px 24px',
        background: 'rgba(251,253,255,.80)',
        boxShadow: '0 12px 34px rgba(37,52,75,.08)',
        fontSize: 22,
        fontWeight: 600,
        color: colors.muted,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </div>
  );
};

const Hero = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const rise = spring({frame, fps, config: {damping: 17, stiffness: 90}});
  const exit = interpolate(frame, [70, 90], [1, 0], clamp);
  const chipShift = Math.sin(frame / 28) * 10;

  return (
    <Scene>
      <div
        style={{
          position: 'absolute',
          top: 144,
          left: 160,
          opacity: 0.55 * rise,
          transform: `translateY(${chipShift}px) rotate(-6deg)`,
          border: `1px solid ${colors.line}`,
          borderRadius: 20,
          padding: '20px 28px',
          background: 'rgba(255,255,255,.65)',
          fontSize: 24,
          fontWeight: 650,
          color: colors.muted,
        }}
      >
        due today
      </div>
      <div
        style={{
          position: 'absolute',
          right: 164,
          bottom: 158,
          opacity: 0.5 * rise,
          transform: `translateY(${-chipShift}px) rotate(5deg)`,
          border: `1px solid ${colors.line}`,
          borderRadius: 20,
          padding: '20px 28px',
          background: 'rgba(255,255,255,.65)',
          fontSize: 24,
          fontWeight: 650,
          color: colors.muted,
        }}
      >
        in 2 days
      </div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 38,
          opacity: rise * exit,
          transform: `translateY(${interpolate(rise, [0, 1], [42, 0])}px) scale(${interpolate(rise, [0, 1], [.96, 1])})`,
        }}
      >
        <Wordmark size={150} />
        <div
          style={{
            fontSize: 44,
            fontWeight: 520,
            letterSpacing: '-0.025em',
            color: colors.muted,
          }}
        >
          Stay ahead. Stay calm.
        </div>
      </div>
    </Scene>
  );
};

const AppWindow = ({completed = false, progress = 1}) => (
  <div
    style={{
      position: 'absolute',
      left: 260,
      top: 285,
      width: 1400,
      height: 650,
      borderRadius: 34,
      overflow: 'hidden',
      border: '1px solid rgba(109,126,151,.24)',
      background: '#f4f6fa',
      boxShadow: '0 42px 100px rgba(35,51,75,.19), 0 8px 24px rgba(35,51,75,.11)',
      opacity: progress,
      transform: `translateY(${interpolate(progress, [0, 1], [54, 0])}px) scale(${interpolate(progress, [0, 1], [.96, 1])})`,
    }}
  >
    <div
      style={{
        height: 54,
        display: 'flex',
        alignItems: 'center',
        gap: 13,
        paddingLeft: 24,
        background: 'rgba(242,245,249,.95)',
        borderBottom: '1px solid rgba(109,126,151,.16)',
      }}
    >
      {['#ff6b63', '#f4bd4f', '#54c761'].map((color) => (
        <div key={color} style={{width: 14, height: 14, borderRadius: 99, background: color}} />
      ))}
      <div
        style={{
          marginLeft: 24,
          fontSize: 18,
          fontWeight: 600,
          color: '#8793a4',
        }}
      >
        duee
      </div>
    </div>
    <div style={{position: 'relative', height: 596, overflow: 'hidden'}}>
      <Img
        src={staticFile(completed ? 'app-complete.png' : 'app-tasks.png')}
        style={{width: '100%', height: '984px', objectFit: 'cover', objectPosition: 'top'}}
      />
    </div>
  </div>
);

const DesktopDemo = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 19, stiffness: 88}});
  const completedOpacity = fade(frame, 218, 228);
  const cursorProgress = spring({frame: frame - 155, fps, config: {damping: 17, stiffness: 68}});
  const cursorX = interpolate(cursorProgress, [0, 1], [1500, 440]);
  const cursorY = interpolate(cursorProgress, [0, 1], [820, 590]);
  const clickPulse = interpolate(frame, [214, 219, 228], [0, 1, 0], clamp);
  const copyOpacity = interpolate(frame, [0, 18, 142, 160], [0, 1, 1, 0], clamp);
  const doneCopyOpacity = interpolate(frame, [175, 194, 255, 270], [0, 1, 1, 0], clamp);

  return (
    <Scene>
      <div style={{position: 'absolute', left: 116, top: 88}}>
        <Wordmark size={50} />
      </div>
      <div
        style={{
          position: 'absolute',
          top: 86,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: copyOpacity,
        }}
      >
        <div style={{fontSize: 54, fontWeight: 630, letterSpacing: '-0.035em'}}>Everything due, at a glance.</div>
        <div style={{fontSize: 25, color: colors.muted, marginTop: 12}}>Dates, priorities, and progress — without the noise.</div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: doneCopyOpacity,
        }}
      >
        <div style={{fontSize: 54, fontWeight: 630, letterSpacing: '-0.035em'}}>Done in one click.</div>
        <div style={{fontSize: 25, color: colors.muted, marginTop: 12}}>A tiny action. A quieter mind.</div>
      </div>
      <AppWindow progress={enter} />
      <div style={{opacity: completedOpacity}}>
        <AppWindow completed progress={enter} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: cursorX,
          top: cursorY,
          width: 28,
          height: 28,
          borderRadius: 999,
          background: '#fff',
          border: `3px solid ${colors.navy}`,
          boxShadow: '0 8px 16px rgba(16,24,39,.25)',
          opacity: fade(frame, 150, 162) * interpolate(frame, [245, 264], [1, 0], clamp),
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 416,
          top: 566,
          width: 76,
          height: 76,
          borderRadius: 999,
          border: `4px solid rgba(80,118,184,${0.75 * clickPulse})`,
          transform: `scale(${interpolate(clickPulse, [0, 1], [.4, 1.35])})`,
          opacity: clickPulse,
        }}
      />
    </Scene>
  );
};

const MobileScene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const phoneIn = spring({frame, fps, config: {damping: 19, stiffness: 86}});
  const copyIn = spring({frame: frame - 18, fps, config: {damping: 18, stiffness: 92}});
  const exit = interpolate(frame, [190, 210], [1, 0], clamp);

  return (
    <Scene>
      <div
        style={{
          position: 'absolute',
          left: 360,
          top: 82,
          width: 485,
          height: 920,
          borderRadius: 72,
          background: '#0e1725',
          boxShadow: '0 46px 110px rgba(30,44,65,.26)',
          padding: 16,
          opacity: phoneIn * exit,
          transform: `translateY(${interpolate(phoneIn, [0, 1], [74, 0])}px) rotate(${interpolate(phoneIn, [0, 1], [-4, 0])}deg)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 29,
            left: '50%',
            width: 150,
            height: 30,
            marginLeft: -75,
            borderRadius: 999,
            background: '#0e1725',
            zIndex: 2,
          }}
        />
        <div style={{width: '100%', height: '100%', overflow: 'hidden', borderRadius: 56, background: colors.pale}}>
          <Img src={staticFile('app-mobile.png')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top'}} />
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 980,
          top: 230,
          width: 720,
          opacity: copyIn * exit,
          transform: `translateY(${interpolate(copyIn, [0, 1], [36, 0])}px)`,
        }}
      >
        <Wordmark size={66} />
        <div style={{fontSize: 66, fontWeight: 630, lineHeight: 1.08, letterSpacing: '-0.042em', marginTop: 50}}>
          One calm list.
          <br />
          Every screen.
        </div>
        <div style={{fontSize: 27, color: colors.muted, lineHeight: 1.5, marginTop: 26, maxWidth: 610}}>
          Keep deadlines close on desktop and mobile, with the same focused experience everywhere.
        </div>
        <div style={{display: 'flex', gap: 14, marginTop: 54, flexWrap: 'wrap'}}>
          <Pill frame={frame} delay={56}>Smart due labels</Pill>
          <Pill frame={frame} delay={68}>Calendar view</Pill>
          <Pill frame={frame} delay={80}>Device sync</Pill>
        </div>
      </div>
    </Scene>
  );
};

const EndCard = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const reveal = spring({frame, fps, config: {damping: 18, stiffness: 82}});
  const urlReveal = spring({frame: frame - 46, fps, config: {damping: 18, stiffness: 105}});
  const sweep = interpolate(frame, [20, 210], [-500, 2200], clamp);

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        color: '#f7f9fc',
        background: 'linear-gradient(140deg, #13233b 0%, #1b3150 55%, #243d61 100%)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: sweep,
          top: -220,
          width: 360,
          height: 1500,
          transform: 'rotate(22deg)',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.08), transparent)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 34,
          opacity: reveal,
          transform: `translateY(${interpolate(reveal, [0, 1], [42, 0])}px)`,
        }}
      >
        <div
          style={{
            width: 128,
            height: 128,
            borderRadius: 34,
            background: '#f7f9fc',
            color: colors.navy,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: '-0.08em',
            boxShadow: '0 28px 64px rgba(3,10,21,.28)',
          }}
        >
          d
        </div>
        <Wordmark size={132} light />
        <div style={{fontSize: 42, color: '#c9d5e6', letterSpacing: '-0.018em'}}>Stay ahead. Stay calm.</div>
        <div
          style={{
            opacity: urlReveal,
            transform: `translateY(${interpolate(urlReveal, [0, 1], [20, 0])}px)`,
            marginTop: 42,
            padding: '18px 32px',
            border: '1px solid rgba(230,238,249,.34)',
            borderRadius: 999,
            background: 'rgba(255,255,255,.06)',
            fontSize: 27,
            fontWeight: 600,
            color: '#eef4fb',
            letterSpacing: '.01em',
          }}
        >
          duee.hexagon.one
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const DueePromo = () => (
  <AbsoluteFill style={{background: colors.background}}>
    <Audio src={staticFile('duee-ambient.wav')} volume={0.42} />
    <Sequence from={0} durationInFrames={90}>
      <Hero />
    </Sequence>
    <Sequence from={90} durationInFrames={300}>
      <DesktopDemo />
    </Sequence>
    <Sequence from={390} durationInFrames={210}>
      <MobileScene />
    </Sequence>
    <Sequence from={600} durationInFrames={240}>
      <EndCard />
    </Sequence>
  </AbsoluteFill>
);
