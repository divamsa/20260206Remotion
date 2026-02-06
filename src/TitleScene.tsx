import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: {
      damping: 12,
    },
  });

  return (
    <div
      className="flex-1 flex justify-center items-center bg-zinc-900"
      style={{
        width: '100%',
        height: '100%',
      }}
    >
      <h1
        className="text-white text-9xl font-bold"
        style={{
          transform: `scale(${entrance})`,
          opacity: entrance,
        }}
      >
        What is <span className="text-blue-500">Remotion</span>?
      </h1>
    </div>
  );
};
