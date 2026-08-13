import { useState, useCallback } from 'react';
import { saveContent, resetContent } from '../content/siteContent';
import './Admin.css';

const ADMIN_PASSWORD = 'NSS@2024';

/* ── tiny helpers ── */
const uid = () => Math.random().toString(36).slice(2, 8);

function Toast({ msg, type }) {
  return msg ? <div className={`a-toast a-toast--${type}`}>{msg}</div> : null;
}

function Field({ label, value, onChange, multiline = false, hint }) {
  return (
    <div className="a-field">
      <label className="a-label">{label}</label>
      {hint && <span className="a-hint">{hint}</span>}
      {multiline
        ? <textarea className="a-input a-textarea" value={value} onChange={e => onChange(e.target.value)} rows={4} />
        : <input className="a-input" value={value} onChange={e => onChange(e.target.value)} />
      }
    </div>
  );
}

function ColorField({ label, value, onChange }) {
  return (
    <div className="a-field a-field--inline">
      <label className="a-label">{label}</label>
      <div className="a-color-row">
        <input type="color" className="a-color-swatch" value={value} onChange={e => onChange(e.target.value)} />
        <input className="a-input a-input--sm" value={value} onChange={e => onChange(e.target.value)} />
      </div>
    </div>
  );
}

function SectionCard({ title, icon, active, onClick }) {
  return (
    <button className={`a-nav-item ${active ? 'active' : ''}`} onClick={onClick}>
      <span className="a-nav-icon">{icon}</span>
      <span>{title}</span>
    </button>
  );
}

/* ════════════════════════════════════
   LOGIN
════════════════════════════════════ */
function Login({ onLogin }) {
  const [pw, setPw] = useState('');
  const [error, setError] = useState('');

  const attempt = (e) => {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) {
      sessionStorage.setItem('nss_admin', '1');
      onLogin();
    } else {
      setError('Incorrect password. Please try again.');
      setPw('');
    }
  };

  return (
    <div className="a-login-shell">
      <div className="a-login-card">
        <div className="a-login-logo">NSS</div>
        <h1 className="a-login-title">Admin Panel</h1>
        <p className="a-login-sub">Nourishing Skills Studio</p>
        <form onSubmit={attempt} className="a-login-form">
          <Field label="Password" value={pw} onChange={setPw} />
          {error && <p className="a-error">{error}</p>}
          <button type="submit" className="a-btn-primary" style={{ width: '100%', marginTop: 8 }}>
            Sign In →
          </button>
        </form>
        <p className="a-login-note">Contact your developer to change the password.</p>
      </div>
    </div>
  );
}

/* ════════════════════════════════════
   HERO EDITOR
════════════════════════════════════ */
function HeroEditor({ data, onChange }) {
  const set = (key) => (val) => onChange({ ...data, [key]: val });
  const setCheck = (i) => (val) => {
    const checks = [...data.checks];
    checks[i] = val;
    onChange({ ...data, checks });
  };

  return (
    <div className="a-editor">
      <div className="a-editor-title">🏠 Hero Section</div>
      <div className="a-grid-2">
        <Field label="Badge text" value={data.badge} onChange={set('badge')} />
        <Field label="CTA Button 1" value={data.cta1} onChange={set('cta1')} />
      </div>
      <Field label="Headline — Line 1" value={data.line1} onChange={set('line1')} />
      <Field label="Headline — Line 2 (gradient accent)" value={data.line2} onChange={set('line2')} />
      <Field label="Headline — Line 3" value={data.line3} onChange={set('line3')} />
      <Field label="Subtitle paragraph" value={data.subtitle} onChange={set('subtitle')} multiline />
      <div className="a-section-label">Checklist items (3)</div>
      {data.checks.map((c, i) => (
        <Field key={i} label={`Check ${i + 1}`} value={c} onChange={setCheck(i)} />
      ))}
      <div className="a-grid-2">
        <Field label="CTA Button 2" value={data.cta2} onChange={set('cta2')} />
      </div>
    </div>
  );
}

/* ════════════════════════════════════
   STATS EDITOR
════════════════════════════════════ */
function StatsEditor({ data, onChange }) {
  const setRow = (i, key, val) => {
    const next = data.map((s, idx) => idx === i ? { ...s, [key]: key === 'value' ? Number(val) : val } : s);
    onChange(next);
  };

  return (
    <div className="a-editor">
      <div className="a-editor-title">📊 Trust Strip Statistics</div>
      {data.map((s, i) => (
        <div key={i} className="a-card-row">
          <div className="a-card-row-label">Stat {i + 1}</div>
          <div className="a-grid-3">
            <Field label="Number" value={String(s.value)} onChange={v => setRow(i, 'value', v)} />
            <Field label="Suffix" value={s.suffix} onChange={v => setRow(i, 'suffix', v)} hint="e.g. +, %, or blank" />
            <Field label="Label" value={s.label} onChange={v => setRow(i, 'label', v)} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ════════════════════════════════════
   GAMES EDITOR
════════════════════════════════════ */
function SingleGameEditor({ game, onChange, onDelete, isOnly }) {
  const set = (key) => (val) => onChange({ ...game, [key]: val });
  const setSkills = (val) => onChange({ ...game, skills: val.split(',').map(s => s.trim()).filter(Boolean) });
  const setImg = (i, val) => {
    const imgs = [...game.images];
    imgs[i] = val;
    onChange({ ...game, images: imgs });
  };
  const addImg = () => onChange({ ...game, images: [...game.images, ''] });
  const removeImg = (i) => onChange({ ...game, images: game.images.filter((_, idx) => idx !== i) });

  return (
    <div className="a-card-block">
      <div className="a-card-block-header">
        <span>{game.emoji} {game.title || 'Untitled Game'}</span>
        {!isOnly && (
          <button className="a-btn-danger-sm" onClick={onDelete}>Remove game</button>
        )}
      </div>

      <div className="a-grid-2">
        <Field label="Game Title" value={game.title} onChange={set('title')} />
        <Field label="Emoji icon" value={game.emoji} onChange={set('emoji')} />
      </div>
      <div className="a-grid-2">
        <Field label="Category tag" value={game.tag} onChange={set('tag')} />
        <Field label="Tagline (bold sub-headline)" value={game.tagline} onChange={set('tagline')} />
      </div>
      <Field label="Italic subtitle" value={game.subtitle} onChange={set('subtitle')} />
      <Field label="Description paragraph" value={game.description} onChange={set('description')} multiline />
      <Field label="Framework / Learning path" value={game.framework} onChange={set('framework')} hint="e.g. CEFR Pre-A1 to A1" />
      <Field
        label="Skills (comma-separated)"
        value={game.skills.join(', ')}
        onChange={setSkills}
        hint="Vocabulary, Listening, Memory …"
      />
      <Field label="Perfect for" value={game.perfect} onChange={set('perfect')} multiline />
      <div className="a-grid-2">
        <ColorField label="Card background colour" value={game.bg} onChange={set('bg')} />
        <ColorField label="Accent colour" value={game.accent} onChange={set('accent')} />
      </div>

      <div className="a-section-label">Photo gallery (image URLs)</div>
      {game.images.map((img, i) => (
        <div key={i} className="a-img-row">
          <input className="a-input" value={img} onChange={e => setImg(i, e.target.value)} placeholder="https://…" />
          {img && <img src={img} alt="" className="a-img-thumb" />}
          <button className="a-btn-icon" onClick={() => removeImg(i)} title="Remove">✕</button>
        </div>
      ))}
      <button className="a-btn-ghost" onClick={addImg}>+ Add image URL</button>
    </div>
  );
}

function GamesEditor({ data, onChange }) {
  const updateGame = (i, updated) => onChange(data.map((g, idx) => idx === i ? updated : g));
  const deleteGame = (i) => onChange(data.filter((_, idx) => idx !== i));
  const addGame = () => onChange([...data, {
    id: uid(), tag: '', tagline: '', title: 'New Game', subtitle: '',
    description: '', framework: '', skills: [], perfect: '',
    bg: '#273C90', accent: '#58C7D8', emoji: '🎮', images: [],
  }]);

  return (
    <div className="a-editor">
      <div className="a-editor-title">🎮 Games</div>
      {data.map((g, i) => (
        <SingleGameEditor
          key={g.id}
          game={g}
          onChange={(updated) => updateGame(i, updated)}
          onDelete={() => deleteGame(i)}
          isOnly={data.length === 1}
        />
      ))}
      <button className="a-btn-ghost" style={{ marginTop: 8 }} onClick={addGame}>
        + Add new game
      </button>
    </div>
  );
}

/* ════════════════════════════════════
   TESTIMONIALS EDITOR
════════════════════════════════════ */
function TestimonialsEditor({ data, onChange }) {
  const set = (i, key, val) => onChange(data.map((t, idx) => idx === i ? { ...t, [key]: val } : t));
  const remove = (i) => onChange(data.filter((_, idx) => idx !== i));
  const add = () => onChange([...data, {
    id: uid(), quote: '', name: '', role: '', avatar: 'XX', color: '#273C90',
  }]);

  return (
    <div className="a-editor">
      <div className="a-editor-title">💬 Testimonials</div>
      {data.map((t, i) => (
        <div key={t.id} className="a-card-block">
          <div className="a-card-block-header">
            <span>{t.avatar} — {t.name || 'Untitled'}</span>
            <button className="a-btn-danger-sm" onClick={() => remove(i)}>Remove</button>
          </div>
          <Field label="Quote" value={t.quote} onChange={v => set(i, 'quote', v)} multiline />
          <div className="a-grid-2">
            <Field label="Name" value={t.name} onChange={v => set(i, 'name', v)} />
            <Field label="Role / School" value={t.role} onChange={v => set(i, 'role', v)} />
          </div>
          <div className="a-grid-2">
            <Field label="Avatar initials (2 letters)" value={t.avatar} onChange={v => set(i, 'avatar', v)} />
            <ColorField label="Avatar colour" value={t.color} onChange={v => set(i, 'color', v)} />
          </div>
        </div>
      ))}
      <button className="a-btn-ghost" onClick={add}>+ Add testimonial</button>
    </div>
  );
}

/* ════════════════════════════════════
   FAQ EDITOR
════════════════════════════════════ */
function FAQEditor({ data, onChange }) {
  const set = (i, key, val) => onChange(data.map((f, idx) => idx === i ? { ...f, [key]: val } : f));
  const remove = (i) => onChange(data.filter((_, idx) => idx !== i));
  const add = () => onChange([...data, { id: uid(), q: '', a: '' }]);
  const move = (i, dir) => {
    const next = [...data];
    const j = i + dir;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  return (
    <div className="a-editor">
      <div className="a-editor-title">❓ FAQ</div>
      {data.map((f, i) => (
        <div key={f.id} className="a-card-block">
          <div className="a-card-block-header">
            <span>Q{i + 1}</span>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="a-btn-icon" onClick={() => move(i, -1)} title="Move up">↑</button>
              <button className="a-btn-icon" onClick={() => move(i, 1)} title="Move down">↓</button>
              <button className="a-btn-danger-sm" onClick={() => remove(i)}>Remove</button>
            </div>
          </div>
          <Field label="Question" value={f.q} onChange={v => set(i, 'q', v)} />
          <Field label="Answer" value={f.a} onChange={v => set(i, 'a', v)} multiline />
        </div>
      ))}
      <button className="a-btn-ghost" onClick={add}>+ Add FAQ</button>
    </div>
  );
}

/* ════════════════════════════════════
   CONTACT + CTA EDITOR
════════════════════════════════════ */
function ContactEditor({ data, onChange }) {
  const set = (key) => (val) => onChange({ ...data, [key]: val });
  return (
    <div className="a-editor">
      <div className="a-editor-title">📞 Contact Info & CTA</div>
      <div className="a-section-label">Contact details</div>
      <div className="a-grid-2">
        <Field label="Phone number" value={data.phone} onChange={set('phone')} />
        <Field label="Email address" value={data.email} onChange={set('email')} />
      </div>
      <Field label="Website URL" value={data.website} onChange={set('website')} />
      <div className="a-section-label" style={{ marginTop: 24 }}>CTA banner text</div>
      <div className="a-grid-2">
        <Field label="Heading line 1" value={data.ctaHeading1} onChange={set('ctaHeading1')} />
        <Field label="Heading line 2 (accent)" value={data.ctaHeading2} onChange={set('ctaHeading2')} />
      </div>
      <Field label="CTA subtitle" value={data.ctaSubtitle} onChange={set('ctaSubtitle')} multiline />
    </div>
  );
}

/* ════════════════════════════════════
   MAIN ADMIN PANEL
════════════════════════════════════ */
const SECTIONS = [
  { id: 'hero',         label: 'Hero Section',    icon: '🏠' },
  { id: 'stats',        label: 'Statistics',      icon: '📊' },
  { id: 'games',        label: 'Games',           icon: '🎮' },
  { id: 'testimonials', label: 'Testimonials',    icon: '💬' },
  { id: 'faq',          label: 'FAQ',             icon: '❓' },
  { id: 'contact',      label: 'Contact & CTA',   icon: '📞' },
];

export default function AdminPanel({ content, onContentChange, onLogout }) {
  const [active, setActive] = useState('hero');
  const [toast, setToast] = useState({ msg: '', type: 'success' });

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: '', type: 'success' }), 2500);
  };

  const update = useCallback((section, value) => {
    onContentChange({ ...content, [section]: value });
  }, [content, onContentChange]);

  const handleSave = () => {
    saveContent(content);
    showToast('✅ Changes saved successfully!');
  };

  const handleReset = () => {
    if (window.confirm('Reset ALL content to defaults? This cannot be undone.')) {
      resetContent();
      window.location.reload();
    }
  };

  return (
    <div className="a-shell">
      <Toast {...toast} />

      {/* ── Sidebar ── */}
      <aside className="a-sidebar">
        <div className="a-sidebar-top">
          <div className="a-sidebar-logo">
            <div className="a-sidebar-nss">NSS</div>
            <div className="a-sidebar-label">Admin Panel</div>
          </div>
          <nav className="a-nav">
            {SECTIONS.map(s => (
              <SectionCard
                key={s.id}
                title={s.label}
                icon={s.icon}
                active={active === s.id}
                onClick={() => setActive(s.id)}
              />
            ))}
          </nav>
        </div>
        <div className="a-sidebar-footer">
          <a href="/" className="a-btn-view" target="_blank" rel="noreferrer">
            👁 View Live Site
          </a>
          <button className="a-btn-logout" onClick={onLogout}>Sign Out</button>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="a-main">
        <header className="a-topbar">
          <div className="a-topbar-left">
            <h1 className="a-page-title">
              {SECTIONS.find(s => s.id === active)?.icon}{' '}
              {SECTIONS.find(s => s.id === active)?.label}
            </h1>
            <span className="a-autosave-note">Changes are previewed instantly. Click Save to persist.</span>
          </div>
          <div className="a-topbar-right">
            <button className="a-btn-reset" onClick={handleReset}>Reset defaults</button>
            <button className="a-btn-save" onClick={handleSave}>Save changes</button>
          </div>
        </header>

        <div className="a-body">
          {active === 'hero'         && <HeroEditor         data={content.hero}         onChange={v => update('hero', v)} />}
          {active === 'stats'        && <StatsEditor        data={content.stats}        onChange={v => update('stats', v)} />}
          {active === 'games'        && <GamesEditor        data={content.games}        onChange={v => update('games', v)} />}
          {active === 'testimonials' && <TestimonialsEditor data={content.testimonials} onChange={v => update('testimonials', v)} />}
          {active === 'faq'          && <FAQEditor          data={content.faqs}         onChange={v => update('faqs', v)} />}
          {active === 'contact'      && <ContactEditor      data={content.contact}      onChange={v => update('contact', v)} />}
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════
   AUTH WRAPPER (exported for App.js)
════════════════════════════════════ */
export function AdminWithAuth({ content, onContentChange }) {
  const [authed, setAuthed] = useState(sessionStorage.getItem('nss_admin') === '1');

  if (!authed) return <Login onLogin={() => setAuthed(true)} />;

  return (
    <AdminPanel
      content={content}
      onContentChange={onContentChange}
      onLogout={() => { sessionStorage.removeItem('nss_admin'); setAuthed(false); }}
    />
  );
}
