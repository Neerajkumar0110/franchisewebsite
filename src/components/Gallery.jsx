import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SCREENSHOTS, shotSrc } from '../data/content';
import { Stagger, StaggerItem } from './ui';

const PRODUCT_TABS = ['All', 'CLC One', 'FranchiseX'];
const CATEGORY_TABS = ['All types', 'Website', 'Forms', 'Sign-in'];

function Lightbox({ list, index, onClose, onIndex }) {
  const reduce = useReducedMotion();
  const dialog = useRef(null);
  const closeBtn = useRef(null);
  const touch = useRef(null);
  const cur = list[index];
  const go = useCallback((d) => onIndex((index + d + list.length) % list.length), [index, list.length, onIndex]);

  useEffect(() => {
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab' && dialog.current) {
        // keep focus inside the dialog
        const f = dialog.current.querySelectorAll('button');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus && prevFocus.focus && prevFocus.focus();
    };
  }, [go, onClose]);

  // preload neighbours so next/previous is instant
  useEffect(() => {
    [1, -1].forEach((d) => {
      const n = list[(index + d + list.length) % list.length];
      const img = new Image();
      img.src = shotSrc(n.id);
    });
  }, [index, list]);

  return (
    <motion.div
      ref={dialog}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${cur.title} — screenshot ${index + 1} of ${list.length}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <button ref={closeBtn} type="button" className="lb-btn lb-close" onClick={onClose} aria-label="Close">
        <X size={20} aria-hidden="true" />
      </button>
      <div className="lb-stage">
        <button type="button" className="lb-btn" onClick={() => go(-1)} aria-label="Previous screenshot">
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={cur.id}
            src={shotSrc(cur.id)}
            alt={`${cur.product}: ${cur.title}`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22 }}
          />
        </AnimatePresence>
        <button type="button" className="lb-btn" onClick={() => go(1)} aria-label="Next screenshot">
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>
      <div className="lb-caption" aria-live="polite">
        <b>{cur.title}</b>
        <span>{cur.product} · {cur.where} · {index + 1} of {list.length}</span>
      </div>
      <div className="lb-mobile-nav">
        <button type="button" className="lb-btn" onClick={() => go(-1)} aria-label="Previous screenshot"><ChevronLeft size={22} aria-hidden="true" /></button>
        <button type="button" className="lb-btn" onClick={() => go(1)} aria-label="Next screenshot"><ChevronRight size={22} aria-hidden="true" /></button>
      </div>
    </motion.div>
  );
}

export function ShotCard({ shot, onOpen }) {
  return (
    <button type="button" className="shot hover-lift" onClick={onOpen} aria-label={`Open “${shot.title}” full size`}>
      <span className="zoom" style={{ display: 'block' }}>
        <img src={shotSrc(shot.id, true)} srcSet={`${shotSrc(shot.id, true)} 720w, ${shotSrc(shot.id)} 1440w`} sizes="(max-width: 800px) 100vw, 420px" alt="" loading="lazy" decoding="async" width="720" height="450" />
      </span>
      <span className="shot-meta">
        <span>
          <b>{shot.title}</b>
          <small>{shot.where}</small>
        </span>
        <span className={`pill ${shot.product === 'FranchiseX' ? 'teal' : 'blue'}`}>{shot.product}</span>
      </span>
    </button>
  );
}

export default function Gallery({ limit, showFilters = true }) {
  const [product, setProduct] = useState('All');
  const [category, setCategory] = useState('All types');
  const [open, setOpen] = useState(null);
  const list = useMemo(() => {
    const l = SCREENSHOTS.filter((s) => (product === 'All' || s.product === product) && (category === 'All types' || s.category === category));
    return limit ? l.slice(0, limit) : l;
  }, [product, category, limit]);
  const count = (p) => SCREENSHOTS.filter((s) => p === 'All' || s.product === p).length;

  return (
    <div className="stack gap-32">
      {showFilters && (
        <div className="stack gap-12 center">
          <div className="tabs" role="group" aria-label="Filter by product">
            {PRODUCT_TABS.map((p) => (
              <button key={p} type="button" className="tab" aria-pressed={product === p} aria-selected={product === p} onClick={() => setProduct(p)}>
                {p}<span>{count(p)}</span>
              </button>
            ))}
          </div>
          <div className="row gap-8" role="group" aria-label="Filter by screen type" style={{ justifyContent: 'center' }}>
            {CATEGORY_TABS.map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)} style={{ cursor: 'pointer', borderColor: category === c ? 'rgba(157,187,255,.6)' : undefined, color: category === c ? '#fff' : undefined, background: category === c ? 'rgba(91,140,255,.12)' : undefined }}>
                {c}
              </button>
            ))}
          </div>
        </div>
      )}
      {list.length === 0 ? (
        <p className="small" style={{ textAlign: 'center' }}>No screenshots match this filter yet.</p>
      ) : (
        <Stagger key={`${product}-${category}`} className="grid-auto ac-grid shots-grid" style={{ '--min': '340px', '--gap': '22px' }}>
          {list.map((s, i) => (
            <StaggerItem key={s.id}>
              <ShotCard shot={s} onOpen={() => setOpen(i)} />
            </StaggerItem>
          ))}
        </Stagger>
      )}
      <AnimatePresence>{open !== null && list[open] && <Lightbox list={list} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}</AnimatePresence>
    </div>
  );
}
