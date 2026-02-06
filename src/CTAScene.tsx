import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export const CTAScene: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const scale = spring({
        frame,
        fps,
        config: {
            damping: 12,
            stiffness: 100,
        },
    });

    return (
        <div
            className="flex-1 flex flex-col justify-center items-center bg-zinc-950"
            style={{
                width: '100%',
                height: '100%',
            }}
        >
            <h2 className="text-white text-6xl mb-12">Start today at</h2>
            <div
                className="bg-white px-16 py-8 rounded-full"
                style={{ transform: `scale(${scale})` }}
            >
                <span className="text-zinc-950 text-7xl font-black">remotion.dev</span>
            </div>
        </div>
    );
};
