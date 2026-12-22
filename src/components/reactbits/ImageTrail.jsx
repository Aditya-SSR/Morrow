'use client';

import { useEffect, useMemo, useRef } from 'react';
import { gsap } from 'gsap';

const lerp = (a, b, n) => (1 - n) * a + n * b;

const toCssLength = value => (typeof value === 'number' ? `${value}px` : value);

const VARIANT_PRESETS = {
  1: { appearScale: 1, exitScale: 0.2, lifetime: 0.4, zoom: 1, flash: 0, drift: 0, rotation: 0, sizeVariance: 0, alignToMotion: false, stack: 0, tilt: 0 },
  2: { appearScale: 0.4, exitScale: 0.2, lifetime: 0.45, zoom: 1.35, flash: 0, drift: 0, rotation: 0, sizeVariance: 0, alignToMotion: false, stack: 0, tilt: 0 },
  3: { appearScale: 0.85, exitScale: 0.2, lifetime: 0.4, zoom: 1, flash: 0, drift: 0.8, rotation: 0, sizeVariance: 0, alignToMotion: false, stack: 0, tilt: 0 },
  4: { appearScale: 0.9, exitScale: 0.25, lifetime: 0.45, zoom: 1, flash: 0, drift: 1, rotation: 10, sizeVariance: 0, alignToMotion: false, stack: 0, tilt: 0 },
  5: { appearScale: 0.9, exitScale: 0.2, lifetime: 0.45, zoom: 1.08, flash: 0, drift: 0.7, rotation: 20, sizeVariance: 0.16, alignToMotion: false, stack: 0, tilt: 0 },
  6: { appearScale: 0.85, exitScale: 0.2, lifetime: 0.4, zoom: 1, flash: 0.2, drift: 0, rotation: 12, sizeVariance: 0.35, alignToMotion: false, stack: 0, tilt: 0 },
  7: { appearScale: 0.9, exitScale: 0.3, lifetime: 0.4, zoom: 1, flash: 0, drift: 0, rotation: 14, sizeVariance: 0, alignToMotion: false, stack: 5, tilt: 0 },
  8: { appearScale: 0.85, exitScale: 0.2, lifetime: 0.45, zoom: 1, flash: 0, drift: 0, rotation: 0, sizeVariance: 0, alignToMotion: true, stack: 0, tilt: 16 }
};

const createTrail = (container, config) => {
  const images = Array.from(container.querySelectorAll('[data-trail-image]')).map(el => ({
    el,
    inner: el.firstElementChild
  }));
  const total = images.length;
  const query = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const mouse = { x: 0, y: 0 };
  const last = { x: 0, y: 0 };
  const cache = { x: 0, y: 0 };
  const visible = [];
  let started = false;
  let raf = 0;
  let index = -1;
  let zIndex = 1;
  let active = 0;
  let lastAngle = 0;
  let destroyed = false;

  const settle = () => {
    if (destroyed) return;
    active = Math.max(0, active - 1);
    if (!active && !visible.length) zIndex = 1;
  };

  const retire = img => {
    const cfg = config.current;
    gsap.to(img.el, {
      duration: 0.4,
      ease: 'power4.out',
      opacity: 0,
      scale: cfg.exitScale,
      onComplete: () => {
        if (!destroyed && !active && !visible.length) zIndex = 1;
      }
    });
  };

  const spawn = () => {
    const cfg = config.current;
    if (!total || destroyed) return;
    index = (index + 1) % total;
    const img = images[index];
    const width = img.el.offsetWidth;
    const height = img.el.offsetHeight;
    const dx = mouse.x - last.x;
    const dy = mouse.y - last.y;
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    let fromAngle = gsap.utils.random(-cfg.rotation, cfg.rotation);
    let toAngle = fromAngle * 0.4;
    if (cfg.alignToMotion) {
      fromAngle = lastAngle;
      toAngle = angle;
      while (toAngle - fromAngle > 180) toAngle -= 360;
      while (toAngle - fromAngle < -180) toAngle += 360;
      lastAngle = toAngle;
    }
    const scale = 1 + gsap.utils.random(-0.5, 0.6) * cfg.sizeVariance;
    const box = container.getBoundingClientRect();
    const tiltX = box.height ? -((mouse.y - box.height / 2) / (box.height / 2)) * cfg.tilt : 0;
    const tiltY = box.width ? ((mouse.x - box.width / 2) / (box.width / 2)) * cfg.tilt : 0;
    const drift = cfg.drift > 0;
    const slide = drift ? 0.6 * cfg.drift : 0;

    ++zIndex;
    ++active;
    gsap.killTweensOf(img.el);
    if (img.inner) gsap.killTweensOf(img.inner);
    const visibleIndex = visible.indexOf(img);
    if (visibleIndex >= 0) visible.splice(visibleIndex, 1);

    const timeline = gsap.timeline({ onComplete: settle });
    timeline.fromTo(
      img.el,
      {
        opacity: 1,
        scale: cfg.appearScale * scale,
        zIndex,
        x: cache.x - width / 2,
        y: cache.y - height / 2,
        rotation: fromAngle,
        rotationX: tiltX * 0.5,
        rotationY: tiltY * 0.5
      },
      {
        duration: drift ? 0.9 : 0.4,
        ease: drift ? 'power2.out' : 'power1.out',
        scale,
        x: mouse.x - width / 2 + dx * slide,
        y: mouse.y - height / 2 + dy * slide,
        rotation: toAngle,
        rotationX: tiltX,
        rotationY: tiltY
      },
      0
    );
    if (img.inner && (cfg.zoom !== 1 || cfg.flash > 0)) {
      timeline.fromTo(
        img.inner,
        { scale: cfg.zoom, filter: `brightness(${1 + cfg.flash * 1.5})` },
        { duration: 0.5, ease: 'power1.out', scale: 1, filter: 'brightness(1)' },
        0
      );
    }

    if (cfg.stack > 0) {
      visible.push(img);
      const keep = Math.max(1, Math.min(Math.round(cfg.stack), total - 1));
      while (visible.length > keep) {
        const old = visible.shift();
        if (old) retire(old);
      }
      return;
    }

    timeline.to(
      img.el,
      {
        duration: 0.4,
        ease: drift ? 'expo.out' : 'power3.out',
        opacity: 0,
        scale: cfg.exitScale * scale
      },
      cfg.lifetime
    );
    if (drift) {
      timeline.to(
        img.el,
        {
          duration: 1.5,
          ease: 'power4.out',
          x: `+=${dx * cfg.drift * 1.2}`,
          y: `+=${dy * cfg.drift * 1.2}`
        },
        cfg.lifetime
      );
    }
  };

  const loop = () => {
    raf = 0;
    if (destroyed) return;
    const cfg = config.current;
    cache.x = lerp(cache.x, mouse.x, 0.1);
    cache.y = lerp(cache.y, mouse.y, 0.1);
    if (!query?.matches && Math.hypot(mouse.x - last.x, mouse.y - last.y) > cfg.threshold) {
      spawn();
      last.x = mouse.x;
      last.y = mouse.y;
    }
    if (Math.abs(cache.x - mouse.x) > 0.5 || Math.abs(cache.y - mouse.y) > 0.5) {
      raf = requestAnimationFrame(loop);
    }
  };

  const onMove = e => {
    const rect = container.getBoundingClientRect();
    const point = 'touches' in e ? e.touches[0] : e;
    if (!point) return;
    mouse.x = point.clientX - rect.left;
    mouse.y = point.clientY - rect.top;
    if (!started) {
      started = true;
      cache.x = last.x = mouse.x;
      cache.y = last.y = mouse.y;
    }
    if (!raf) raf = requestAnimationFrame(loop);
  };

  const onLeave = () => {
    started = false;
  };

  container.addEventListener('mousemove', onMove);
  container.addEventListener('touchmove', onMove, { passive: true });
  container.addEventListener('mouseleave', onLeave);

  return () => {
    destroyed = true;
    if (raf) cancelAnimationFrame(raf);
    container.removeEventListener('mousemove', onMove);
    container.removeEventListener('touchmove', onMove);
    container.removeEventListener('mouseleave', onLeave);
    images.forEach(img => {
      gsap.killTweensOf(img.el);
      if (img.inner) gsap.killTweensOf(img.inner);
    });
  };
};

export default function ImageTrail({
  items = [],
  variant = 1,
  size = 180,
  aspectRatio = 1.15,
  radius = 12,
  threshold = 80,
  lifetime,
  appearScale,
  zoom,
  flash,
  exitScale,
  drift,
  rotation,
  sizeVariance,
  alignToMotion,
  stack,
  tilt,
  className = '',
  style
}) {
  const containerRef = useRef(null);
  const preset = VARIANT_PRESETS[variant] || VARIANT_PRESETS[1];

  const resolvedConfig = {
    threshold,
    lifetime: lifetime ?? preset.lifetime,
    appearScale: appearScale ?? preset.appearScale,
    zoom: zoom ?? preset.zoom,
    flash: flash ?? preset.flash,
    exitScale: exitScale ?? preset.exitScale,
    drift: drift ?? preset.drift,
    rotation: rotation ?? preset.rotation,
    sizeVariance: sizeVariance ?? preset.sizeVariance,
    alignToMotion: alignToMotion ?? preset.alignToMotion,
    stack: stack ?? preset.stack,
    tilt: tilt ?? preset.tilt
  };

  const config = useRef(resolvedConfig);

  useEffect(() => {
    config.current = resolvedConfig;
  });

  const normalizedUrls = useMemo(
    () =>
      items
        .map(item => (typeof item === 'string' ? item : item?.img || item?.src || item?.image || item?.url || ''))
        .filter(Boolean),
    [items]
  );

  const urlsKey = normalizedUrls.join('\u0000');

  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current) return undefined;
    return createTrail(containerRef.current, config);
  }, [urlsKey]);

  return (
    <div
      className={`relative z-[10] h-full w-full overflow-hidden rounded-2xl bg-transparent ${className}`.trim()}
      ref={containerRef}
      style={{
        '--trail-size': toCssLength(size),
        '--trail-aspect': String(aspectRatio),
        '--trail-radius': toCssLength(radius),
        perspective: resolvedConfig.tilt ? '1000px' : undefined,
        ...style
      }}
    >
      {normalizedUrls.map((url, i) => (
        <div
          className="pointer-events-none absolute left-0 top-0 aspect-[var(--trail-aspect)] w-[var(--trail-size)] overflow-hidden rounded-[var(--trail-radius)] bg-[#f7f7f5] opacity-0 ring-1 ring-black/[0.08] shadow-[0_14px_34px_-14px_rgba(17,17,16,0.18)] [will-change:transform,filter]"
          data-trail-image=""
          key={`${url}-${i}`}
        >
          <div
            className="absolute left-[-10px] top-[-10px] h-[calc(100%+20px)] w-[calc(100%+20px)] bg-cover bg-center"
            style={{ backgroundImage: `url(${url})` }}
          />
        </div>
      ))}
    </div>
  );
}
