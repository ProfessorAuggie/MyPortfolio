"use client";

import Link from "next/link";
export default function ResumeToolbar() {
  return (
    <div
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid #e2e8f0",
        padding: "10px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        fontFamily: "'Inter', sans-serif",
      }}
      className="no-print"
    >
      {/* Left: Branding */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 32, height: 32, borderRadius: "50%",
            background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontWeight: 700, fontSize: 11,
            fontFamily: "'Fira Code', monospace", flexShrink: 0,
          }}
        >
          C++
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 14, color: "#0f172a" }}>
            Vaibhav Kushwaha — Resume
          </div>
          <div style={{ fontSize: 11, color: "#475569" }}>
            Generated from portfolio data
          </div>
        </div>
      </div>

      {/* Right: Actions */}
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <Link
          href="/"
          style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            padding: "7px 14px", borderRadius: 8,
            fontSize: 12, fontWeight: 600, cursor: "pointer",
            textDecoration: "none",
            background: "transparent", color: "#475569",
            border: "1px solid #e2e8f0",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background = "#f1f5f9";
            (e.currentTarget as HTMLAnchorElement).style.color = "#0f172a";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
            (e.currentTarget as HTMLAnchorElement).style.color = "#475569";
          }}
        >
          ← Portfolio
        </Link>

        <a
          href="https://drive.google.com/uc?export=download&id=1lOvxXtlDxYG_eqsnZZmWpS8iCA1HfQcC"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            padding: "7px 14px", borderRadius: 8,
            fontSize: 12, fontWeight: 600, cursor: "pointer",
            textDecoration: "none",
            background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
            color: "#fff",
            boxShadow: "0 2px 8px rgba(79,70,229,0.35)",
            border: "none",
            transition: "all 0.2s",
          }}
        >
          <svg
            viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            style={{ width: 14, height: 14 }}
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download PDF
        </a>

        <button
          onClick={() => window.print()}
          style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            padding: "7px 14px", borderRadius: 8,
            fontSize: 12, fontWeight: 600, cursor: "pointer",
            background: "transparent", color: "#475569",
            border: "1px solid #e2e8f0",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "#f1f5f9";
            (e.currentTarget as HTMLButtonElement).style.color = "#0f172a";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "transparent";
            (e.currentTarget as HTMLButtonElement).style.color = "#475569";
          }}
        >
          <svg
            viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            style={{ width: 14, height: 14 }}
          >
            <polyline points="6 9 6 2 18 2 18 9" />
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <rect x="6" y="14" width="12" height="8" />
          </svg>
          Print
        </button>
      </div>
    </div>
  );
}
