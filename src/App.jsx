import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import logo from '../logo-100kb.jpg'
import { ArrowDownWideNarrow, ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronDown, CircleHelp, Clock3, ExternalLink, Film, ListVideo, Mail, Menu, Moon, Pause, Play, Search, Share2, SkipBack, SkipForward, Sparkles, Sun, X } from 'lucide-react'

const videos = [
  { id: 'numbered-signup', title: 'Sign up for Ardentax', file: '1 How to Sign up for Ardentax.mp4', group: 'Getting started', duration: 'Video', generatedPoster: true, description: 'Follow this walkthrough to sign up for Ardentax.' },
  { id: 'onboarding', title: 'Ardentax onboarding guide', file: '2.Ardentax Onboarding Guide.mp4', group: 'Getting started', duration: 'Video', generatedPoster: true, description: 'Learn the onboarding steps for your Ardentax account.' },
  { id: 'numbered-dashboard', title: 'Dashboard overview', file: '3.Dashboard Over View.mp4', group: 'Getting started', duration: 'Video', generatedPoster: true, description: 'Get an overview of the Ardentax dashboard.' },
  { id: 'numbered-product', title: 'Ardentax product video', file: '4.Ardentax Product video.mp4', group: 'Getting started', duration: 'Video', generatedPoster: true, description: 'A walkthrough introducing the Ardentax product.' },
  { id: 'bulk-services', title: 'Bulk upload products or services', file: '5.How to bulk upload products or services.mp4', group: 'Products', duration: 'Video', generatedPoster: true, description: 'Learn how to upload products or services in bulk.' },
  { id: 'numbered-customer', title: 'Create a new customer', file: '6.Create-new-customer.mp4', group: 'Sales & invoicing', duration: 'Video', generatedPoster: true, description: 'Add a customer to your Ardentax account.' },
  { id: 'bulk-customers', title: 'Bulk upload customers', file: '7.How to bulk upload customers.mp4', group: 'Sales & invoicing', duration: 'Video', generatedPoster: true, description: 'Import multiple customers in one upload.' },
  { id: 'numbered-invoices', title: 'Create invoices', file: '8.How to create invoices.mp4', group: 'Sales & invoicing', duration: 'Video', generatedPoster: true, description: 'Create and manage invoices in Ardentax.' },
  { id: 'numbered-bulk-invoices', title: 'Bulk upload invoices', file: '9.How to bulk upload invoices.mp4', group: 'Sales & invoicing', duration: 'Video', generatedPoster: true, description: 'Import multiple sales invoices at once.' },
  { id: 'numbered-bills', title: 'Create purchase bills', file: '10.How to create purchase bills.mp4', group: 'Purchases', duration: 'Video', generatedPoster: true, description: 'Record purchase bills in Ardentax.' },
  { id: 'numbered-bulk-purchases', title: 'Bulk upload purchase invoices', file: '11.How to bulk upload purchase invoices.mp4', group: 'Purchases', duration: 'Video', generatedPoster: true, description: 'Import purchase invoices in one upload.' },
  { id: 'numbered-suppliers', title: 'Add suppliers', file: '12.How to add suppliers.mp4', group: 'Purchases', duration: 'Video', generatedPoster: true, description: 'Add supplier details to your account.' },
  { id: 'bulk-suppliers', title: 'Bulk upload suppliers', file: '13.How to bulk upload suppliers.mp4', group: 'Purchases', duration: 'Video', generatedPoster: true, description: 'Import multiple suppliers in one upload.' },
  { id: 'numbered-credit', title: 'Prepare credit notes', file: '14.How to prepare Credit notes.mp4', group: 'Sales & invoicing', duration: 'Video', generatedPoster: true, description: 'Create credit notes to adjust invoices.' },
  { id: 'bulk-credit', title: 'Bulk upload credit notes', file: '15.How to Bulk upload Credit Notes.mp4', group: 'Sales & invoicing', duration: 'Video', generatedPoster: true, description: 'Upload multiple credit notes together.' },
  { id: 'numbered-proforma', title: 'Prepare proforma invoices', file: '16.How to prepare proforma invoices.mp4', group: 'Sales & invoicing', duration: 'Video', generatedPoster: true, description: 'Prepare a proforma invoice in Ardentax.' },
  { id: 'bulk-overview', title: 'Bulk upload overview', file: '17.Bulk Upload Overview.mp4', group: 'Reports & data', duration: 'Video', generatedPoster: true, description: 'Get an overview of the bulk upload workflow.' },
  { id: 'self-billed-credit', title: 'Create a self-billed credit note', file: '18.How to create Self Billed Credit Note.mp4', group: 'Sales & invoicing', duration: 'Video', generatedPoster: true, description: 'Create a self-billed credit note.' },
  { id: 'bulk-self-billed-credit', title: 'Bulk upload self-billed credit notes', file: '19.How to Bulk Upload Self Billed Credit Notes.mp4', group: 'Sales & invoicing', duration: 'Video', generatedPoster: true, description: 'Upload multiple self-billed credit notes.' },
  { id: 'register-overview', title: 'Sales and purchase register overview', file: '20.Sales and Purchase Register Overview.mp4', group: 'Reports & data', duration: 'Video', generatedPoster: true, description: 'Review the sales and purchase registers.' },
  { id: 'numbered-reports', title: 'Generate reports', file: '21.How to generate reports.mp4', group: 'Reports & data', duration: 'Video', generatedPoster: true, description: 'Generate and export business reports.' },
  { id: 'vat-report', title: 'Generate a VAT report', file: '22.How to generate VAT report.mp4', group: 'Reports & data', duration: 'Video', generatedPoster: true, description: 'Create a VAT report in Ardentax.' },
  { id: 'settings-overview', title: 'Ardentax settings overview', file: '23.Settings Overview for Ardentax.mp4', group: 'Getting started', duration: 'Video', generatedPoster: true, description: 'Explore the settings available in Ardentax.' },
]
const categories = ['All videos', 'Getting started', 'Sales & invoicing', 'Purchases', 'Products', 'Reports & data']
const STORAGE_KEY = 'ardentax-watch-progress-v1'
const THEME_KEY = 'ardentax-theme'
const videoUrl = (item) => `/${item.file.split('/').map(encodeURIComponent).join('/')}`
const posterUrl = (item) => { const name = item.file.split('/').at(-1).replace(/\.mp4$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); return `/thumbnails/${encodeURIComponent(name)}.${item.generatedPoster ? 'svg' : 'jpg'}` }
const readProgress = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') } catch { return {} } }
const IconButton = ({ label, onClick, children, className = '' }) => <button type="button" aria-label={label} title={label} onClick={onClick} className={`icon-button ${className}`}>{children}</button>

function App() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All videos')
  const [sort, setSort] = useState('Recommended')
  const [current, setCurrent] = useState(null)
  const [progress, setProgress] = useState(readProgress)
  const [mobileNav, setMobileNav] = useState(false)
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem(THEME_KEY) || 'light' } catch { return 'light' }
  })
  const [showCompleted, setShowCompleted] = useState(false)
  const [copied, setCopied] = useState(false)
  const searchRef = useRef(null)
  const playerRef = useRef(null)
  const [watchTime, setWatchTime] = useState(0)

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)) }, [progress])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem(THEME_KEY, theme) } catch {}
  }, [theme])
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) { e.preventDefault(); searchRef.current?.focus() }
      if (e.key === 'Escape') { setCurrent(null); setMobileNav(false) }
      if (current && e.code === 'Space' && !['INPUT', 'TEXTAREA', 'BUTTON'].includes(document.activeElement?.tagName)) { e.preventDefault(); playerRef.current?.paused ? playerRef.current.play() : playerRef.current?.pause() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current])
  useEffect(() => { if (current) { setWatchTime(0); document.body.style.overflow = 'hidden' } else document.body.style.overflow = ''; return () => { document.body.style.overflow = '' } }, [current])

  const filtered = useMemo(() => {
    let list = videos.filter(v => activeCategory === 'All videos' || v.group === activeCategory)
    if (showCompleted) list = list.filter(v => progress[v.id]?.done)
    if (query.trim()) { const q = query.trim().toLowerCase(); list = list.filter(v => `${v.title} ${v.group} ${v.description}`.toLowerCase().includes(q)) }
    if (sort === 'A–Z') list = [...list].sort((a,b) => a.title.localeCompare(b.title))
    else if (sort === 'Recently watched') list = [...list].sort((a,b) => (progress[b.id]?.updated || 0) - (progress[a.id]?.updated || 0))
    return list
  }, [query, activeCategory, sort, showCompleted, progress])
  const watchedCount = Object.values(progress).filter(x => x.done).length
  const resume = useMemo(() => videos.filter(v => progress[v.id]?.time > 5 && !progress[v.id]?.done).sort((a,b) => progress[b.id].updated - progress[a.id].updated).slice(0,1)[0], [progress])
  const saveProgress = useCallback((id, time, duration) => setProgress(prev => ({ ...prev, [id]: { time, done: duration > 0 && time / duration > .92, updated: Date.now() } })), [])
  const openVideo = (item) => { setCurrent(item); setWatchTime(progress[item.id]?.time || 0) }
  const formatTime = (seconds = 0) => { if (!Number.isFinite(seconds) || seconds < 0) return '0:00'; const m = Math.floor(seconds / 60), s = Math.floor(seconds % 60); return `${m}:${String(s).padStart(2, '0')}` }
  const getPercentage = (item) => { const p = progress[item.id]; return p?.done ? 100 : p?.time && p?.duration ? Math.round(p.time / p.duration * 100) : p?.time ? Math.min(95, Math.round(p.time / 600 * 100)) : 0 }
  const shareVideo = async (item) => { const url = new URL(window.location.href); url.searchParams.set('watch', item.id); try { await navigator.clipboard.writeText(url.toString()); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { window.prompt('Copy this link to share the tutorial', url.toString()) } }

  useEffect(() => { const id = new URLSearchParams(location.search).get('watch'); const match = videos.find(v => v.id === id); if (match) setCurrent(match) }, [])
  const pickVideo = (item) => { openVideo(item); const url = new URL(window.location.href); url.searchParams.set('watch', item.id); window.history.replaceState({}, '', url) }
  const closeVideo = () => { setCurrent(null); const url = new URL(window.location.href); url.searchParams.delete('watch'); window.history.replaceState({}, '', url) }
  const playNext = (direction = 1) => { if (!current) return; const index = videos.findIndex(v => v.id === current.id); pickVideo(videos[(index + direction + videos.length) % videos.length]) }

  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#top" aria-label="Ardentax Learning Centre home"><img className="brand-logo" src={logo} alt="Ardentax IT Solutions"/><span className="brand-divider"/><span className="brand-section">Learning centre</span></a><div className="topbar-actions"><nav className={`top-links ${mobileNav ? 'nav-open' : ''}`}><a className="nav-docs" href="https://docs.ae.ardentaxit.tax/docs/2026-05-07/flow/businesses" target="_blank" rel="noreferrer" onClick={() => setMobileNav(false)}>Documentation <ExternalLink size={13}/></a><a href="https://www.ardentaxit.tax/" target="_blank" rel="noreferrer">About Ardentax <ExternalLink size={13}/></a></nav><button type="button" className="theme-toggle" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} onClick={() => setTheme(value => value === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}</button></div><button className="mobile-menu" aria-label="Toggle menu" onClick={() => setMobileNav(x => !x)}>{mobileNav ? <X size={19}/> : <Menu size={19}/>}</button></header>
    <main id="top">
      <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/> YOUR ARDENTAX FIELD GUIDE</div><h1>Make work flow.<br/><span>One short video at a time.</span></h1><p>Simple, step-by-step guides to help you get more from Ardentax. Find what you need, press play, and pick up right where you left off.</p><div className="hero-stats"><span><span className="stat-num">{videos.length.toString().padStart(2,'0')}</span> practical guides</span><i/><span><span className="stat-num">{watchedCount.toString().padStart(2,'0')}</span> completed</span></div></div><div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-card art-back"><span className="art-back-line"/><span className="art-back-line short"/><span className="art-mini-bar"/></div><div className="art-card art-front"><div className="art-window"><span/><span/><span/></div><div className="art-chart"><i/><i/><i/><i/><i/><i/><i/></div><div className="art-play"><Play size={17} fill="currentColor"/></div></div><div className="art-note"><span className="art-note-icon"><Check size={13}/></span><span><b>One step at a time</b><small>Progress saved as you watch</small></span></div><span className="art-sparkle"><Sparkles size={17}/></span></div></section>
      <section className="resume-strip" aria-label="Continue watching"><div className="resume-left"><span className="resume-icon"><Play size={15} fill="currentColor"/></span><span><span className="resume-label">PICK UP WHERE YOU LEFT OFF</span><b>{resume ? resume.title : 'Your next useful tip is one click away.'}</b></span></div><div className="resume-right">{resume ? <><span>{formatTime(progress[resume.id]?.time)} watched</span><button onClick={() => pickVideo(resume)}>Continue <ArrowRight size={14}/></button></> : <button className="browse-link" onClick={() => document.getElementById('library')?.scrollIntoView({ behavior: 'smooth' })}>Browse the guides <ArrowRight size={14}/></button>}</div></section>
      <section id="library" className="library"><div className="library-heading"><div><span className="section-kicker">THE VIDEO LIBRARY</span><h2>What would you like to do?</h2><p>Choose a guide and get straight to the point.</p></div><div className="library-total"><span>{filtered.length.toString().padStart(2,'0')}</span> {showCompleted ? 'completed guides' : 'guides'}</div></div>
        <div className="toolbar"><div className="search-wrap"><Search size={18}/><input ref={searchRef} value={query} onChange={e => setQuery(e.target.value)} placeholder="Search a task, like ‘create an invoice’" aria-label="Search tutorials"/><kbd>/</kbd>{query && <button aria-label="Clear search" className="clear-search" onClick={() => setQuery('')}><X size={15}/></button>}</div><div className="toolbar-actions"><button className={`completed-toggle ${showCompleted ? 'is-active' : ''}`} onClick={() => setShowCompleted(x => !x)}><CheckCircle2 size={15}/><span>Completed</span><span className="completed-count">{watchedCount}</span></button><label className="sort-control"><ArrowDownWideNarrow size={15}/><select aria-label="Sort videos" value={sort} onChange={e => setSort(e.target.value)}><option>Recommended</option><option>A–Z</option><option>Recently watched</option></select><ChevronDown size={13}/></label></div></div>
        <div className="category-row" role="tablist" aria-label="Tutorial categories">{categories.map((c,i) => <button role="tab" aria-selected={activeCategory === c} key={c} className={`category-tab ${activeCategory === c ? 'selected' : ''}`} onClick={() => setActiveCategory(c)}>{i === 0 && <ListVideo size={14}/>} {c}<span className="tab-count">{c === 'All videos' ? videos.length : videos.filter(v => v.group === c).length}</span></button>)}</div>
        {filtered.length ? <div className="video-grid">{filtered.map((item,index) => { const pct = getPercentage(item); return <article className="video-card" key={item.id} style={{'--card-order': index}}><button className="card-thumb" onClick={() => pickVideo(item)} aria-label={`Play ${item.title}`}><div className={`thumb-scene scene-${item.id}`}><span className="thumb-window"><span className="thumb-topbar"><i/><i/><i/></span><span className="thumb-sidebar"/><span className="thumb-sheet"><i/><i/><i/><i/><i/><i/></span>{item.id.includes('bulk') ? <span className="thumb-upload">?</span> : item.group === 'Purchases' ? <span className="thumb-receipt">?</span> : item.id.includes('report') ? <span className="thumb-graph"><i/><i/><i/><i/><i/></span> : <span className="thumb-doc">{item.group === 'Sales & invoicing' ? 'INV' : item.group === 'Getting started' ? 'HELLO' : 'ITEM'}<i/><i/><i/></span>}</span></div><img className="video-poster" src={posterUrl(item)} alt="" loading="lazy" decoding="async" onError={e => { e.currentTarget.style.display = 'none' }}/><span className="thumb-play"><Play size={16} fill="currentColor"/></span>{pct > 0 && <span className="thumb-progress" style={{'--progress': `${pct}%`}}/>}<span className="thumb-duration">{pct === 100 ? <><Check size={12}/> DONE</> : item.duration}</span></button><div className="card-info"><div className="card-meta"><span className="card-category">{item.group}</span>{pct > 0 && pct < 100 && <span className="card-progress-label">{pct}% watched</span>}</div><button className="card-title" onClick={() => pickVideo(item)}>{item.title}<ArrowRight className="title-arrow" size={15}/></button><p className="card-description">{item.description}</p></div></article> })}</div> : <div className="empty-state"><span className="empty-icon"><Search size={22}/></span><h3>No guides found</h3><p>Try another search, or choose a different category.</p><button onClick={() => {setQuery('');setActiveCategory('All videos');setShowCompleted(false)}}>Show all videos <ArrowRight size={14}/></button></div>}
      </section>
      <section className="help-banner"><div className="help-art"><Mail size={21}/></div><div className="help-copy"><span className="section-kicker">NEED A HAND?</span><h3>Stuck on something specific?</h3><p>Our team is only an email away. Tell us what you’re working on and we’ll point you in the right direction.</p></div><a href="mailto:info@ardentaxit.tax?subject=Help%20with%20Ardentax">Get in touch <ArrowRight size={15}/></a></section>
    </main><footer><a className="footer-brand" href="#top"><img className="footer-logo" src={logo} alt="Ardentax IT Solutions"/></a><span>Made to make the work a little easier.</span><a href="https://www.ardentaxit.tax/" target="_blank" rel="noreferrer">ardentaxit.tax <ExternalLink size={12}/></a></footer>
    {current && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) closeVideo() }}><section className="player-modal" role="dialog" aria-modal="true" aria-label={current.title}><header className="player-header"><div className="player-header-left"><IconButton label="Close player" onClick={closeVideo}><ArrowLeft size={18}/></IconButton><span className="player-title-wrap"><span className="player-category">{current.group}</span><strong>{current.title}</strong></span></div><div className="player-header-actions"><button className="share-button" onClick={() => shareVideo(current)}><Share2 size={14}/>{copied ? 'Link copied' : 'Share guide'}</button><IconButton label="Close player" onClick={closeVideo}><X size={19}/></IconButton></div></header><div className="player-stage"><video key={current.id} ref={playerRef} src={videoUrl(current)} controls autoPlay playsInline preload="metadata" onTimeUpdate={e => { const v = e.currentTarget; saveProgress(current.id,v.currentTime,v.duration); setWatchTime(v.currentTime) }} onLoadedMetadata={e => { const v = e.currentTarget; if (progress[current.id]?.time > 5 && !progress[current.id]?.done) v.currentTime = progress[current.id].time }} onEnded={() => saveProgress(current.id, 100, 100)} onError={() => setWatchTime(-1)}><track kind="captions" /></video>{watchTime < 0 && <div className="player-error"><Film size={22}/><p>This video couldn’t be loaded.</p><small>Check your connection and try again.</small></div>}</div><div className="player-footer"><p>{current.description}</p><div className="player-footer-actions"><button onClick={() => playerRef.current && (playerRef.current.currentTime = Math.max(0, playerRef.current.currentTime - 10))}><SkipBack size={15}/> 10 sec</button><button onClick={() => playNext(1)}>Next guide <SkipForward size={15}/></button></div></div></section></div>}
  </div>
}
export default App
