const projects = [
    { title: "Social App Prototype", image: "/social_app_proto.png", link: "#" },
    { title: "Fachschaft Website", image: "/fsi_website_preview.png", link: "#" },
    { title: "Cybersecurity Game", image: "/doors_preview.png", link: "/projects/doors95" },
    { title: "Flowmodoro Timer App", image: "flowmodoro_app_screenshots.png", link: "#" },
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

export default function WorkSection() {
    return (
        <section className="scroll-mt-24" id="work">
            <div className="px-8 md:px-12 py-24 max-w-2xl mx-auto">
                <h2 className="text-2xl tracking-tight font-serif text-black mb-8 fade-in-title">
                    Work.
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 orchestration">
                    {projects.map((project, index) => (
                        <a
                            key={project.title}
                            href={project.link}
                            className="group block relative"
                            style={
                                {
                                    "--stagger": index + 10,
                                } as React.CSSProperties
                            }
                        >
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-auto rounded-lg shadow-md"
                            />
                            <div className="absolute inset-0 bg-gray-700/20 backdrop-blur-sm rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <span className="text-white text-lg font-medium">
                                    {project.title}
                                </span>
                            </div>
                        </a>
                    ))}
                </div>

                <style>{orchestrationStyles}</style>
                <style>{`
                    @keyframes fadeInTitle {
                        0% {
                            opacity: 0;
                            transform: translateY(-10px);
                        }
                        50% {
                            opacity: 0;
                            transform: translateY(-10px);
                        }
                        100% {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }
                    .fade-in-title {
                        animation: fadeInTitle 1.8s ease-in-out;
                    }
                `}</style>
            </div>
        </section>
    );
}
