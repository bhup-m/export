
import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import useNotFoundMetadata from "../hooks/useNotFoundMetadata";

import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Globe2,
  Home,
  Mail,
  ShieldCheck,
  Sprout,
} from "lucide-react";

import { ROUTES } from "../data/navigation";

import "./NotFoundPage.css";


/* Recovery Navigation Links */

const recoveryLinks = [
  {
    title: "Our Farmers",
    description:
      "Discover our agricultural sourcing network.",
    href: ROUTES.FARMERS,
    icon: Sprout,
  },
  {
    title: "Quality & Standards",
    description:
      "Understand our approach to product quality.",
    href: ROUTES.QUALITY,
    icon: ShieldCheck,
  },
  {
    title: "Global Markets",
    description:
      "Explore international business opportunities.",
    href: ROUTES.MARKETS,
    icon: Globe2,
  },
  {
    title: "Contact Us",
    description:
      "Connect with our team for business enquiries.",
    href: ROUTES.CONTACT,
    icon: Mail,
  },
];


/* Main 404 Page Component */

function NotFoundPage() {
  useNotFoundMetadata();
  const shouldReduceMotion = useReducedMotion();

  const headingRef = useRef(null);

  const { pathname } = useLocation();


  /* Route Change Focus Management */

  useEffect(() => {
    headingRef.current?.focus({
      preventScroll: true,
    });
  }, [pathname]);


  /* Reusable Entrance Animation */

  const fadeUp = (delay = 0) => ({
    initial: shouldReduceMotion
      ? false
      : {
          opacity: 0,
          y: 18,
        },

    animate: {
      opacity: 1,
      y: 0,
    },

    transition: {
      duration: shouldReduceMotion ? 0 : 0.5,
      delay: shouldReduceMotion ? 0 : delay,
      ease: "easeOut",
    },
  });


  /* Error Code Animation */

  const errorCodeAnimation = {
    initial: shouldReduceMotion
      ? false
      : {
          opacity: 0,
          scale: 0.92,
        },

    animate: {
      opacity: 1,
      scale: 1,
    },

    transition: {
      duration: shouldReduceMotion ? 0 : 0.7,
      ease: "easeOut",
    },
  };


  return (
    <div className="nfp-page">

      {/* 404 Hero Section */}

      <section
        className="nfp-hero"
        aria-labelledby="nfp-heading"
      >
        <div
          className="nfp-hero-background"
          aria-hidden="true"
        />

        <div className="container nfp-hero-container">

          {/* Eyebrow */}

          <motion.div
            className="nfp-eyebrow"
            {...fadeUp()}
          >
            <Compass
              size={17}
              aria-hidden="true"
            />

            <span>LET'S FIND YOUR WAY</span>
          </motion.div>


          {/* Decorative Globe and Error Code */}

          <div
            className="nfp-error-visual"
            aria-hidden="true"
          >
            <div className="nfp-orbit nfp-orbit-outer" />

            <div className="nfp-orbit nfp-orbit-inner" />

            <Globe2
              className="nfp-globe"
              strokeWidth={0.5}
            />

            <span className="nfp-orbit-dot nfp-dot-one" />

            <span className="nfp-orbit-dot nfp-dot-two" />

            <motion.span
              className="nfp-error-code"
              {...errorCodeAnimation}
            >
              404
            </motion.span>
          </div>


          {/* Error Label */}

          <motion.span
            className="nfp-error-label"
            {...fadeUp(0.1)}
          >
            PAGE NOT FOUND
          </motion.span>

          <motion.div
            className="nfp-heading-accent"
            aria-hidden="true"
            {...fadeUp(0.15)}
          />


          {/* Accessible Main Heading */}

          <motion.h1
            id="nfp-heading"
            ref={headingRef}
            tabIndex={-1}
            className="nfp-heading"
            {...fadeUp(0.2)}
          >
            <span className="nfp-sr-only">
              Error 404. Page not found.
            </span>

            Looks Like You've Lost Your Way.

            <span className="nfp-heading-highlight">
              Let's Get You Back on Track.
            </span>
          </motion.h1>


          {/* Description */}

          <motion.p
            className="nfp-description"
            {...fadeUp(0.3)}
          >
            The page you are looking for may have been
            moved, renamed or is no longer available.
            Discover fresh opportunities with Sharanga
            Global Exports.
          </motion.p>


          {/* Primary Navigation */}

          <motion.div
            className="nfp-actions"
            {...fadeUp(0.4)}
          >
            <Link
              to={ROUTES.HOME}
              className="nfp-button nfp-button-primary"
            >
              <Home
                size={19}
                aria-hidden="true"
              />

              <span>Return to Homepage</span>

              <ArrowRight
                size={18}
                aria-hidden="true"
              />
            </Link>

            <Link
              to={ROUTES.PRODUCTS}
              className="nfp-button nfp-button-secondary"
            >
              <span>Explore Products</span>

              <ArrowUpRight
                size={19}
                aria-hidden="true"
              />
            </Link>
          </motion.div>


          {/* Brand Tagline */}

          <motion.p
            className="nfp-brand-message"
            {...fadeUp(0.45)}
          >
            From Indian Farms. To Global Opportunities.
          </motion.p>

        </div>
      </section>


      {/* Recovery Navigation Section */}

      <section
        className="nfp-recovery section"
        aria-labelledby="nfp-recovery-heading"
      >
        <div className="container">

          <motion.div
            className="nfp-recovery-header"
            {...fadeUp(0.1)}
          >
            <span className="nfp-section-eyebrow">
              DISCOVER MORE
            </span>

            <h2 id="nfp-recovery-heading">
              Explore Sharanga Global Exports
            </h2>

            <p>
              Find the information you need and continue
              exploring our agricultural sourcing and
              international business opportunities.
            </p>
          </motion.div>


          {/* Recovery Navigation Cards */}

          <nav
            className="nfp-recovery-grid"
            aria-label="Helpful website navigation"
          >
            {recoveryLinks.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  className="nfp-recovery-item"
                  initial={
                    shouldReduceMotion
                      ? false
                      : {
                          opacity: 0,
                          y: 20,
                        }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: shouldReduceMotion
                      ? 0
                      : 0.45,

                    delay: shouldReduceMotion
                      ? 0
                      : index * 0.08,

                    ease: "easeOut",
                  }}
                >
                  <Link
                    to={item.href}
                    className="nfp-recovery-card"
                  >
                    <div className="nfp-card-icon">
                      <Icon
                        size={27}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="nfp-card-content">
                      <h3>{item.title}</h3>

                      <p>{item.description}</p>
                    </div>

                    <ArrowUpRight
                      className="nfp-card-arrow"
                      size={20}
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>
              );
            })}
          </nav>

        </div>
      </section>

    </div>
  );
}

export default NotFoundPage;
