import { useState } from "react";
import {
  Mail,
  MessageCircle,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  Clock,
  MapPin,
} from "lucide-react";
import Navbar from "../components/Nav";
import Footer from "../components/Footer";

export default function Contact() {
  const [activeTab, setActiveTab] = useState("email");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const emailAddress = "gyanastack@gmail.com";
  const whatsappNumber = "7846813554";
  const whatsappFormatted = "+91 78468 13554";

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    if (activeTab === "whatsapp") {
      const text = `Hi, I am ${name} (${email}). ${message}`;
      window.open(
        `https://wa.me/91${whatsappNumber}?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener,noreferrer"
      );
    } else {
      const mailtoUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(
        `Inquiry from ${name}`
      )}&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      )}`;
      window.location.href = mailtoUrl;
    }

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 antialiased selection:bg-zinc-800 selection:text-white">
      <Navbar />

      <main className="relative">
        {/* Subtle architectural dot pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage: "radial-gradient(#52525b 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "linear-gradient(to bottom, black 15%, transparent 80%)",
          }}
        />

        <section className="relative mx-auto grid max-w-6xl items-start gap-12 px-6 py-20 lg:grid-cols-12 lg:gap-12 lg:py-28">
          {/* LEFT COLUMN: Contact Info */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1 text-xs font-medium text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Get in touch
              </div>

              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
                Let&apos;s talk about your next role.
              </h1>

              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                Have a question about ResumeAI or want to collaborate? Reach out
                via email or WhatsApp and we&apos;ll typically get back to you
                within a few hours.
              </p>
            </div>

            {/* Direct Channel Cards */}
            <div className="space-y-3">
              {/* Email Card */}
              <div
                className={`rounded-xl border p-4 transition-colors ${
                  activeTab === "email"
                    ? "border-zinc-700 bg-zinc-900/80"
                    : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-700"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-200">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-zinc-500">Email</p>
                      <p className="text-sm font-medium text-zinc-100">
                        {emailAddress}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleCopy(emailAddress)}
                      className="rounded-md p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                      title="Copy email"
                      aria-label="Copy email address"
                    >
                      {copied ? (
                        <Check size={16} className="text-emerald-400" />
                      ) : (
                        <Copy size={16} />
                      )}
                    </button>
                    <a
                      href={`mailto:${emailAddress}`}
                      className="rounded-md p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                      title="Open email app"
                      aria-label="Open email app"
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div
                className={`rounded-xl border p-4 transition-colors ${
                  activeTab === "whatsapp"
                    ? "border-zinc-700 bg-zinc-900/80"
                    : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-700"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-emerald-400">
                      <MessageCircle size={18} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-medium text-zinc-500">
                          WhatsApp
                        </p>
                        <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400">
                          Fastest
                        </span>
                      </div>
                      <p className="text-sm font-medium text-zinc-100">
                        {whatsappFormatted}
                      </p>
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/91${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                    title="Open WhatsApp chat"
                    aria-label="Open WhatsApp chat"
                  >
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-zinc-800/80 pt-5 text-xs text-zinc-500">
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-zinc-400" />
                <span>Typical reply: ~2 hours</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-zinc-400" />
                <span>Remote first</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 shadow-2xl shadow-black/50 sm:p-8">
              {/* Segmented Channel Switcher */}
              <div className="mb-6 grid grid-cols-2 gap-1 rounded-lg border border-zinc-800 bg-zinc-950 p-1">
                <button
                  type="button"
                  onClick={() => setActiveTab("email")}
                  className={`flex items-center justify-center gap-2 rounded-md py-2 text-sm font-medium transition-colors ${
                    activeTab === "email"
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <Mail size={15} />
                  Email
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("whatsapp")}
                  className={`flex items-center justify-center gap-2 rounded-md py-2 text-sm font-medium transition-colors ${
                    activeTab === "whatsapp"
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <MessageCircle size={15} />
                  WhatsApp
                </button>
              </div>

              {submitted && (
                <div className="mb-5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                  {activeTab === "whatsapp"
                    ? "Opening WhatsApp with your message..."
                    : "Opening your email client..."}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-zinc-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      required
                      placeholder="Jane Doe"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-zinc-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-zinc-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@email.com"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-zinc-500"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-zinc-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder={
                      activeTab === "whatsapp"
                        ? "Write your message to start a WhatsApp chat..."
                        : "Tell us how we can help..."
                    }
                    className="w-full resize-none rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-zinc-500"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
                >
                  {activeTab === "whatsapp" ? (
                    <>
                      <MessageCircle size={16} />
                      Open WhatsApp chat
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send email message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}