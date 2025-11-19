export default function SectionNav() {
    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    // return (
    //     <div className="fixed top-1/2 right-4 transform -translate-y-1/2 z-50 flex flex-col gap-4">
    //         {["Info", "projects", "contact"].map((section) => (
    //             <button
    //                 key={section}
    //                 onClick={() => scrollToSection(section)}
    //                 className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-500 transition"
    //             >
    //                 {section.charAt(0).toUpperCase() + section.slice(1)}
    //             </button>
    //         ))}
    //     </div>
    // );
}
