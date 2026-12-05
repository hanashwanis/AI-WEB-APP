"use client";

import { useState } from "react";

const LANGUAGES = ["Python", "Java", "C", "C++", "JavaScript", "TypeScript", "Go", "SQL"];

export default function Home() {
  const [language, setLanguage] = useState("Python");
  const [code, setCode] = useState("");
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function reviewCode() {
    setError("");
    setReview("");
    if (!code.trim()) {
      setError("Paste some code before starting the review.");
      return;
    }
    if (code.length > 20000) {
      setError("Your code is too long. The maximum is 20,000 characters.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, code }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "The review request failed.");
      }
      if (!response.body) throw new Error("Streaming is not supported by this response.");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        setReview((current) => current + decoder.decode(value, { stream: true }));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen px-5 py-10 text-slate-100 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1 text-xs font-medium text-blue-300">AI-POWERED DEVELOPER TOOL</div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">CodeLens <span className="text-blue-400">AI</span></h1>
            <p className="mt-2 text-slate-400">Understand your code. Find issues. Ship with confidence.</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-400">Powered by Gemini</div>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-xl shadow-black/10">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Your source code</h2>
              <span className="text-xs text-slate-500">{code.length.toLocaleString()} / 20,000</span>
            </div>
            <label htmlFor="language" className="mb-2 block text-sm font-medium text-slate-300">Programming language</label>
            <select id="language" value={language} onChange={(e) => setLanguage(e.target.value)} className="mb-5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-sm outline-none focus:border-blue-500">
              {LANGUAGES.map((item) => <option key={item}>{item}</option>)}
            </select>
            <label htmlFor="code" className="mb-2 block text-sm font-medium text-slate-300">Paste code</label>
            <textarea id="code" value={code} onChange={(e) => setCode(e.target.value)} maxLength={20000} spellCheck={false} placeholder={"# Paste your code here\n\ndef example():\n    pass"} className="min-h-[340px] w-full resize-y rounded-lg border border-slate-700 bg-slate-950 p-4 font-mono text-sm leading-6 text-emerald-100 outline-none placeholder:text-slate-600 focus:border-blue-500" />
            <button onClick={reviewCode} disabled={loading || !code.trim()} className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3.5 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50">
              {loading ? "Reviewing..." : "Review my code →"}
            </button>
            <p className="mt-3 text-xs text-slate-500">Do not paste passwords, API keys, or other secrets.</p>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-xl shadow-black/10">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Review report</h2>
              <span className="rounded-full bg-slate-800 px-2.5 py-1 text-xs text-slate-400">{loading ? "Generating" : review ? "Complete" : "Waiting"}</span>
            </div>
            {error && <div role="alert" className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">{error}</div>}
            {review ? (
              <pre className="min-h-[390px] whitespace-pre-wrap break-words rounded-lg bg-slate-950 p-4 font-sans text-sm leading-7 text-slate-200">{review}{loading ? " ▍" : ""}</pre>
            ) : (
              <div className="flex min-h-[390px] flex-col items-center justify-center rounded-lg border border-dashed border-slate-700 bg-slate-950/60 px-6 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl">⌘</div>
                <h3 className="font-medium text-slate-200">Your review will appear here</h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">Submit code to receive an AI review covering bugs, readability, performance, and security.</p>
              </div>
            )}
          </section>
        </div>
        <footer className="mt-8 text-center text-xs text-slate-600">CodeLens AI · AI suggestions should be tested before using in production.</footer>
      </div>
    </main>
  );
}
