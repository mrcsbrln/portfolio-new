"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { validateContact } from "@/lib/contact";

type FormState = "idle" | "loading" | "success" | "error";

// Server route that sends the form as an email (app/api/contact)
const CONTACT_ENDPOINT = "/api/contact";

const sectionVariants = {
  hidden: { opacity: 0, x: 16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [privacy, setPrivacy] = useState(false);
  // Honeypot: hidden from people, bots tend to fill it; the API route drops those
  const [website, setWebsite] = useState("");
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    message: false,
  });
  const [emailFocused, setEmailFocused] = useState(false);
  const [messageFocused, setMessageFocused] = useState(false);
  const [status, setStatus] = useState<FormState>("idle");

  const errors = validateContact({ name, email, message });
  const isValid = !errors.name && !errors.email && !errors.message && privacy;

  function touch(field: keyof typeof touched) {
    setTouched((t) => ({ ...t, [field]: true }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (!isValid) return;
    setStatus("loading");

    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });

      if (res.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
        setPrivacy(false);
        setTouched({ name: false, email: false, message: false });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="w-full bg-neutral-950 py-28 md:py-36">
      <div className="w-full max-w-360 mx-auto px-6">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="font-mono text-xs tracking-[0.2em] uppercase text-neutral-400 mb-10"
        >
          05 / Contact
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col"
          >
            <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-white mb-6 leading-tight">
              Let’s<br></br> connect
            </h2>
            <p className="text-4xl font-medium text-neutral-400 mb-4">
              Got a problem to solve?
            </p>
            <p className="text-md text-neutral-400 leading-relaxed mb-6">
              Contact me through this form. I am interested in hearing from you,
              knowing your ideas and contributing to your projects with my work.
            </p>
            <p className="text-md text-neutral-400">
              Questions about my work or just want to say hi?{" "}
              <a
                href="mailto:info@marcus-hartmann.net"
                className="text-white underline underline-offset-4 hover:text-neutral-300 transition-colors duration-200"
              >
                Let’s talk!
              </a>
            </p>
          </motion.div>

          {/* Right: form */}
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="flex flex-col">
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
              />
              {/* Name */}
              <div className="border-b border-neutral-700 pb-6 pt-0 transition-[border-color,box-shadow] duration-200 focus-within:border-white focus-within:shadow-[0_1px_0_0_white]">
                <label
                  htmlFor="contact-name"
                  className="block text-base font-bold tracking-tight text-white mb-3"
                >
                  What’s your name?
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => touch("name")}
                  placeholder={
                    touched.name && errors.name
                      ? errors.name
                      : "Your name goes here"
                  }
                  className={`w-full bg-transparent outline-none text-sm text-white font-mono
                    ${touched.name && errors.name ? "placeholder:text-red-400" : "placeholder:text-neutral-400"}`}
                />
              </div>

              {/* Email */}
              <div className="border-b border-neutral-700 py-6 transition-[border-color,box-shadow] duration-200 focus-within:border-white focus-within:shadow-[0_1px_0_0_white]">
                <label
                  htmlFor="contact-email"
                  className="block text-base font-bold tracking-tight text-white mb-3"
                >
                  What’s your email?
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => {
                    setEmailFocused(false);
                    touch("email");
                  }}
                  placeholder={
                    touched.email && errors.email && !email
                      ? errors.email
                      : "your@email.com"
                  }
                  className={`w-full bg-transparent outline-none text-sm text-white font-mono
                    ${touched.email && errors.email && !email ? "placeholder:text-red-400" : "placeholder:text-neutral-400"}`}
                />
              </div>
              <p className="font-mono text-[0.625rem] tracking-widest uppercase text-red-400 h-6 flex items-center">
                {touched.email && errors.email && email && !emailFocused
                  ? errors.email
                  : ""}
              </p>

              {/* Message */}
              <div className="border-b border-neutral-700 py-6 transition-[border-color,box-shadow] duration-200 focus-within:border-white focus-within:shadow-[0_1px_0_0_white]">
                <label
                  htmlFor="contact-message"
                  className="block text-base font-bold tracking-tight text-white mb-3"
                >
                  How can I help you?
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onFocus={() => setMessageFocused(true)}
                  onBlur={() => {
                    setMessageFocused(false);
                    touch("message");
                  }}
                  placeholder={
                    touched.message && errors.message && !message
                      ? errors.message
                      : "What do you need to develop?"
                  }
                  className={`w-full bg-transparent outline-none text-sm text-white font-mono resize-none
                    ${touched.message && errors.message && !message ? "placeholder:text-red-400" : "placeholder:text-neutral-400"}`}
                />
              </div>
              <p className="font-mono text-[0.625rem] tracking-widest uppercase text-red-400 h-6 flex items-center">
                {touched.message && errors.message && message && !messageFocused
                  ? errors.message
                  : ""}
              </p>

              {/* Privacy + Submit */}
              <div className="pt-6 flex flex-col gap-6">
                {/* Privacy checkbox */}
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative mt-0.5 shrink-0">
                    <input
                      name="privacy"
                      type="checkbox"
                      required
                      checked={privacy}
                      onChange={(e) => setPrivacy(e.target.checked)}
                      className="peer sr-only"
                    />
                    <div
                      className={`w-4 h-4 border transition-colors duration-200
                        peer-focus-visible:ring-2 peer-focus-visible:ring-white
                        peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-neutral-950
                        ${
                          privacy
                            ? "bg-white border-white"
                            : "bg-transparent border-neutral-500 group-hover:border-neutral-300"
                        }`}
                    />
                    {privacy && (
                      <svg
                        className="absolute inset-0 w-4 h-4 text-neutral-900"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M3 8l3.5 3.5L13 5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>
                  <span className="text-xs text-neutral-400 leading-relaxed">
                    I’ve read the{" "}
                    <a
                      href="/privacy"
                      className="text-white underline underline-offset-2 hover:text-neutral-300 transition-colors duration-200"
                    >
                      privacy policy
                    </a>{" "}
                    and agree to the processing of my data as outlined.
                  </span>
                </label>

                {/* Submit */}
                <div className="flex flex-col items-end gap-3">
                  <button
                    type="submit"
                    disabled={status === "loading" || !isValid}
                    className="shrink-0 inline-flex items-center gap-3 font-mono text-xs tracking-widest uppercase
                               border border-white/40 px-8 py-4 text-white
                               hover:bg-white hover:text-neutral-900 hover:border-white
                               transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {status === "loading" ? "Sending..." : "Say hello :)"}
                  </button>
                  <p className="font-mono text-[0.625rem] tracking-widest uppercase h-4 flex items-center">
                    {status === "success" && (
                      <span className="text-green-400">
                        Message sent successfully.
                      </span>
                    )}
                    {status === "error" && (
                      <span className="text-red-400">
                        Something went wrong. Please try again.
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
