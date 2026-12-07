"use client";

import { FormEvent, useState } from "react";
import { Check, FolderGit2, Globe, Mail, Send } from "lucide-react";
import { CONTACT_CONTENT } from "@/data/portfolio";

const CHANNEL_ICONS = {
  mail: Mail,
  github: FolderGit2,
  linkedin: Globe,
};

export function ContactSection() {
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;
    setSubmitted(true);
    setSenderName("");
    setSenderEmail("");
    setMessage("");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Communication Terminal Channels */}
      <div className="lg:col-span-5 space-y-5">
        <div className="bg-[#09111e]/75 backdrop-blur-md border border-slate-400/15 p-6">
          <p className="font-mono text-[11px] tracking-[0.2em] text-blue-300 uppercase mb-2">
            TERMINAL // READY
          </p>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            {CONTACT_CONTENT.description}
          </p>
        </div>

        <div className="space-y-3">
          {CONTACT_CONTENT.channels.map((channel) => {
            const Icon = CHANNEL_ICONS[channel.iconKey];
            const content = (
              <div className="flex items-center justify-between gap-4 p-4 bg-[#09111e]/75 backdrop-blur-md border border-slate-400/15 hover:border-blue-400/35 transition-colors">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-slate-400/20 bg-slate-900/80 text-blue-300">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-[0.18em] text-slate-500 uppercase">
                      {channel.label}
                    </p>
                    <p className="text-sm text-slate-200 truncate">
                      {channel.value}
                    </p>
                  </div>
                </div>
              </div>
            );

            if (channel.href) {
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {content}
                </a>
              );
            }

            return <div key={channel.label}>{content}</div>;
          })}
        </div>
      </div>

      {/* Right: Direct Transmission Form */}
      <div className="lg:col-span-7 bg-[#09111e]/75 backdrop-blur-md border border-slate-400/15 p-6">
        <div className="flex items-center justify-between border-b border-slate-400/15 pb-3 mb-5">
          <h2 className="font-mono text-xs tracking-[0.2em] text-blue-300 uppercase">
            DIRECT TRANSMISSION
          </h2>
          <span className="font-mono text-[10px] tracking-[0.16em] text-slate-500 uppercase">
            CHANNEL OPEN
          </span>
        </div>

        {submitted ? (
          <div className="py-10 text-center space-y-3">
            <div className="mx-auto flex h-10 w-10 items-center justify-center border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
              <Check className="w-5 h-5" />
            </div>
            <p className="font-mono text-xs tracking-[0.18em] text-emerald-300 uppercase">
              TRANSMISSION LOGGED
            </p>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Your message has been prepared in this demo terminal. Connect your
              preferred email service or update the contact links in{" "}
              <code className="text-slate-300">src/data/portfolio.ts</code>.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-2 px-4 py-2 border border-slate-400/20 text-xs font-mono tracking-[0.16em] text-slate-200 hover:border-blue-400/40 uppercase cursor-pointer"
            >
              NEW TRANSMISSION
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                  NAME
                </span>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 bg-slate-950/70 border border-slate-400/20 focus:border-blue-400/60 focus:outline-none text-sm text-slate-100 placeholder:text-slate-600"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                  EMAIL
                </span>
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 bg-slate-950/70 border border-slate-400/20 focus:border-blue-400/60 focus:outline-none text-sm text-slate-100 placeholder:text-slate-600"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                MESSAGE
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a message regarding collaboration or opportunities..."
                className="w-full px-3.5 py-2.5 bg-slate-950/70 border border-slate-400/20 focus:border-blue-400/60 focus:outline-none text-sm text-slate-100 placeholder:text-slate-600 resize-none"
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-blue-500/15 hover:bg-blue-500/25 border border-blue-400/40 text-xs font-mono tracking-[0.18em] text-blue-200 hover:text-white uppercase transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>SEND TRANSMISSION</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
