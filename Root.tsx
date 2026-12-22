import React from 'react';
import { Composition } from 'remotion';
import * as SaglikModule from './SaglikBakanligi';

const Comp =
  (SaglikModule as any).SaglikBakanligiVideo ||
  (SaglikModule as any).SaglikBakanligi ||
  (SaglikModule as any).default;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SaglikBakanligi"
      component={Comp}
      durationInFrames={2100}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
