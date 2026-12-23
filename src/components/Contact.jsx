import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaGithub, FaInstagram, FaTiktok } from "react-icons/fa";
import { CONTACT_DETAILS } from "../data/portfolio";

const SOCIALS = [
  {
    label: "Facebook",
    link: "https://www.facebook.com/share/1AgowuTEAL/",
    icon: <FaFacebookF aria-hidden="true" />,
  },
  {
    label: "Instagram",
    link: "https://www.instagram.com/stoiceth",
    icon: <FaInstagram aria-hidden="true" />,
  },
  {
    label: "TikTok",
    link: "https://www.tiktok.com/@stoiceth",
    icon: <FaTiktok aria-hidden="true" />,
  },
];

export const SOFTWARE_SOCIALS = [
  {
    label: "GitHub",
    link: "https://github.com/Stoiceth",
    icon: <FaGithub aria-hidden="true" />,
  },
  ...SOCIALS,
];

const INPUT_CLASS =
  "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-white outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-accent focus:shadow-[0_0_25px] focus:shadow-accent/15";

export default function Contact({
  heading = (
    <>
      Let's Tell <br />
      Your Story.
    </>
  ),
  description = "Whether it's a commercial, documentary, social media campaign, event pubmat, or personal project, I'm here to help bring your vision to life.",
  accentLine = "Let's build something memorable.",
  note = "Open for freelance projects, collaborations, and creative partnerships.",
  tagline = "Video Editing • Motion Graphics • Pubmats",
  details = CONTACT_DETAILS,
  socials = SOCIALS,
  subjectPrefix = "Project Inquiry",
  pathLabel = "creative",
  messagePlaceholder = "Tell me about your project...",
}) {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [messageStatus, setMessageStatus] = useState("");
  const [isSending, setIsSending] = useState(false);
  const statusTimerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(statusTimerRef.current);
  }, []);

  const showStatus = (status) => {
    setMessageStatus(status);
    clearTimeout(statusTimerRef.current);
    statusTimerRef.current = setTimeout(() => setMessageStatus(""), 4000);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Honeypot field: humans never see or check it, bots usually do.
    if (event.currentTarget.botcheck?.checked) {
      showStatus("success");
      return;
    }

    setIsSending(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "65c3b4fb-9efd-4c6b-b23e-3306c8aea98b",
          subject: `${subjectPrefix} from ${contactForm.name}`,
          path: pathLabel,
          from_name: contactForm.name,
          email: contactForm.email,
          replyto: contactForm.email,
          message: contactForm.message,
          botcheck: false,
        }),
      });

      const result = await response.json();

      if (result.success) {
        showStatus("success");
        setContactForm({ name: "", email: "", message: "" });
      } else {
        showStatus("error");
      }
    } catch {
      showStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen overflow-hidden bg-transparent px-6 pb-28 pt-36 md:px-12"
    >
      <div className="relative z-10 mx-auto max-w-screen-2xl">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div
              data-morph-item
              data-morph-kind="text"
              className="mb-8 flex items-center gap-4"
            >
              <div className="h-px w-16 bg-white/10"></div>
              <span className="text-sm font-bold uppercase tracking-[6px] text-accent">
                Contact
              </span>
            </div>

            <h2
              data-morph-item
              className="mb-8 text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] text-white md:text-7xl"
            >
              {heading}
            </h2>

            <p
              data-morph-item
              className="mb-5 max-w-xl text-base leading-relaxed text-gray-400 md:text-xl"
            >
              {description}
            </p>

            <p
              data-morph-item
              className="mb-10 text-xs font-bold uppercase tracking-[4px] text-accent"
            >
              {accentLine}
            </p>

            <div data-morph-item className="max-w-xl space-y-4">
              {details.map((item) => (
                <div
                  key={item[0]}
                  className="cursor-default rounded-2xl border border-white/[0.06] bg-white/[0.025] px-5 py-4 transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.06]"
                >
                  <p className="mb-2 text-xs font-bold uppercase tracking-[4px] text-accent">
                    {item[0]}
                  </p>
                  <p className="font-bold text-white">{item[1]}</p>
                </div>
              ))}
            </div>

            <p
              data-morph-item
              className="mt-6 text-center text-sm tracking-wide text-gray-400"
            >
              {note}
            </p>
          </motion.div>

          {/* RIGHT COLUMN: contact form */}
          <motion.div
            data-morph-item
            data-morph-kind="surface"
            initial={{ opacity: 0, x: 50, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative rounded-[2.5rem] border border-white/[0.06] bg-white/[0.025] p-6 shadow-[0_20px_90px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-all duration-700 hover:-translate-y-2 hover:border-accent/20 hover:shadow-[0_25px_100px_-20px] hover:shadow-accent/20 md:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-bold text-gray-400"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={contactForm.name}
                  onChange={(event) =>
                    setContactForm({ ...contactForm, name: event.target.value })
                  }
                  placeholder="Your name"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-bold text-gray-400"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={contactForm.email}
                  onChange={(event) =>
                    setContactForm({ ...contactForm, email: event.target.value })
                  }
                  placeholder="yourname@gmail.com"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-bold text-gray-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows="6"
                  value={contactForm.message}
                  onChange={(event) =>
                    setContactForm({ ...contactForm, message: event.target.value })
                  }
                  placeholder={messagePlaceholder}
                  className={`${INPUT_CLASS} resize-none`}
                ></textarea>
              </div>

              {/* Honeypot field for spam bots */}
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              {messageStatus && (
                <motion.div
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-2xl px-5 py-4 font-bold ${
                    messageStatus === "success"
                      ? "border border-green-500/20 bg-green-500/15 text-green-400"
                      : "border border-red-500/20 bg-red-500/15 text-red-400"
                  }`}
                >
                  {messageStatus === "success"
                    ? "✓ Message sent successfully!"
                    : "✕ Failed to send message."}
                </motion.div>
              )}

              <button
                type="submit"
                disabled={isSending}
                className={`group relative w-full overflow-hidden rounded-2xl bg-accent-strong px-8 py-4 font-bold text-white shadow-[0_0_25px] shadow-accent/45 transition-all duration-300 hover:brightness-90 ${
                  isSending ? "cursor-not-allowed opacity-70" : "hover:scale-[1.02]"
                }`}
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {isSending ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"></span>
                      Sending...
                    </>
                  ) : (
                    <>
                      Start a Conversation
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </>
                  )}
                </span>
              </button>

              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10"></div>
                </div>

                <div className="relative flex justify-center">
                  <span className="bg-neutral-950 px-4 text-[11px] uppercase tracking-[4px] text-gray-400">
                    Or Connect With Me
                  </span>
                </div>
              </div>

              <div className="flex justify-center gap-4">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-white backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:scale-105 hover:border-accent hover:text-accent hover:shadow-[0_0_30px] hover:shadow-accent/25"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="mt-24 border-t border-white/[0.06] pt-8">
          <motion.footer
            data-morph-item
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center justify-between gap-4 text-sm text-gray-400 md:flex-row"
          >
            <p className="font-bold tracking-[4px] text-white">
              STOI<span className="text-accent">C</span>ETH
            </p>

            <p>© 2026 Stoiceth. All rights reserved.</p>

            <p>{tagline}</p>
          </motion.footer>
        </div>
      </div>
    </section>
  );
}
