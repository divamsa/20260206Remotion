import { spring, useCurrentFrame, useVideoConfig } from "remotion";

const SkillBadge: React.FC<{ text: string; color: string; delay: number }> = ({ text, color, delay }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const entrance = spring({
        frame: frame - delay,
        fps,
        config: {
            damping: 10,
        },
    });

    return (
        <div
            className={`${color} px-8 py-4 rounded-xl shadow-lg border-2 border-white/20`}
            style={{
                transform: `scale(${entrance})`,
                opacity: entrance,
            }}
        >
            <span className="text-white text-5xl font-bold">{text}</span>
        </div>
    );
};

export const WebSkillsScene: React.FC = () => {
    return (
        <div
            className="flex-1 flex flex-col justify-center items-center bg-zinc-900"
            style={{
                width: '100%',
                height: '100%',
            }}
        >
            <h2 className="text-white text-6xl font-bold mb-16">Use your web skills</h2>
            <div className="flex gap-10">
                <SkillBadge text="HTML" color="bg-orange-500" delay={0} />
                <SkillBadge text="CSS" color="bg-blue-500" delay={5} />
                <SkillBadge text="JavaScript" color="bg-yellow-500" delay={10} />
                <SkillBadge text="React" color="bg-cyan-500" delay={15} />
            </div>
        </div>
    );
};
