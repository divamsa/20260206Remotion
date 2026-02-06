import { Series } from "remotion";
import { TitleScene } from "./TitleScene";
import { ValuePropScene } from "./ValuePropScene";
import { WebSkillsScene } from "./WebSkillsScene";
import { TechnicalScene } from "./TechnicalScene";
import { CTAScene } from "./CTAScene";

export const MyComposition = () => {
  return (
    <Series>
      <Series.Sequence durationInFrames={60}>
        <TitleScene />
      </Series.Sequence>
      <Series.Sequence durationInFrames={75}>
        <ValuePropScene />
      </Series.Sequence>
      <Series.Sequence durationInFrames={90}>
        <WebSkillsScene />
      </Series.Sequence>
      <Series.Sequence durationInFrames={90}>
        <TechnicalScene />
      </Series.Sequence>
      <Series.Sequence durationInFrames={75}>
        <CTAScene />
      </Series.Sequence>
    </Series>
  );
};
