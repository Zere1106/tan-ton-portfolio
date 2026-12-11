import React from 'react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skills } from '../data/skills';
import '../redesign.css';

function parseYouTube(url) {
  if (!url) return null;
  let videoId = '';
  let isShort = false;
  const shortsMatch = url.match(/shorts\/([a-zA-Z0-9_-]+)/);
  if (shortsMatch) {
    videoId = shortsMatch[1];
    isShort = true;
  } else {
    const watchMatch = url.match(/(?:v=|\/embed\/|youtu\.be\/)([a-zA-Z0-9_-]+)/);
    if (watchMatch) videoId = watchMatch[1];
  }
  if (!videoId) return null;
  return {
    videoId,
    isShort,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`,
  };
}

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 4l15 8-15 8V4z" />
    </svg>
  );
}

function VideoIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="3" />
      <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

function InlinePlayer({ title, url, altUrl, onClose }) {
  const [variant, setVariant] = React.useState('main');
  const activeUrl = variant === 'alt' && altUrl ? altUrl : url;
  const info = parseYouTube(activeUrl);
  if (!info) return null;

  return (
    <div className="rd-inline-player">
      <div className="rd-player-bar">
        <span>{title} · Gameplay</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {altUrl && (
            <>
              <button
                type="button"
                className={`rd-btn rd-btn-sm ${variant === 'main' ? 'rd-btn-solid' : 'rd-btn-glass'}`}
                onClick={() => setVariant('main')}
              >
                Showcase
              </button>
              <button
                type="button"
                className={`rd-btn rd-btn-sm ${variant === 'alt' ? 'rd-btn-solid' : 'rd-btn-glass'}`}
                onClick={() => setVariant('alt')}
              >
                Shorts
              </button>
            </>
          )}
          <button type="button" className="rd-btn rd-btn-sm rd-btn-glass" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
      <div className={`rd-player-frame ${info.isShort ? 'is-short' : ''}`}>
        <iframe
          src={info.embedUrl}
          title={`${title} Gameplay`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}

export function RedesignPreview() {
  const [scrolled, setScrolled] = React.useState(false);
  const [activeVideo, setActiveVideo] = React.useState(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const regnora = projects.find((p) => p.id === 'regnora');
  const zen = projects.find((p) => p.id === 'zen-stack');
  const aqua = projects.find((p) => p.id === 'cozy-aquarium');
  const block = projects.find((p) => p.id === 'block-shadow');

  const toggleVideo = (id) => setActiveVideo((prev) => (prev === id ? null : id));

  return (
    <div className="rd-root">
      {/* Floating Nav */}
      <header className={`rd-nav-wrap ${scrolled ? 'scrolled' : ''}`}>
        <div className="rd-nav-inner">
          <a href="#rd-hero" className="rd-brand">
            {profile.name}
            <span>.</span>
          </a>
          <nav className="rd-nav-links" aria-label="Main navigation">
            <a href="#rd-aqua">Cozy Aquarium</a>
            <a href="#rd-regnora">REGNORA</a>
            <a href="#rd-zen">Zen Stack</a>
            <a href="#rd-block">Block Shadow</a>
            <a href="#rd-about">About &amp; CV</a>
          </nav>
          <div className="rd-nav-actions">
            <a href="/Tan-Ton-CV.pdf" download className="rd-btn rd-btn-solid rd-btn-sm">
              Download CV
            </a>
          </div>
        </div>
      </header>

      {/* HERO: Full-bleed art-first like Woodland's Little Farmer */}
      <section id="rd-hero" className="rd-hero">
        <img
          src="/images/hero-worlds.jpg"
          alt="Illustrated world combining Block Shadow, Zen Stack, Cozy Aquarium, and REGNORA"
          className="rd-hero-bg"
        />
        <div className="rd-hero-scrim" aria-hidden="true" />
        <div className="rd-hero-content">
          <div className="rd-hero-center">
            <span className="rd-hero-kicker">Unity Game Developer · Ho Chi Minh City</span>
            <h1 className="rd-hero-title">
              PLAYABLE WORLDS,
              <br />
              BUILT FROM SCRATCH.
            </h1>
            <p className="rd-hero-sub">
              I’m {profile.name} — designing gameplay loops, physics feel, Android widgets, and
              server-authoritative multiplayer in Unity &amp; C#. Three titles shipped to Google Play.
            </p>
            <div className="rd-hero-ctas">
              <a href="#rd-aqua" className="rd-btn rd-btn-solid">
                <PlayIcon /> Explore 4 Games
              </a>
              <a href="#rd-about" className="rd-btn rd-btn-glass">
                About &amp; Resume <ArrowUpRight />
              </a>
            </div>
          </div>

          {/* 4-Game Jump Strip (Little Farmer Episode Strip style) */}
          <div className="rd-episode-strip">
            <a href="#rd-aqua" className="rd-episode-tile">
              <img src="/images/Cozy Aquarium.png" alt="Cozy Aquarium" />
              <div className="rd-episode-meta">
                <div>
                  <strong>COZY AQUARIUM</strong>
                  <span>2.5D Sim · Google Play</span>
                </div>
                <i className="rd-episode-dot" style={{ background: '#3DB5C4' }} />
              </div>
            </a>
            <a href="#rd-regnora" className="rd-episode-tile">
              <img src="/images/regnora-gameplay.webp" alt="REGNORA" />
              <div className="rd-episode-meta">
                <div>
                  <strong>REGNORA</strong>
                  <span>Online Board · SignalR</span>
                </div>
                <i className="rd-episode-dot" style={{ background: '#E2A93B' }} />
              </div>
            </a>
            <a href="#rd-zen" className="rd-episode-tile">
              <img src="/images/Zenstack (2).jpg" alt="Zen Stack" />
              <div className="rd-episode-meta">
                <div>
                  <strong>ZEN STACK</strong>
                  <span>Physics · Google Play</span>
                </div>
                <i className="rd-episode-dot" style={{ background: '#62A880' }} />
              </div>
            </a>
            <a href="#rd-block" className="rd-episode-tile">
              <img src="/images/Block Shadow (2).jpg" alt="Block Shadow" />
              <div className="rd-episode-meta">
                <div>
                  <strong>BLOCK SHADOW</strong>
                  <span>3D Puzzle · Google Play</span>
                </div>
                <i className="rd-episode-dot" style={{ background: '#4C7BF4' }} />
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* CHAPTER 1: COZY AQUARIUM (Deep Lagoon Teal) */}
      <section id="rd-aqua" className="rd-band rd-band-aqua">
        <div className="rd-container">
          <div className="rd-band-header">
            <div>
              <h2 className="rd-band-title">{aqua.name.toUpperCase()}</h2>
              <p className="rd-band-lead">{aqua.description}</p>
            </div>
            <div className="rd-actions">
              <a href={aqua.links.playStore} target="_blank" rel="noopener noreferrer" className="rd-btn rd-btn-solid">
                <PlayIcon /> Google Play <ArrowUpRight />
              </a>
              <a href={aqua.links.itch} target="_blank" rel="noopener noreferrer" className="rd-btn rd-btn-glass">
                Itch.io <ArrowUpRight />
              </a>
              <button type="button" className="rd-btn rd-btn-glass" onClick={() => toggleVideo('aqua')}>
                <VideoIcon /> {activeVideo === 'aqua' ? 'Close Video' : 'Watch Gameplay'}
              </button>
            </div>
          </div>

          {activeVideo === 'aqua' ? (
            <InlinePlayer
              title={aqua.name}
              url={aqua.links.gameplay}
              altUrl={aqua.links.shorts}
              onClose={() => setActiveVideo(null)}
            />
          ) : (
            <div className="rd-aqua-stage">
              <div className="rd-aqua-main">
                <img src="/images/Cozy Aquarium.png" alt="Cozy Aquarium Showcase" />
                <button type="button" className="rd-media-play-btn" onClick={() => toggleVideo('aqua')}>
                  <PlayIcon /> Watch Gameplay
                </button>
              </div>
              <div className="rd-aqua-side">
                <div className="rd-aqua-phone">
                  <img src="/images/Cozy Aquarium (1).jpg" alt="Cozy Aquarium mobile screen 1" />
                </div>
                <div className="rd-aqua-phone">
                  <img src="/images/Cozy Aquarium (3).jpg" alt="Cozy Aquarium mobile screen 2" />
                </div>
              </div>
            </div>
          )}

          <div className="rd-fact-strip">
            {aqua.highlights.slice(0, 3).map((item) => (
              <div key={item.title} className="rd-fact">
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 2: REGNORA (Royal Obsidian + Amber Gold - Cythulu style) */}
      <section id="rd-regnora" className="rd-band rd-band-regnora">
        <div className="rd-container">
          <div className="rd-regnora-grid">
            <div>
              {activeVideo === 'regnora' ? (
                <InlinePlayer
                  title={regnora.name}
                  url={regnora.links.gameplay}
                  onClose={() => setActiveVideo(null)}
                />
              ) : (
                <div className="rd-regnora-media">
                  <img src={regnora.screenshot} alt={regnora.screenshotAlt} />
                  <button type="button" className="rd-media-play-btn" onClick={() => toggleVideo('regnora')}>
                    <PlayIcon /> Watch Gameplay
                  </button>
                </div>
              )}
            </div>

            <div>
              <h2 className="rd-band-title">{regnora.name}</h2>
              <p className="rd-band-lead">{regnora.description}</p>

              <div className="rd-regnora-points">
                {regnora.highlights.slice(0, 4).map((item) => (
                  <div key={item.title} className="rd-regnora-point">
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="rd-actions" style={{ marginTop: 28 }}>
                <a href={regnora.links.itch} target="_blank" rel="noopener noreferrer" className="rd-btn rd-amber-btn">
                  <PlayIcon /> Play on Itch.io <ArrowUpRight />
                </a>
                <button type="button" className="rd-btn rd-btn-glass" onClick={() => toggleVideo('regnora')}>
                  <VideoIcon /> {activeVideo === 'regnora' ? 'Close Video' : 'Watch Gameplay'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 3: ZEN STACK (Calm Misty Sage - Light Breathing Band) */}
      <section id="rd-zen" className="rd-band rd-band-zen">
        <div className="rd-container">
          <div className="rd-zen-layout">
            <div>
              <h2 className="rd-band-title">{zen.name.toUpperCase()}</h2>
              <p className="rd-band-lead" style={{ color: 'rgba(28, 38, 32, 0.85)' }}>
                {zen.description}
              </p>

              <div className="rd-actions" style={{ marginTop: 24 }}>
                <a href={zen.links.playStore} target="_blank" rel="noopener noreferrer" className="rd-btn rd-btn-dark">
                  <PlayIcon /> Google Play <ArrowUpRight />
                </a>
                <a href={zen.links.itch} target="_blank" rel="noopener noreferrer" className="rd-btn rd-btn-outline-dark">
                  Itch.io <ArrowUpRight />
                </a>
                <button type="button" className="rd-btn rd-btn-outline-dark" onClick={() => toggleVideo('zen')}>
                  <VideoIcon /> {activeVideo === 'zen' ? 'Close Video' : 'Watch Shorts'}
                </button>
              </div>

              <div className="rd-zen-notes">
                {zen.highlights.slice(0, 4).map((item) => (
                  <div key={item.title}>
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              {activeVideo === 'zen' ? (
                <InlinePlayer
                  title={zen.name}
                  url={zen.links.gameplay}
                  onClose={() => setActiveVideo(null)}
                />
              ) : (
                <div className="rd-zen-phones">
                  {zen.mobileScreenshots.map((src, i) => (
                    <div key={src} className="rd-zen-shot">
                      <img src={src} alt={`Zen Stack screenshot ${i + 1}`} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 4: BLOCK SHADOW (Studio Charcoal + Cobalt Light) */}
      <section id="rd-block" className="rd-band rd-band-block">
        <div className="rd-container">
          <div className="rd-block-grid">
            <div>
              {activeVideo === 'block' ? (
                <InlinePlayer
                  title={block.name}
                  url={block.links.gameplay}
                  onClose={() => setActiveVideo(null)}
                />
              ) : (
                <div className="rd-block-shots">
                  {block.mobileScreenshots.map((src, i) => (
                    <div key={src} className="rd-block-shot">
                      <img src={src} alt={`Block Shadow screenshot ${i + 1}`} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h2 className="rd-band-title">{block.name.toUpperCase()}</h2>
              <p className="rd-band-lead" style={{ color: 'rgba(238, 241, 247, 0.84)' }}>
                {block.description}
              </p>

              <div className="rd-regnora-points" style={{ marginTop: 24 }}>
                {block.highlights.map((item) => (
                  <div key={item.title} className="rd-regnora-point" style={{ borderLeftColor: '#4C7BF4' }}>
                    <strong style={{ color: '#8BB0FF' }}>{item.title}</strong>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="rd-actions" style={{ marginTop: 28 }}>
                <a href={block.links.playStore} target="_blank" rel="noopener noreferrer" className="rd-btn rd-cobalt-btn">
                  <PlayIcon /> Google Play <ArrowUpRight />
                </a>
                <a href={block.links.itch} target="_blank" rel="noopener noreferrer" className="rd-btn rd-btn-glass">
                  Itch.io <ArrowUpRight />
                </a>
                <button type="button" className="rd-btn rd-btn-glass" onClick={() => toggleVideo('block')}>
                  <VideoIcon /> {activeVideo === 'block' ? 'Close Video' : 'Watch Shorts'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 5: ABOUT, SKILLS & CONTACT (Warm Editorial Paper) */}
      <section id="rd-about" className="rd-band rd-band-footer">
        <div className="rd-container">
          <div className="rd-about-grid">
            <div>
              <h2 className="rd-band-title" style={{ marginBottom: 16 }}>
                ABOUT {profile.name.toUpperCase()}
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: '#3b3a34', maxWidth: 500 }}>
                {profile.about}
              </p>
              <p style={{ fontSize: 14, color: '#5c5b52', marginTop: 14 }}>
                {profile.education} · {profile.availability}
              </p>
              <div className="rd-actions" style={{ marginTop: 24 }}>
                <a href="/Tan-Ton-CV.pdf" download className="rd-btn rd-btn-dark">
                  Download CV (PDF)
                </a>
              </div>
            </div>

            <div className="rd-skills-cols">
              {skills.map((group) => (
                <div key={group.title} className="rd-skill-group">
                  <h4>{group.title}</h4>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="rd-contact-row">
            <div>
              <h2>LET’S BUILD SOMETHING PLAYABLE.</h2>
              <p style={{ fontSize: 15, color: '#5c5b52', marginTop: 10 }}>
                {profile.location} · Open to Unity Game Developer roles
              </p>
            </div>
            <div className="rd-actions">
              {profile.contacts.map((c) => (
                <a
                  key={c.label}
                  href={c.url}
                  target={c.label === 'Email' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className={c.label === 'Email' ? 'rd-btn rd-btn-dark' : 'rd-btn rd-btn-outline-dark'}
                >
                  {c.label} <ArrowUpRight />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
