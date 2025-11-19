import { FaEnvelope, FaPhone, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";

export default function ContactSection() {
    return (
        <section
            id="contact"
            className="contact-section px-6 py-20 flex flex-col items-center"
        >
            <div className="text-center mb-12">
                <h2 className="contact-title">Contact Me</h2>
                <p className="contact-subtitle">Here’s how you can reach me</p>
            </div>

            {/* Scrollable horizontal container */}
            <div className="contact-details flex gap-12 overflow-x-auto">
                {/* Email */}
                <div className="contact-item flex items-start gap-4 flex-shrink-0 min-w-[250px]">
                    <FaEnvelope className="contact-icon w-6 flex-shrink-0" />
                    <a href="mailto:f.mayone@hotmail.com" className="contact-link hover:underline flex-1 break-words">
                        f.mayone@hotmail.com
                    </a>
                </div>

                {/* Phone */}
                <div className="contact-item flex items-start gap-4 flex-shrink-0 min-w-[250px]">
                    <FaPhone className="contact-icon w-6 flex-shrink-0" />
                    <a href="tel:+64273808917" className="contact-link hover:underline flex-1 break-words">
                        +64 27 380 8917
                    </a>
                </div>

                {/* LinkedIn */}
                <div className="contact-item flex items-start gap-4 flex-shrink-0 min-w-[250px]">
                    <FaLinkedin className="contact-icon w-6 flex-shrink-0" />
                    <a
                        href="https://www.linkedin.com/in/francescomayone4b0766219/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-link hover:underline flex-1 break-words"
                    >
                        linkedin.com/FrancescoMayone
                    </a>
                </div>

                {/* Address */}
                <div className="contact-item flex items-start gap-4 flex-shrink-0 min-w-[250px]">
                    <FaMapMarkerAlt className="contact-icon w-6 flex-shrink-0" />
                    <div className="contact-link flex-1 break-words">
                        29 Colina Street, Avonhead, CHCH
                    </div>
                </div>
            </div>
        </section>
    );
}
