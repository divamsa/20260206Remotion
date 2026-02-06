import { interpolate, useCurrentFrame } from "remotion";

export const TechnicalScene: React.FC = () => {
    const frame = useCurrentFrame();

    const slideX = interpolate(frame, [0, 30], [-1000, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    return (
        <div
            className="flex-1 flex flex-col justify-center items-center bg-blue-900"
            style={{
                width: '100%',
                height: '100%',
            }}
        >
            <div
                style={{ transform: `translateX(${slideX}px)` }}
                className="max-w-4xl p-12 bg-white/10 rounded-4xl backdrop-blur-md border border-white/20"
            >
                <h2 className="text-white text-7xl font-black mb-10">Programmatic Video</h2>
                <ul className="text-blue-100 text-5xl space-y-6">
                    <li>✅ Type-safe with TypeScript</li>
                    <li>✅ Deterministic rendering</li>
                    <li>✅ CI/CD Ready</li>
                </ul>
            </div>
        </div>
    );
};
