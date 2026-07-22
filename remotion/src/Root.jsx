import React from 'react';
import {Composition} from 'remotion';
import {DueePromo} from './DueePromo';

export const DueeVideoRoot = () => (
  <Composition
    id="DueePromo"
    component={DueePromo}
    durationInFrames={840}
    fps={30}
    width={1920}
    height={1080}
  />
);
