import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ParticleBackground from "./ParticleBackground";

interface GradientTextProps {
  colors: string[];
  animationSpeed: number;
  showBorder?: boolean;
  className?: string;
  children: React.ReactNode;
}

// GradientText Component
const GradientText = ({ colors, animationSpeed, className, children }: GradientTextProps) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prev) => (prev + 1) % 200);
    }, animationSpeed * 10);
    return () => clearInterval(interval);
  }, [animationSpeed]);

  const gradientColors = colors.join(", ");

  return (
    <span
      className={`inline-block ${className}`}
      style={{
        background: `linear-gradient(90deg, ${gradientColors})`,
        backgroundSize: "200% 100%",
        backgroundPosition: `${offset}% 0`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        transition: "background-position 0.3s ease",
      }}
    >
      {children}
    </span>
  );
};

export default function HomeAboutSection() {
  const [loaded, setLoaded] = useState(false);
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Share+Tech&display=swap');
      .share-tech { font-family: 'Share Tech', sans-serif; }
    `;
    document.head.appendChild(style);

    setTimeout(() => setLoaded(true), 50);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="min-h-screen bg-dark text-white flex items-center px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative share-tech overflow-x-hidden">
      <ParticleBackground className="absolute inset-0" count={20} />
      <div
        className={`w-full max-w-[1600px] mx-auto py-12 sm:py-16 md:py-20 transition-transform duration-[1200ms] ease-out ${loaded ? "scale-100 opacity-100" : "scale-95 opacity-0"
          }`}
      >
        {/* Main Heading - Fully Responsive */}
        <div className="mb-8 sm:mb-10 md:mb-12 lg:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold leading-tight share-tech">
            <GradientText
              colors={["#137570", "#cab291", "#003a36", "#cab291", "#137570"]}
              animationSpeed={3}
              showBorder={false}
              className="custom-class"
            >
              Strategic Partnership for
              <br />
              UAE Business Excellence
            </GradientText>
          </h1>
        </div>

        {/* Content Section - Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Image Section - New */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"
                alt="Global HR & PRO UAE Business Support"
                className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-1 bg-primary-light"></div>
                  <p className="share-tech text-white text-lg tracking-widest uppercase">Trusted Partner</p>
                </div>
              </div>
            </div>

            {/* Floating Element */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 backdrop-blur-3xl rounded-full border border-primary/20 flex items-center justify-center animate-pulse hidden md:flex">
              <div className="text-center">
                <p className="text-primary-light text-2xl font-bold">500+</p>
                <p className="text-[10px] text-white/60 tracking-tighter">CLIENTS</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8 sm:space-y-10 share-tech">
            <div className="space-y-6">
              <p className="text-white/90 text-lg sm:text-xl md:text-2xl leading-relaxed font-light">
                Founded on excellence and integrity, we're a premier business
                support firm partnering with organizations across the UAE to
                provide world-leading HR, PRO, and business setup solutions.
              </p>

              <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
                We're unapologetically results-driven and compliance-focused.
                Our team of experts offers a precise and efficient service
                designed to streamline your operations and ensure long-term
                success in the UAE market.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => handleNavigation('/about')}
                className="group bg-primary text-white border border-primary/50 px-8 py-4 rounded-xl text-sm font-semibold tracking-widest hover:bg-primary-dark hover:border-primary-light transition-all flex items-center justify-center gap-3 share-tech"
              >
                LEARN MORE ABOUT US
                <span className="w-2 h-2 rounded-full bg-white group-hover:scale-150 transition-transform"></span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}