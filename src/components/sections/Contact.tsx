"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    sender: "",
    department: "",
    subject: "",
    message: "",
    priority: "STANDARD",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to an API
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-lumon-white py-20 md:py-32 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-[10px] tracking-[6px] text-lumon-gray/60 uppercase mb-3">
            Inter-Departmental Messaging System
          </p>
          <h2 className="text-3xl md:text-4xl font-light text-lumon-dark tracking-wide">
            Contact
          </h2>
          <div className="w-16 h-[1px] bg-lumon-green mx-auto mt-6" />
        </motion.div>

        {!submitted ? (
          <motion.form
            onSubmit={handleSubmit}
            className="bg-white border border-lumon-panel/60 shadow-[0_1px_3px_rgba(0,0,0,0.06),0_8px_24px_rgba(0,0,0,0.04)] p-8 md:p-12 space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Form header */}
            <div className="border border-lumon-panel p-4 bg-lumon-panel/20">
              <p className="font-mono text-[10px] tracking-[4px] text-lumon-gray uppercase">
                Lumon Industries — Internal Communication Form
              </p>
              <p className="font-mono text-[9px] text-lumon-gray/50 mt-1">
                Form IC-7734 Rev. 3 — All fields are mandatory
              </p>
            </div>

            {/* Two-column row for name & email on larger screens */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Sender name */}
              <div>
                <label className="block font-mono text-[10px] tracking-[3px] text-lumon-gray uppercase mb-2">
                  Sender Identification
                </label>
                <input
                  type="text"
                  required
                  value={formData.sender}
                  onChange={(e) =>
                    setFormData({ ...formData, sender: e.target.value })
                  }
                  className="w-full bg-transparent border border-lumon-panel px-4 py-3 font-mono text-sm text-lumon-dark placeholder:text-lumon-gray/40 focus:outline-none focus:border-lumon-green transition-colors"
                  placeholder="Your name"
                />
              </div>

              {/* Department / Email */}
              <div>
                <label className="block font-mono text-[10px] tracking-[3px] text-lumon-gray uppercase mb-2">
                  Department / Return Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.department}
                  onChange={(e) =>
                    setFormData({ ...formData, department: e.target.value })
                  }
                  className="w-full bg-transparent border border-lumon-panel px-4 py-3 font-mono text-sm text-lumon-dark placeholder:text-lumon-gray/40 focus:outline-none focus:border-lumon-green transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label className="block font-mono text-[10px] tracking-[3px] text-lumon-gray uppercase mb-2">
                Communication Subject
              </label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                className="w-full bg-transparent border border-lumon-panel px-4 py-3 font-mono text-sm text-lumon-dark placeholder:text-lumon-gray/40 focus:outline-none focus:border-lumon-green transition-colors"
                placeholder="Subject of inter-departmental communication"
              />
            </div>

            {/* Priority */}
            <div>
              <label className="block font-mono text-[10px] tracking-[3px] text-lumon-gray uppercase mb-2">
                Priority Level
              </label>
              <div className="flex gap-6">
                {["STANDARD", "ELEVATED", "URGENT"].map((priority) => (
                  <label
                    key={priority}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="priority"
                      value={priority}
                      checked={formData.priority === priority}
                      onChange={(e) =>
                        setFormData({ ...formData, priority: e.target.value })
                      }
                      className="sr-only"
                    />
                    <div
                      className={`w-3.5 h-3.5 border ${
                        formData.priority === priority
                          ? "bg-lumon-green border-lumon-green"
                          : "border-lumon-gray/40"
                      } transition-colors`}
                    />
                    <span className="font-mono text-[10px] tracking-wider text-lumon-gray">
                      {priority}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block font-mono text-[10px] tracking-[3px] text-lumon-gray uppercase mb-2">
                Message Body
              </label>
              <textarea
                required
                rows={6}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full bg-transparent border border-lumon-panel px-4 py-3 font-mono text-sm text-lumon-dark placeholder:text-lumon-gray/40 focus:outline-none focus:border-lumon-green transition-colors resize-none"
                placeholder="Enter your message here..."
              />
            </div>

            {/* Submit */}
            <div className="flex items-center justify-between pt-4 border-t border-lumon-panel/50">
              <p className="font-mono text-[9px] text-lumon-gray/40">
                All communications are monitored per Lumon policy §4.7
              </p>
              <button
                type="submit"
                className="px-8 py-3 bg-lumon-green text-lumon-white font-mono text-xs tracking-[4px] uppercase hover:bg-lumon-green-dim transition-colors"
              >
                Transmit
              </button>
            </div>
          </motion.form>
        ) : (
          <motion.div
            className="text-center py-20 bg-white border border-lumon-panel/60 shadow-[0_1px_3px_rgba(0,0,0,0.06),0_8px_24px_rgba(0,0,0,0.04)] p-8 md:p-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="w-14 h-14 border-2 border-lumon-green mx-auto mb-6 flex items-center justify-center">
              <div className="w-3 h-6 border-r-2 border-b-2 border-lumon-green transform rotate-45 -mt-1" />
            </div>
            <p className="font-mono text-sm tracking-[4px] text-lumon-dark uppercase mb-2">
              Transmission Received
            </p>
            <p className="font-mono text-xs text-lumon-gray">
              Your inter-departmental communication has been logged and will be
              reviewed by the appropriate personnel.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
