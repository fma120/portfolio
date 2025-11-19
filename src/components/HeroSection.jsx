import { motion } from "framer-motion";

export default function HeroSection({ darkMode, setDarkMode }) {
    return (
        <section className="hero-section">
            {/* Background animated circles */}
            <div className="absolute inset-0">
                <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 0.25, scale: 1 }}
                    transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
                    className="hero-circle-red"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 0.25, scale: 1 }}
                    transition={{ duration: 5, repeat: Infinity, repeatType: "reverse" }}
                    className="hero-circle-green"
                />
            </div>

            {/* Content */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2 }}
                className="relative z-10 text-center px-6"
            >
                <h1 className="hero-title">
                    Francesco <span>Mayone</span>
                </h1>

                <p className="hero-subtitle">
                    Mechatronics Engineer
                </p>
                <p className="hero-subsubtitle">
                    Robotics · Control Systems · Software · Electrical
                </p>
                <p className="hero-subsubtitle">
                    This web page was designed to make my CV more interactive, while also show case my web development skills.
                </p>

                {/* Call to action buttons */}
                <div className="hero-buttons">
                    <a href="#projects" className="btn-primary">
                        View Projects
                    </a>

                    <a href="#contact" className="btn-secondary">
                        Contact Me
                    </a>
                </div>

                {/* Global dark/light toggle */}
                <button
                    className="toggle-mode mt-12"
                    onClick={() => setDarkMode(!darkMode)}
                >
                    {darkMode ? "Light Mode" : "Dark Mode"}
                </button>
            </motion.div>
        </section>
    );
}
