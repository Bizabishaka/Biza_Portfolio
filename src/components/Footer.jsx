import { Globe, Mail, ArrowUp } from "lucide-react";
import { content } from "../data/content";
import { useState, useEffect } from "react";

const Footer = () => {
  const { footer } = content;

  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-linear-to-br from-gray-900 via-blue-900 to-purple-900 text-white">
      <div className="container mx-auto px-6 py-16">
        {/* Top Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Zakaria Bizabishaka Tech
            </h3>
            <p className="text-blue-200 mb-4 leading-relaxed">{footer.brand}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footer.links.map((link, i) => (
                <li key={i}>
                  <a
                    href={`#${link.toLowerCase().replace(" ", "-")}`}
                    className="text-blue-200 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services (still static or you can map later) */}
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-blue-200">
              <li>Full-stack Development</li>
              <li>AI/ML Solutions</li>
              <li>Frontend Development</li>
              <li>Backend Development</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Connect With Us</h4>

            <div className="space-y-3">
              <a
                href={footer.website}
                className="flex items-center gap-2 text-blue-200 hover:text-white transition-colors"
              >
                <Globe className="w-5 h-5" />
                <span>{footer.website}</span>
              </a>

              <a
                href="https://www.linkedin.com/in/zakaria-bizabishaka-b24a8023a/"
                className="flex items-center gap-2 text-blue-200 hover:text-white transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2a2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6M2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>Zakaria Bizabishaka</span>
              </a>

              <a
                href={`mailto:${footer.email}`}
                className="flex items-center gap-2 text-blue-200 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>{footer.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-blue-200 text-sm">{footer.copyright}</p>

          {showButton && (
            <button
              onClick={scrollToTop}
              className="p-3 bg-white/10 hover:bg-white/20 rounded-lg backdrop-blur-sm border border-white/20 transition-all hover:scale-110"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
