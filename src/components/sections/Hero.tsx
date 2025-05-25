import { ArrowRight } from "lucide-react";

const COPY = [
    "I'm a developer and UI designer specializing in building user-friendly websites and applications.",
    "I focus on creating clean, modern designs that are easy to use and navigate.",
];

const orchestrationStyles = `
.orchestration {
    padding: 0;
}
.orchestration > * {
    animation: enter 0.6s ease both;
    animation-delay: calc(var(--delay, 120ms) * var(--stagger, 0));
    --delay: 120ms;
}
@keyframes enter {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
`;

export default function Orchestration() {
    return (
        <section className="pt-42 pb-28 px-8 md:px-12 py-24 max-w-2xl mx-auto relative fade-in-hero">
            <style>{orchestrationStyles}</style>
            <div className="relative orchestration">
                <h1
                    className="font-serif text-3xl md:text-4xl leading-snug mb-6 tracking-tight"
                    style={{ "--stagger": 0 } as React.CSSProperties}
                >
                    Creating thoughtful digital experiences.
                </h1>
                <p
                    className="text-base text-black/60 mb-8 max-w-xl"
                    style={{ "--stagger": 1 } as React.CSSProperties}
                >
                    {COPY[0]} {COPY[1]}
                </p>
                <a
                    href="#work"
                    className="inline-flex items-center group"
                    style={{ "--stagger": 2 } as React.CSSProperties}
                >
                    <span className="mr-2 border-b border-gray-600 pb-1 transition-all group-hover:border-black">
                        View work
                    </span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
            </div>
            <style>
                {`
                @keyframes fadeInHero {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .fade-in-hero {
                    animation: fadeInHero 0.8s cubic-bezier(0.455,0.03,0.515,0.955) forwards;
                }
                `}
            </style>
        </section>
    );
}
