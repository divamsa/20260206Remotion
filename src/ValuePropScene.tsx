import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const ValuePropScene: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const opacity = interpolate(frame, [0, 20], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    const translateY = interpolate(frame, [0, 30], [50, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    return (
        <div
            className="flex-1 flex flex-col justify-center items-center bg-zinc-800"
            style={{
                width: '100%',
                height: '100%',
            }}
        >
            <div
                style={{
                    opacity,
                    transform: `translateY(${translateY}px)`,
                }}
                className="text-center"
            >
                <p className="text-white text-6xl font-semibold mb-8">
                    Create videos using
                </p>
                <div className="bg-blue-600 px-8 py-4 rounded-3xl">
                    <span className="text-white text-8xl font-black">React</span>
                </div>
            </div>
        </div>
    );
};
