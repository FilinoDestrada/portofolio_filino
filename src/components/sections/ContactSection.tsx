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
        <div className="bg-[#0b0b0e]/90 border border-zinc-700 p-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-2 w-2 bg-red-600" />
            <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-200 uppercase">
              TERMINAL {"//"} READY
            </p>
          </div>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            {CONTACT_CONTENT.description}
          </p>
        </div>

        <div className="divide-y divide-zinc-800 border border-zinc-700 bg-[#0b0b0e]/90">
          {CONTACT_CONTENT.channels.map((channel) => {
            const Icon = CHANNEL_ICONS[channel.iconKey];
            const content = (
              <div className="group flex items-center justify-between gap-4 p-4 hover:bg-zinc-100 transition-colors">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-zinc-700 bg-zinc-950 text-red-500 group-hover:border-zinc-950">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-[0.18em] text-zinc-500 group-hover:text-zinc-600 uppercase">
                      {channel.label}
                    </p>
                    <p className="text-sm text-zinc-100 group-hover:text-zinc-950 truncate font-medium">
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
      <div className="lg:col-span-7 bg-[#0b0b0e]/90 border border-zinc-700">
        <div className="flex items-center justify-between bg-zinc-900 border-b border-zinc-700 px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 bg-red-600" />
            <h2 className="font-mono text-xs tracking-[0.2em] text-zinc-100 uppercase">
              DIRECT TRANSMISSION
            </h2>
          </div>
          <span className="font-mono text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
            CHANNEL OPEN
          </span>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-10 text-center space-y-3">
              <div className="mx-auto flex h-10 w-10 items-center justify-center border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                <Check className="w-5 h-5" />
              </div>
              <p className="font-mono text-xs tracking-[0.18em] text-emerald-400 uppercase">
                TRANSMISSION LOGGED
              </p>
              <p className="text-sm text-zinc-400 max-w-md mx-auto">
                Your message has been prepared in this demo terminal. Connect
                your preferred email service or update the contact links in{" "}
                <code className="text-zinc-200">src/data/portfolio.ts</code>.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 px-4 py-2 border border-zinc-600 text-xs font-mono tracking-[0.16em] text-zinc-100 hover:bg-zinc-100 hover:text-zinc-950 uppercase cursor-pointer transition-colors"
              >
                NEW TRANSMISSION
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-zinc-400 uppercase">
                    NAME
                  </span>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-700 focus:border-red-600 focus:outline-none text-sm text-zinc-100 placeholder:text-zinc-600"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-zinc-400 uppercase">
                    EMAIL
                  </span>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-700 focus:border-red-600 focus:outline-none text-sm text-zinc-100 placeholder:text-zinc-600"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="font-mono text-[10px] tracking-[0.18em] text-zinc-400 uppercase">
                  MESSAGE
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a message regarding collaboration or opportunities..."
                  className="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-700 focus:border-red-600 focus:outline-none text-sm text-zinc-100 placeholder:text-zinc-600 resize-none"
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-zinc-100 hover:bg-red-600 text-xs font-mono font-semibold tracking-[0.18em] text-zinc-950 hover:text-white uppercase transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>SEND TRANSMISSION</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
