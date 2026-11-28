import { FaHeart, FaLinkedin, FaGithub } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";

const Footer = ({ darkMode }) => {
    const currentYear = new Date().getFullYear();
  return (
    <footer
    style={{
        background: darkMode
        ? 'linear-gradient(to bottom, #000000, #111827)'
        : 'linear-gradient(to bottom, #f9fafb, #f3f4f6)',
        borderColor: darkMode ? '#374151' : '#d1d5db'
    }}
    className="border-t"
    >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-4">
                <div className="text-center md:text-left">
                    <h3 className="text-2xl font-bold text-orange-500 dark:text-white mb-1">
                        Portfolio
                    </h3>
                    <p
                    className="text-sm"
                    style={{
                        color: darkMode ? '#9ca3af' : '#6b7280'
                    }}>
                        Full Stack Developer & UI/UX Designer
                    </p>
                </div>

                {/* CENTER SECTION: Social Icons */}
                <div className="flex gap-3">
                    <a
                    href="#"
                    className="w-9 h-9 rounded-full flex items-center justify-center hover:scale-110 transition-all
                    hover:bg-gradient-to-r hover:from-orange-500 hover:to-amber-500
                    hover:text-white bg-[#1f2937] dark:bg-[#e5e7eb]
                    text-white dark:text-[#1f2937]"
                    >
                       <FaGithub className="text-lg" />
                    </a>
                     <a
                    href="#"
                    className="w-9 h-9 rounded-full flex items-center justify-center hover:scale-110 transition-all
                    hover:bg-gradient-to-r hover:from-orange-500 hover:to-amber-500
                    hover:text-white bg-[#1f2937] dark:bg-[#e5e7eb]
                    text-white dark:text-[#1f2937]"
                    >
                       <FaLinkedin className="text-lg" />
                    </a>
                     <a
                    href="#"
                    className="w-9 h-9 rounded-full flex items-center justify-center hover:scale-110 transition-all
                    hover:bg-gradient-to-r hover:from-orange-500 hover:to-amber-500
                    hover:text-white bg-[#1f2937] dark:bg-[#e5e7eb]
                    text-white dark:text-[#1f2937]"
                    >
                       <FaTwitter className="text-lg" />
                    </a>
                </div>

                {/* RIGHT SECTION: Copyright */}
                <div className="text-center md:text-right">
                    <p className="text-sm flex items-center justify-center md:justify-end
                    gap-1.5"
                    style={{
                        color: darkMode ? '#9ca3af' : '#6b7280'
                    }}>
                        @{currentYear} Made with
                        <FaHeart className="text-red-500" />
                        by <span className="text-[#f97316] font-medium">
                            Shaily Jeet
                        </span>
                    </p>
                </div>
            </div>
        </div>
    </footer>
  )
}

export default Footer