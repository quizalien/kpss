import React from 'react';
import { Composition } from 'remotion';
import { SaglikBakanligiVideo } from './SaglikBakanligi';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SaglikBakanligi"
      component={SaglikBakanligiVideo}
      durationInFrames={2100}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
