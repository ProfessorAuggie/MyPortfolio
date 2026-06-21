import type { Metadata } from "next";
import {
  BIO,
  EDUCATION,
  SKILLS,
  INTERNSHIPS,
  LEADERSHIP,
  PROJECTS,
  CREDENTIALS,
} from "@/data/portfolio";
import ResumeToolbar from "./ResumeToolbar";

export const metadata: Metadata = {
  title: "Resume — Vaibhav Kushwaha",
  description:
    "Professional resume of Vaibhav Kushwaha — Java & Spring Boot Backend Developer, System Design Enthusiast, and Competitive Programmer.",
};

export default function ResumePage() {
  return (
    <>
      {/* ── Inline styles for the resume page ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Fira+Code:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --accent:   #4f46e5;
          --accent2:  #7c3aed;
          --text:     #0f172a;
          --muted:    #475569;
          --border:   #e2e8f0;
          --bg:       #ffffff;
          --tag-bg:   #eef2ff;
          --tag-text: #4f46e5;
        }

        body {
          font-family: 'Inter', sans-serif;
          background: #f8fafc;
          color: var(--text);
          line-height: 1.6;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        /* ── Floating toolbar ── */
        .toolbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          background: rgba(255,255,255,0.92);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
          padding: 10px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .toolbar-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .toolbar-logo {
          width: 32px; height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent), var(--accent2));
          display: flex; align-items: center; justify-content: center;
          color: #fff; font-weight: 700; font-size: 11px;
          font-family: 'Fira Code', monospace;
          flex-shrink: 0;
        }
        .toolbar-title { font-weight: 600; font-size: 14px; color: var(--text); }
        .toolbar-sub   { font-size: 11px; color: var(--muted); }
        .toolbar-actions { display: flex; gap: 8px; align-items: center; }
        .btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 7px 14px; border-radius: 8px;
          font-size: 12px; font-weight: 600;
          cursor: pointer; text-decoration: none;
          border: none; transition: all 0.2s;
        }
        .btn-ghost {
          background: transparent;
          color: var(--muted);
          border: 1px solid var(--border);
        }
        .btn-ghost:hover { background: #f1f5f9; color: var(--text); }
        .btn-primary {
          background: linear-gradient(135deg, var(--accent), var(--accent2));
          color: #fff;
          box-shadow: 0 2px 8px rgba(79,70,229,0.35);
        }
        .btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }

        /* ── Page container ── */
        .page-wrap {
          max-width: 860px;
          margin: 80px auto 60px;
          background: var(--bg);
          box-shadow: 0 4px 40px rgba(0,0,0,0.10);
          border-radius: 12px;
          overflow: hidden;
        }

        /* ── Header ── */
        .resume-header {
          background: linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #4338ca 100%);
          padding: 44px 48px 36px;
          color: #fff;
          position: relative;
          overflow: hidden;
        }
        .resume-header::before {
          content: '';
          position: absolute;
          top: -60px; right: -60px;
          width: 200px; height: 200px;
          border-radius: 50%;
          background: rgba(255,255,255,0.05);
        }
        .resume-header::after {
          content: '';
          position: absolute;
          bottom: -80px; left: 20px;
          width: 160px; height: 160px;
          border-radius: 50%;
          background: rgba(255,255,255,0.04);
        }
        .header-name {
          font-size: 36px; font-weight: 700;
          letter-spacing: -0.5px;
          background: linear-gradient(90deg, #fff 0%, #a5b4fc 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .header-role {
          font-size: 15px; color: #a5b4fc;
          font-weight: 500; margin-top: 4px;
        }
        .header-contact {
          display: flex; flex-wrap: wrap; gap: 16px;
          margin-top: 18px;
        }
        .header-contact a, .header-contact span {
          font-size: 12px; color: #c7d2fe;
          text-decoration: none;
          display: flex; align-items: center; gap: 5px;
        }
        .header-contact a:hover { color: #fff; }

        /* ── Body ── */
        .resume-body {
          display: grid;
          grid-template-columns: 1fr 260px;
          gap: 0;
        }
        .resume-main { padding: 36px 40px; border-right: 1px solid var(--border); }
        .resume-side { padding: 36px 28px; background: #fafafa; }

        /* ── Section titles ── */
        .section-title {
          font-size: 12px; font-weight: 700;
          letter-spacing: 1.5px; text-transform: uppercase;
          color: var(--accent);
          border-bottom: 2px solid var(--accent);
          padding-bottom: 6px; margin-bottom: 16px;
          display: flex; align-items: center; gap: 8px;
        }
        .section-title svg { width: 14px; height: 14px; flex-shrink: 0; }

        /* ── Experience / Education entries ── */
        .entry { margin-bottom: 22px; }
        .entry:last-child { margin-bottom: 0; }
        .entry-header {
          display: flex; justify-content: space-between;
          align-items: flex-start; gap: 8px;
        }
        .entry-title { font-size: 14px; font-weight: 700; color: var(--text); }
        .entry-company { font-size: 13px; font-weight: 600; color: var(--accent); }
        .entry-date {
          font-size: 11px; color: var(--muted);
          white-space: nowrap; flex-shrink: 0;
          font-family: 'Fira Code', monospace;
          margin-top: 2px;
        }
        .entry-location { font-size: 11px; color: var(--muted); }
        .entry-points {
          margin-top: 8px; padding-left: 14px;
          list-style: disc;
        }
        .entry-points li {
          font-size: 12px; color: var(--muted);
          margin-bottom: 4px; line-height: 1.6;
        }
        .entry-points li::marker { color: var(--accent); }

        /* ── Tags ── */
        .tags { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 8px; }
        .tag {
          font-size: 10px; font-weight: 600;
          padding: 2px 8px; border-radius: 20px;
          background: var(--tag-bg); color: var(--tag-text);
          border: 1px solid #c7d2fe;
          font-family: 'Fira Code', monospace;
        }

        /* ── Skills sidebar ── */
        .skill-group { margin-bottom: 18px; }
        .skill-group-title {
          font-size: 11px; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.8px;
          color: var(--muted); margin-bottom: 7px;
        }
        .skill-chips { display: flex; flex-wrap: wrap; gap: 4px; }
        .skill-chip {
          font-size: 10.5px; font-weight: 500;
          padding: 3px 9px; border-radius: 6px;
          background: #fff; border: 1px solid var(--border);
          color: var(--text);
        }

        /* ── Education ── */
        .edu-entry { margin-bottom: 14px; }
        .edu-degree { font-size: 13px; font-weight: 700; color: var(--text); }
        .edu-inst   { font-size: 12px; color: var(--accent); font-weight: 600; }
        .edu-date   { font-size: 11px; color: var(--muted); font-family: 'Fira Code', monospace; }
        .edu-sub    { margin-top: 4px; padding-left: 10px; }
        .edu-sub-row { font-size: 11px; color: var(--muted); }

        /* ── Credentials ── */
        .cred-entry {
          font-size: 11.5px; color: var(--muted);
          padding: 6px 0; border-bottom: 1px dashed var(--border);
        }
        .cred-entry:last-child { border-bottom: none; }
        .cred-title { font-weight: 600; color: var(--text); font-size: 12px; }
        .cred-issuer { color: var(--accent); font-size: 11px; }

        /* ── Bio ── */
        .bio-text {
          font-size: 12.5px; color: var(--muted);
          line-height: 1.7; margin-bottom: 8px;
        }

        /* ── Divider ── */
        .section-gap { margin-bottom: 30px; }

        /* ── Print ── */
        @media print {
          body { background: #fff; }
          .toolbar { display: none !important; }
          .page-wrap {
            margin: 0; border-radius: 0;
            box-shadow: none; max-width: 100%;
          }
        }

        @media (max-width: 640px) {
          .resume-body { grid-template-columns: 1fr; }
          .resume-main { padding: 24px 20px; border-right: none; border-bottom: 1px solid var(--border); }
          .resume-side { padding: 24px 20px; }
          .resume-header { padding: 28px 20px; }
          .header-name { font-size: 28px; }
        }
      `}</style>

      {/* ── Toolbar (client component for interactivity) ── */}
      <ResumeToolbar />

      {/* ── Resume Document ── */}
      <div className="page-wrap">

        {/* Header */}
        <div className="resume-header">
          <div className="header-name">Vaibhav Kushwaha</div>
          <div className="header-role">
            Java &amp; Spring Boot Backend Developer · System Design · Competitive Programmer
          </div>
          <div className="header-contact">
            <a href="mailto:professorauggie@gmail.com">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:13,height:13}}>
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              professorauggie@gmail.com
            </a>
            <a href="https://github.com/ProfessorAuggie" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" style={{width:13,height:13}}>
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              ProfessorAuggie
            </a>
            <a href="https://www.linkedin.com/in/professorauggie/" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" style={{width:13,height:13}}>
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              professorauggie
            </a>
            <a href="https://leetcode.com/professorauggie/" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" style={{width:13,height:13}}>
                <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
              </svg>
              professorauggie
            </a>
            <span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:13,height:13}}>
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Chandigarh University, Mohali, India
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="resume-body">

          {/* ── Main Column ── */}
          <div className="resume-main">

            {/* Summary */}
            <div className="section-gap">
              <div className="section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
                Summary
              </div>
              {BIO.slice(0, 2).map((para, i) => (
                <p key={i} className="bio-text">{para}</p>
              ))}
            </div>

            {/* Experience — Internships */}
            <div className="section-gap">
              <div className="section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                </svg>
                Work Experience
              </div>
              {INTERNSHIPS.map((item, i) => (
                <div key={i} className="entry">
                  <div className="entry-header">
                    <div>
                      <div className="entry-title">{item.title}</div>
                      <div className="entry-company">{item.company}</div>
                      <div className="entry-location">{item.location}</div>
                    </div>
                    <div className="entry-date">{item.date}</div>
                  </div>
                  <ul className="entry-points">
                    {item.points.map((pt, j) => <li key={j}>{pt}</li>)}
                  </ul>
                  <div className="tags">
                    {item.tags.map((t, j) => <span key={j} className="tag">{t}</span>)}
                  </div>
                </div>
              ))}
            </div>

            {/* Leadership */}
            <div className="section-gap">
              <div className="section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
                Leadership &amp; Community
              </div>
              {LEADERSHIP.map((item, i) => (
                <div key={i} className="entry">
                  <div className="entry-header">
                    <div>
                      <div className="entry-title">{item.title}</div>
                      <div className="entry-company">{item.company}</div>
                      <div className="entry-location">{item.location}</div>
                    </div>
                    <div className="entry-date">{item.date}</div>
                  </div>
                  {item.roles ? (
                    item.roles.map((role, ri) => (
                      <div key={ri} style={{marginTop: 8}}>
                        <div style={{fontSize: 12, fontWeight: 700, color: 'var(--text)'}}>{role.title} <span style={{fontWeight: 400, color: 'var(--muted)', fontFamily: "'Fira Code', monospace", fontSize: 11}}>({role.date})</span></div>
                        <ul className="entry-points">
                          {role.points.slice(0,2).map((pt, j) => <li key={j}>{pt}</li>)}
                        </ul>
                      </div>
                    ))
                  ) : (
                    <ul className="entry-points">
                      {item.points.slice(0,2).map((pt, j) => <li key={j}>{pt}</li>)}
                    </ul>
                  )}
                  <div className="tags">
                    {item.tags.map((t, j) => <span key={j} className="tag">{t}</span>)}
                  </div>
                </div>
              ))}
            </div>

            {/* Projects */}
            <div className="section-gap">
              <div className="section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
                </svg>
                Projects
              </div>
              {PROJECTS.map((proj, i) => (
                <div key={i} className="entry">
                  <div className="entry-header">
                    <div>
                      <div className="entry-title">{proj.title}</div>
                      {proj.sourceLink && (
                        <a href={proj.sourceLink} target="_blank" rel="noopener noreferrer"
                          style={{fontSize: 11, color: 'var(--accent)', textDecoration: 'none'}}>
                          {proj.sourceLink.replace('https://github.com/', 'github/')}
                        </a>
                      )}
                    </div>
                    {proj.demoLink && (
                      <a href={proj.demoLink} target="_blank" rel="noopener noreferrer" style={{fontSize: 11, color: 'var(--muted)', whiteSpace: 'nowrap', textDecoration: 'none'}}>
                        Live ↗
                      </a>
                    )}
                  </div>
                  <ul className="entry-points">
                    {proj.points.map((pt, j) => <li key={j}>{pt}</li>)}
                  </ul>
                  <div className="tags">
                    {proj.tags.map((t, j) => <span key={j} className="tag">{t.name}</span>)}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* ── Sidebar ── */}
          <div className="resume-side">

            {/* Education */}
            <div className="section-gap">
              <div className="section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
                Education
              </div>
              {EDUCATION.map((edu, i) => (
                <div key={i} className="edu-entry">
                  <div className="edu-degree">{edu.degree}</div>
                  <div className="edu-inst">{edu.institution}</div>
                  <div className="edu-date">{edu.date}</div>
                  {edu.details && (
                    <div className="edu-sub">
                      {edu.details.map((d, j) => (
                        <div key={j} className="edu-sub-row">
                          <strong>{d.label}</strong> · {d.date}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="section-gap">
              <div className="section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
                </svg>
                Technical Skills
              </div>
              {SKILLS.map((cat, i) => (
                <div key={i} className="skill-group">
                  <div className="skill-group-title">{cat.title}</div>
                  <div className="skill-chips">
                    {cat.items.map((s, j) => (
                      <span key={j} className="skill-chip">{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Credentials */}
            <div className="section-gap">
              <div className="section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
                </svg>
                Credentials
              </div>
              {CREDENTIALS.map((c, i) => (
                <div key={i} className="cred-entry">
                  <div className="cred-title">{c.title}</div>
                  <div className="cred-issuer">{c.issuer}</div>
                  <div style={{fontSize: 10, color: 'var(--muted)', fontFamily: "'Fira Code', monospace"}}>{c.date}</div>
                </div>
              ))}
            </div>

            {/* Coding Profiles */}
            <div className="section-gap">
              <div className="section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>
                </svg>
                Coding Profiles
              </div>
              {[
                { name: 'LeetCode', handle: '2179+ DSA solved', url: 'https://leetcode.com/professorauggie/' },
                { name: 'GeeksforGeeks', handle: '100K+ monthly readers', url: 'https://auth.geeksforgeeks.org/user/professorauggie/' },
                { name: 'GitHub', handle: 'ProfessorAuggie', url: 'https://github.com/ProfessorAuggie' },
                { name: 'CodeChef', handle: 'profauggie', url: 'https://www.codechef.com/users/profauggie' },
                { name: 'Codeforces', handle: 'profauggie', url: 'https://codeforces.com/profile/profauggie' },
              ].map((p, i) => (
                <div key={i} style={{display:'flex', justifyContent:'space-between', fontSize:11, padding:'5px 0', borderBottom:'1px dashed var(--border)'}}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" style={{color:'var(--accent)', fontWeight:600, textDecoration:'none'}}>{p.name}</a>
                  <span style={{color:'var(--muted)'}}>{p.handle}</span>
                </div>
              ))}
            </div>

            {/* Languages */}
            <div>
              <div className="section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>
                </svg>
                Languages
              </div>
              {[{lang:'English', level:'Professional'},{lang:'Hindi', level:'Native'}].map((l,i) => (
                <div key={i} style={{display:'flex', justifyContent:'space-between', fontSize:11, padding:'4px 0'}}>
                  <span style={{fontWeight:600, color:'var(--text)'}}>{l.lang}</span>
                  <span style={{color:'var(--muted)'}}>{l.level}</span>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Footer */}
        <div style={{padding:'16px 40px', borderTop:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center', background:'#fafafa'}}>
          <span style={{fontSize:11, color:'var(--muted)'}}>Last updated: June 2026 · Generated from portfolio data</span>
          <a href="https://professorauggie.com" style={{fontSize:11, color:'var(--accent)', textDecoration:'none', fontWeight:600}}>
            professorauggie.com
          </a>
        </div>

      </div>


    </>
  );
}
