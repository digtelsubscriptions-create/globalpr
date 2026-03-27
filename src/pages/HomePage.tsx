import React, {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  ReactElement,
  ReactNode,
  RefObject,
  useEffect,
  useMemo,
  useRef
} from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Home, Phone, Sparkles } from 'lucide-react';
import AboutPage from '../components/About';
import HomeService from '../components/HomeService';

// Add Share Tech font
const fontStyle = document.createElement('style');
fontStyle.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Share+Tech&display=swap');
  .share-tech { font-family: 'Share Tech', sans-serif; }
`;
if (!document.head.querySelector('style[data-font="share-tech"]')) {
  fontStyle.setAttribute('data-font', 'share-tech');
  document.head.appendChild(fontStyle);
}

// CardSwap Component
interface CardSwapProps {
  width?: number | string;
  height?: number | string;
  cardDistance?: number;
  verticalDistance?: number;
  delay?: number;
  pauseOnHover?: boolean;
  onCardClick?: (idx: number) => void;
  skewAmount?: number;
  easing?: 'linear' | 'elastic';
  children: ReactNode;
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  customClass?: string;
}

const Card = forwardRef<HTMLDivElement, CardProps>(({ customClass, ...rest }, ref) => (
  <div
    ref={ref}
    {...rest}
    className={`absolute top-1/2 left-1/2 rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-xl shadow-2xl [transform-style:preserve-3d] [will-change:transform] [backface-visibility:hidden] ${customClass ?? ''} ${rest.className ?? ''}`.trim()}
  />
));
Card.displayName = 'Card';

type CardRef = RefObject<HTMLDivElement | null>;
interface Slot {
  x: number;
  y: number;
  z: number;
  zIndex: number;
}

const makeSlot = (i: number, distX: number, distY: number, total: number): Slot => ({
  x: i * distX,
  y: -i * distY,
  z: -i * distX * 1.5,
  zIndex: total - i
});

const placeNow = (el: HTMLElement, slot: Slot, skew: number) => {
  el.style.transform = `translate3d(${slot.x}px, ${slot.y}px, ${slot.z}px) translate(-50%, -50%) skewY(${skew}deg)`;
  el.style.transformOrigin = 'center center';
  el.style.zIndex = String(slot.zIndex);
};

const CardSwap: React.FC<CardSwapProps> = ({
  width = 400,
  height = 300,
  cardDistance = 50,
  verticalDistance = 60,
  delay = 4000,
  pauseOnHover = true,
  onCardClick,
  skewAmount = 4,
  children
}) => {
  const childArr = useMemo(() => Children.toArray(children) as ReactElement<CardProps>[], [children]);
  const refs = useMemo<CardRef[]>(() => childArr.map(() => React.createRef<HTMLDivElement>()), [childArr.length]);
  const order = useRef<number[]>(Array.from({ length: childArr.length }, (_, i) => i));
  const intervalRef = useRef<number>(0);
  const container = useRef<HTMLDivElement>(null);
  const isPaused = useRef(false);

  useEffect(() => {
    const total = refs.length;
    refs.forEach((r, i) => placeNow(r.current!, makeSlot(i, cardDistance, verticalDistance, total), skewAmount));

    const swap = () => {
      if (order.current.length < 2 || isPaused.current) return;

      const [front, ...rest] = order.current;
      const elFront = refs[front].current!;

      elFront.style.transition = 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      elFront.style.transform = `translate3d(${0}px, ${500}px, ${0}px) translate(-50%, -50%) skewY(${skewAmount}deg)`;

      setTimeout(() => {
        rest.forEach((idx, i) => {
          const el = refs[idx].current!;
          const slot = makeSlot(i, cardDistance, verticalDistance, refs.length);
          el.style.transition = 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
          el.style.zIndex = String(slot.zIndex);
          el.style.transform = `translate3d(${slot.x}px, ${slot.y}px, ${slot.z}px) translate(-50%, -50%) skewY(${skewAmount}deg)`;
        });

        setTimeout(() => {
          const backSlot = makeSlot(refs.length - 1, cardDistance, verticalDistance, refs.length);
          elFront.style.zIndex = String(backSlot.zIndex);
          elFront.style.transform = `translate3d(${backSlot.x}px, ${backSlot.y}px, ${backSlot.z}px) translate(-50%, -50%) skewY(${skewAmount}deg)`;

          setTimeout(() => {
            order.current = [...rest, front];
          }, 400);
        }, 600);
      }, 400);
    };

    swap();
    intervalRef.current = window.setInterval(swap, delay);

    if (pauseOnHover) {
      const node = container.current!;
      const pause = () => {
        isPaused.current = true;
        clearInterval(intervalRef.current);
      };
      const resume = () => {
        isPaused.current = false;
        intervalRef.current = window.setInterval(swap, delay);
      };
      node.addEventListener('mouseenter', pause);
      node.addEventListener('mouseleave', resume);
      return () => {
        node.removeEventListener('mouseenter', pause);
        node.removeEventListener('mouseleave', resume);
        clearInterval(intervalRef.current);
      };
    }
    return () => clearInterval(intervalRef.current);
  }, [cardDistance, verticalDistance, delay, pauseOnHover, skewAmount]);

  const rendered = childArr.map((child, i) =>
    isValidElement<CardProps>(child)
      ? cloneElement(child, {
        key: i,
        ref: refs[i],
        style: { width, height, ...(child.props.style ?? {}) },
        onClick: (e: any) => {
          child.props.onClick?.(e);
          onCardClick?.(i);
        }
      } as any)
      : child
  );

  return (
    <div
      ref={container}
      className="absolute bottom-0 right-0 transform translate-x-[5%] translate-y-[20%] origin-bottom-right"
      style={{
        width,
        height,
        perspective: '900px',
        overflow: 'visible'
      }}
    >
      {rendered}
    </div>
  );
};

// Main HomePage Component
function HomePage() {
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-dark min-h-screen share-tech overflow-x-hidden text-white">
      {/* Hero Section - Fully Responsive */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-black">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/dxq0nrirt/image/upload/v1768626714/21481647_kpoutm.jpg')] bg-cover bg-center bg-no-repeat"></div>
          <div className="absolute inset-0 bg-black/80"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full relative z-20 py-16 sm:py-20 md:py-24">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 md:gap-16 lg:gap-20 xl:gap-24 items-center">
            <div className="space-y-6 sm:space-y-8 text-center xl:text-left">
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-slate-900/5 backdrop-blur-sm rounded-full border border-primary/20 text-xs sm:text-sm md:text-base mx-auto xl:mx-0">
                <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0" />
                <span className="font-medium text-primary">Professional Business Solutions</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-white leading-tight px-4 sm:px-0">
                Your Trusted Partner
              </h1>

              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto xl:mx-0 px-4 sm:px-0">
                Comprehensive HR consulting, expert PRO services, and seamless business setup solutions across Dubai and UAE.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center xl:justify-start px-4 sm:px-0">
                <button
                  onClick={() => handleNavigation('/services')}
                  className="group bg-primary text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-primary-dark active:bg-primary-dark transition-all inline-flex items-center justify-center gap-2 shadow-lg shadow-primary/20 text-sm sm:text-base"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => handleNavigation('/contact')}
                  className="border-2 border-white/20 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-white/10 active:bg-white/20 transition-all backdrop-blur-sm text-sm sm:text-base"
                >
                  Get Started Today
                </button>
              </div>
            </div>

            {/* CardSwap Section - Desktop Only (XL and up) */}
            <div className="relative h-[400px] sm:h-[450px] lg:h-[480px] hidden xl:block">
              <CardSwap
                width={500}
                height={400}
                cardDistance={50}
                verticalDistance={55}
                delay={4000}
                pauseOnHover={true}
                skewAmount={2}
                easing="linear"
              >
                <Card customClass="backdrop-blur-3xl bg-primary/10 border border-primary/20 shadow-2xl overflow-hidden group">
                  <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-white/5 to-transparent border-b border-primary/10 backdrop-blur-sm">
                    <div className="flex items-center justify-between px-6 h-full">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400/80"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400/80"></div>
                      </div>
                      <span className="text-xs font-medium text-white/60 uppercase tracking-wider">Why Choose Us</span>
                    </div>
                  </div>

                  <div className="absolute inset-0 opacity-50">
                    <div className="absolute top-0 -right-20 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
                    <div className="absolute -bottom-20 left-0 w-72 h-72 bg-primary-light rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
                  </div>

                  <div className="relative z-10 p-8 pt-24 h-full flex flex-col">
                    <div className="flex-1 space-y-6">
                      <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/10 to-primary-light/10 backdrop-blur-xl border border-primary/20 shadow-xl">
                        <span className="text-4xl">⚡</span>
                      </div>
                      <div>
                        <h3 className="text-4xl font-bold text-white mb-3 tracking-tight">Reliable</h3>
                        <p className="text-gray-400 text-lg leading-relaxed">Deep knowledge of UAE regulations and compliance requirements with proven track record</p>
                      </div>
                    </div>
                    <div className="mt-auto pt-6 border-t border-primary/10">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary-light animate-pulse"></div>
                        <span className="text-sm text-primary-light/80 font-medium">Verified Excellence</span>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card customClass="backdrop-blur-3xl bg-accent/5 border border-accent/20 shadow-2xl overflow-hidden group">
                  <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-white/5 to-transparent border-b border-primary/10 backdrop-blur-sm">
                    <div className="flex items-center justify-between px-6 h-full">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400/80"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400/80"></div>
                      </div>
                      <span className="text-xs font-medium text-white/60 uppercase tracking-wider">Why Choose Us</span>
                    </div>
                  </div>

                  <div className="absolute inset-0 opacity-50">
                    <div className="absolute top-0 -right-20 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
                    <div className="absolute -bottom-20 left-0 w-72 h-72 bg-accent-light rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
                  </div>

                  <div className="relative z-10 p-8 pt-24 h-full flex flex-col">
                    <div className="flex-1 space-y-6">
                      <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-accent/20 to-accent-light/20 backdrop-blur-xl border border-accent/20 shadow-xl">
                        <span className="text-4xl">🎯</span>
                      </div>
                      <div>
                        <h3 className="text-4xl font-bold text-white mb-3 tracking-tight">Smooth</h3>
                        <p className="text-gray-400 text-lg leading-relaxed">Quick processing with end-to-end support ensuring seamless experience at every step</p>
                      </div>
                    </div>
                    <div className="mt-auto pt-6 border-t border-primary/10">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
                        <span className="text-sm text-accent font-medium">Fast Delivery</span>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card customClass="backdrop-blur-3xl bg-primary-dark/20 border border-primary/20 shadow-2xl overflow-hidden group">
                  <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-white/5 to-transparent border-b border-primary/10 backdrop-blur-sm">
                    <div className="flex items-center justify-between px-6 h-full">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400/80"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400/80"></div>
                      </div>
                      <span className="text-xs font-medium text-white/60 uppercase tracking-wider">Why Choose Us</span>
                    </div>
                  </div>

                  <div className="absolute inset-0 opacity-50">
                    <div className="absolute top-0 -right-20 w-72 h-72 bg-primary-dark rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
                    <div className="absolute -bottom-20 left-0 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
                  </div>

                  <div className="relative z-10 p-8 pt-24 h-full flex flex-col">
                    <div className="flex-1 space-y-6">
                      <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-dark/20 to-primary/20 backdrop-blur-xl border border-primary/20 shadow-xl">
                        <span className="text-4xl">🎨</span>
                      </div>
                      <div>
                        <h3 className="text-4xl font-bold text-white mb-3 tracking-tight">Customizable</h3>
                        <p className="text-gray-400 text-lg leading-relaxed">Flexible packages tailored specifically for businesses of all sizes and industries</p>
                      </div>
                    </div>
                    <div className="mt-auto pt-6 border-t border-primary/10">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary-dark animate-pulse"></div>
                        <span className="text-sm text-primary-dark font-medium">Tailored Solutions</span>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card customClass="backdrop-blur-3xl bg-primary-light/10 border border-primary/20 shadow-2xl overflow-hidden group">
                  <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-white/10 to-transparent border-b border-white/10 backdrop-blur-sm">
                    <div className="flex items-center justify-between px-6 h-full">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400/80"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400/80"></div>
                      </div>
                      <span className="text-xs font-medium text-white/60 uppercase tracking-wider">Why Choose Us</span>
                    </div>
                  </div>

                  <div className="absolute inset-0 opacity-50">
                    <div className="absolute top-0 -right-20 w-72 h-72 bg-primary-light rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
                    <div className="absolute -bottom-20 left-0 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
                  </div>

                  <div className="relative z-10 p-8 pt-24 h-full flex flex-col">
                    <div className="flex-1 space-y-6">
                      <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-light/20 to-primary/20 backdrop-blur-xl border border-primary/20 shadow-xl">
                        <span className="text-4xl">💼</span>
                      </div>
                      <div>
                        <h3 className="text-4xl font-bold text-white mb-3 tracking-tight">Dedicated</h3>
                        <p className="text-slate-200/90 text-lg leading-relaxed">Personal relationship managers ensuring seamless communication and support</p>
                      </div>
                    </div>
                    <div className="mt-auto pt-6 border-t border-white/10">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary-light animate-pulse"></div>
                        <span className="text-sm text-primary-light font-medium">24/7 Support</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </CardSwap>
            </div>
          </div>
        </div>
      </section>

      <AboutPage />
      <HomeService />

      {/* CTA Section - Fully Responsive */}
      <section className="py-16 sm:py-20 md:py-24 lg:py-32 relative">
        <div className="absolute inset-0 bg-primary-dark border-t border-primary/20"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="bg-[#cab291] rounded-2xl p-8 sm:p-12 shadow-2xl border border-white/10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary-dark mb-4 sm:mb-6 px-4 sm:px-0">
              Ready to streamline your operations?
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-primary-dark/80 mb-8 sm:mb-10 md:mb-12 max-w-2xl mx-auto px-4 sm:px-0">
              Get in touch with our expert team and discover how we can help your business thrive.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
              <button
                onClick={() => handleNavigation('/contact')}
                className="group bg-primary text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-primary-dark active:bg-primary-dark transition-all inline-flex items-center justify-center gap-2 shadow-lg shadow-primary/20 text-sm sm:text-base border border-transparent hover:border-primary-dark/20"
              >
                <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                Contact Us Now
              </button>
              {/* <button
                onClick={() => handleNavigation('/packages')}
                className="border-2 border-primary/20 text-primary-dark px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-primary/5 hover:border-primary/40 active:bg-primary/10 transition-all backdrop-blur-sm text-sm sm:text-base"
              >
                View Packages
              </button> */}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
