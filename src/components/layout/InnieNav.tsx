"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  { label: "Active Assignments", href: "#assignments" },
  { label: "Personnel File", href: "#personnel" },
  { label: "Contact", href: "#contact" },
];

export default function InnieNav() {
  const [visible, setVisible] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.3 }
    );

    // Show nav when assignments section is visible
    const assignmentsEl = document.getElementById("assignments");
    const personnelEl = document.getElementById("personnel");
    const contactEl = document.getElementById("contact");

    if (assignmentsEl) observer.observe(assignmentsEl);
    if (personnelEl) observer.observe(personnelEl);
    if (contactEl) observer.observe(contactEl);

    // Show/hide nav based on scroll position
    const handleScroll = () => {
      const assignmentsTop = assignmentsEl?.getBoundingClientRect().top ?? Infinity;
      setVisible(assignmentsTop < 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          className="fixed top-0 left-0 right-0 z-50 bg-lumon-white/95 backdrop-blur-sm border-b border-lumon-panel"
          initial={{ y: -60 }}
          animate={{ y: 0 }}
          exit={{ y: -60 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <div className="max-w-4xl mx-auto px-6 h-12 flex items-center justify-between">
            {/* Lumon logo text */}
            <span className="font-mono text-[10px] tracking-[4px] text-lumon-green uppercase">
              Lumon
            </span>

            {/* Nav links */}
            <div className="flex items-center gap-6">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleClick(e, item.href)}
                  className={`font-mono text-[10px] tracking-[2px] uppercase transition-colors ${
                    activeSection === item.href
                      ? "text-lumon-dark"
                      : "text-lumon-gray/60 hover:text-lumon-dark"
                  }`}
                >
                  {item.label}
                  {activeSection === item.href && (
                    <motion.div
                      className="h-[1px] bg-lumon-green mt-0.5"
                      layoutId="nav-underline"
                    />
                  )}
                </a>
              ))}
            </div>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
