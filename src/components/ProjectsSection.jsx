import { useState, useEffect, useRef } from "react";
import { projects } from "../data/projects";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function ProjectsSection() {
    const [expanded, setExpanded] = useState(null);
    const [cardHeight, setCardHeight] = useState(0);
    const cardRefs = useRef([]);

    useEffect(() => {
        const heights = cardRefs.current.map((ref) => ref?.offsetHeight || 0);
        const maxHeight = Math.max(...heights);
        setCardHeight(maxHeight);
    }, []);

    const toggleExpand = (id) => {
        setExpanded(expanded === id ? null : id);
    };

    const navigateProject = (direction) => {
        if (expanded === null) return;
        const currentIndex = projects.findIndex((p) => p.id === expanded);
        let newIndex;
        if (direction === "prev") {
            newIndex = (currentIndex - 1 + projects.length) % projects.length;
        } else {
            newIndex = (currentIndex + 1) % projects.length;
        }
        setExpanded(projects[newIndex].id);
    };

    return (
        <section
            id="projects"
            className="projects-section px-6 py-20 w-full transition-colors duration-500 flex flex-col items-center"
        >
            <div className="text-center mb-12">
                <h3 className="text-4xl md:text-5xl font-bold mb-2 text-gray-900 dark:text-white">
                    Projects
                </h3>
                <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
                    Some highlights from my work and experience. Click boxes for more details.
                </p>
            </div>

            <div className="projects-grid flex flex-wrap items-start justify-center gap-6 w-full">
                {projects.map((project, index) => {
                    const isExpanded = expanded === project.id;

                    return (
                        <div
                            key={project.id}
                            ref={(el) => (cardRefs.current[index] = el)}
                            className={`project-card relative rounded-2xl shadow-xl cursor-pointer transition-all duration-500
                                ${isExpanded
                                    ? "flex-[1_1_100%] w-full max-w-[95vw] flex flex-col bg-white dark:bg-gray-900 z-30 p-12 order-first"
                                    : "flex-1 min-w-[280px] max-w-[350px] flex flex-col justify-start p-6"
                                }`}
                            style={{ minHeight: !isExpanded ? `${cardHeight}px` : "auto" }}
                            onClick={() => toggleExpand(project.id)}
                        >
                            <div className={`flex flex-col flex-1 justify-start ${isExpanded ? "px-8 py-4" : ""}`}>
                                <h3 className="text-xl md:text-2xl font-bold mb-2">{project.title}</h3>
                                <p className="text-gray-700 dark:text-gray-300 mb-3">{project.subtitle}</p>

                                {!isExpanded && (
                                    <>
                                        <p className="text-gray-700 dark:text-gray-300 mb-4">{project.description}</p>
                                        {project.tags && (
                                            <div className="flex flex-wrap gap-2 mt-auto">
                                                {project.tags.map((tag, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="px-3 py-1 rounded-full text-sm font-semibold bg-yellow-300 dark:bg-blue-700 text-gray-900 dark:text-white"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                )}

                                {isExpanded && (
                                    <>
                                        {project.paragraphs.length > 0 && (
                                            <div className="mb-6 text-gray-800 dark:text-gray-200 space-y-4">
                                                {project.paragraphs.map((para, idx) => (
                                                    <p key={idx}>{para}</p>
                                                ))}
                                            </div>
                                        )}

                                        {project.images && project.images.length > 0 && (
                                            <div className="expanded-images">
                                                {project.images.map((src, index) => (
                                                    <img key={index} src={src} alt="" className="expanded-img" />
                                                ))}
                                            </div>
                                        )}

                                    </>
                                )}
                            </div>

                            {isExpanded && (
                                <div className="relative w-full mt-4 flex justify-center items-center">
                                    <button
                                        className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-gray-200 dark:bg-gray-700 p-3 rounded-full shadow-lg"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            navigateProject("prev");
                                        }}
                                    >
                                        <FaChevronLeft />
                                    </button>

                                    <button
                                        className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-gray-200 dark:bg-gray-700 p-3 rounded-full shadow-lg"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            navigateProject("next");
                                        }}
                                    >
                                        <FaChevronRight />
                                    </button>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
