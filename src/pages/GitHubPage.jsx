import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import AbstractBackground from "../components/BgVideo";
import profile from "../data/profile";
import { fetchGitHubStats } from "../services/githubService";
import "./GitHubPage.css";

const TAG_COLORS = ["#ff5c8a", "#3ce2ff", "#ffbe55", "#4de1c1", "#8c9eff", "#ff85a8"];

const COMPENDIUM = [
  {
    id: "profile",
    lv: profile.github.year,
    lang: "PROFILE",
    title: profile.github.displayName,
    subtitle: `github.com/${profile.github.username}`,
    summary: profile.github.bio,
    skills: profile.github.skills.map((skill, sIdx) => ({
      ...skill,
      color: TAG_COLORS[sIdx % TAG_COLORS.length],
    })),
    url: `https://github.com/${profile.github.username}`,
    cta: `VISIT @${profile.github.username.toUpperCase()} →`,
  },
  ...profile.github.repos.map((repo, idx) => ({
    id: repo.id,
    lv: repo.year,
    lang: repo.tags?.[0]?.tag || "CODE",
    title: repo.title,
    subtitle: repo.repoPath,
    summary: repo.summary,
    skills: (repo.tags || []).map((t, tIdx) => ({
      tag: t.tag,
      name: t.name,
      color: TAG_COLORS[(idx + tIdx) % TAG_COLORS.length],
    })),
    url: repo.url,
    cta: repo.cta || "VIEW REPOSITORY →",
  })),
];

export default function GitHubPage() {
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [stats, setStats] = useState({ repos: 0, stars: 0, followers: 0 });
  const rowRefs = useRef([]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    let alive = true;
    fetchGitHubStats().then((data) => {
      if (alive && data) {
        setStats({
          repos: data.repos ?? 0,
          stars: data.stars ?? 0,
          followers: data.followers ?? 0,
        });
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    rowRefs.current[active]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [active]);

  const current = COMPENDIUM[active];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
      if (e.key === "ArrowDown") setActive((i) => Math.min(COMPENDIUM.length - 1, i + 1));
      if (e.key === "Enter") window.open(current.url, "_blank");
      if (e.key === "ArrowLeft" || e.key === "Escape" || e.key === "Backspace") navigate(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current.url, navigate]);

  return (
    <div id="menu-screen" style={{ background: "#220613" }}>
      <AbstractBackground variant="github" />

      <div className="cp-stage">
        <div className="cp-watermark" aria-hidden="true">GITHUB</div>

        {/* Left Kinetic P3R Nameplate Compendium Bars */}
        <div className="cp-list-col">
          <div className="cp-list-meta">
            <span>REPOSITORY LIST</span>
            <span>{COMPENDIUM.length} ENTRIES</span>
          </div>

          <div className="cp-list-scroll">
            {COMPENDIUM.map((entry, idx) => (
              <div
                key={entry.id}
                ref={(el) => { rowRefs.current[idx] = el; }}
                className={`cp-row-outer${active === idx ? " active" : ""}${mounted ? " mounted" : ""}`}
              >
                <div className="cp-row-slash" aria-hidden="true" />
                <button
                  type="button"
                  className="cp-row"
                  onMouseEnter={() => setActive(idx)}
                  onFocus={() => setActive(idx)}
                  onClick={() => setActive(idx)}
                >
                  <span className="cp-row-fill" aria-hidden="true" />
                  <div className="cp-row-content">
                    <span className="cp-row-lv">{entry.lv}</span>
                    <span className="cp-row-title">{entry.title}</span>
                  </div>
                </button>
              </div>
            ))}
          </div>

          <div className="cp-live-strip" aria-label="Live GitHub stats">
            <div className="cp-live-stat">
              <span className="cp-live-label">REPOS</span>
              <span className="cp-live-val">{stats.repos}</span>
            </div>
            <div className="cp-live-stat">
              <span className="cp-live-label">STARS</span>
              <span className="cp-live-val">{stats.stars}</span>
            </div>
            <div className="cp-live-stat">
              <span className="cp-live-label">FOLLOWERS</span>
              <span className="cp-live-val">{stats.followers}</span>
            </div>
          </div>
        </div>

        {/* Reactive Center-Left Showcase Card (Leaves Kotone Open on Right!) */}
        <div className={`cp-right${mounted ? " mounted" : ""}`}>
          <div className="cp-card-inner" key={current.id}>
            <div className="cp-top-ribbon">
              <div className="cp-lv-box">
                <span className="cp-lv-word">YR</span>
                <span className="cp-lv-num">{current.lv}</span>
              </div>
              <div>
                <div className="cp-name">{current.title}</div>
                <div className="cp-sub">{current.subtitle}</div>
              </div>
              <div className="cp-head-lang-box">
                <span className="cp-head-lang">{current.lang}</span>
              </div>
            </div>

            <div className="cp-white-slab">
              <div className="cp-summary">{current.summary}</div>

              <div className="cp-skills-row">
                {current.skills.map((sk) => (
                  <div className="cp-skill-chip" key={sk.name}>
                    <span className="cp-skill-tag" style={{ background: sk.color }}>{sk.tag}</span>
                    <span className="cp-skill-name">{sk.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="cp-action-bar">
              <button
                type="button"
                className="cp-open-btn"
                onClick={() => window.open(current.url, "_blank")}
              >
                <span className="cp-open-btn-wipe" aria-hidden="true" />
                <span className="cp-open-btn-label">{current.cta}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="cp-footer">
        <div className="cp-footer-row"><span className="cp-footer-key">↑↓</span><span>SELECT</span></div>
        <div className="cp-footer-row"><span className="cp-footer-key">↵</span><span>OPEN</span></div>
        <div className="cp-footer-row"><span className="cp-footer-key">ESC</span><span>BACK</span></div>
      </div>

      <div className="cp-mobile-controls" aria-label="GitHub mobile controls">
        <button className="cp-mobile-btn" type="button" onClick={() => navigate(-1)}>
          BACK
        </button>
        <button className="cp-mobile-btn" type="button" onClick={() => window.open(current.url, "_blank")}>
          OPEN REPO
        </button>
      </div>
    </div>
  );
}
