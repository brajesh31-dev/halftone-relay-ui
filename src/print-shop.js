/* Halftone Relay UI | Copyright (c) 2026 Brajesh Kumar | MIT */
import { clamp } from './logic.js';

export function impressionFraction(value, min, max) {
  return max > min ? clamp((value - min) / (max - min), 0, 1) : 0;
}

export function brayerPose(fraction, previous = fraction) {
  const p = clamp(fraction, 0, 1);
  const delta = p - clamp(previous, 0, 1);
  return {
    p, position: 12 + p * 76, turn: (p - .5) * 1120,
    tilt: (p - .5) * 18 + clamp(delta * 78, -12, 12),
    spread: 12 + Math.abs(delta) * 19,
  };
}

export function contactPressure(y, height, pen = 0) {
  return clamp(pen > .01 ? pen : .25 + (.75 * clamp(y / Math.max(1, height), 0, 1)), .12, 1);
}

function make(tag, cls, text) {
  const out = document.createElement(tag);
  if (cls) out.className = cls;
  if (text != null) out.textContent = text;
  return out;
}
function group(parent, cls, text, tag = 'div') {
  const out = make(tag, cls, text); parent.append(out); return out;
}
function pressFeedback(scene, controls, signal) {
  let pointer = null, active = null, top = 0, height = 1;
  const paint = (p) => scene.style.setProperty('--press-force', String(p));
  function clear() { pointer = null; active = null; paint(0); }
  for (const control of controls) {
    const bind = (type, cb) => control.addEventListener(type, cb, { signal });
    bind('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0 || control.matches('[aria-disabled="true"],:disabled')) return;
      const rect = control.getBoundingClientRect();
      top = rect.top; height = rect.height;
      pointer = e.pointerId; active = control;
      paint(contactPressure(e.clientY - top, height, e.pointerType === 'pen' ? e.pressure : 0));
    });
    bind('pointermove', e => {
      if (active === control && e.pointerId === pointer)
        paint(contactPressure(e.clientY - top, height, e.pointerType === 'pen' ? e.pressure : 0));
    });
    for (const event of ['pointerup','pointerleave','pointercancel','lostpointercapture']) {
      bind(event, e => { if (e.pointerId === pointer) clear(); });
    }
    bind('keydown', e => {
      if (e.key === 'Escape') clear();
      if ((e.key === ' ' || e.key === 'Enter') && !control.matches('[aria-disabled="true"],:disabled')) paint(.75);
    });
    bind('keyup', e => { if (e.key === ' ' || e.key === 'Enter') clear(); });
    bind('blur', clear);
  }
}

export function mountPrintShop(host, kind, controls, signal, labels = []) {
  if (!host.hasAttribute('data-print-shop')) return null;
  const scene = make('div', 'relay-shop relay-shop-' + kind);
  scene.setAttribute('aria-hidden', 'true');
  const serial = group(scene, 'rs-header', {
    signal: '01  /  IMPRESSION PRESS', counter: '02  /  NUMBERING CHASE',
    tabs: '03  /  REGISTER BED', copy: '05  /  LABEL FEED', split: '06  /  BRAYER BED',
  }[kind]);
  serial.append(make('i', 'rs-status-lamp'));
  const stage = group(scene, 'rs-stage');
  const floor = group(stage, 'rs-floor');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const effects = new Map();
  function animate(node, frames, timing) {
    effects.get(node)?.cancel();
    effects.delete(node);
    if (motion.matches || !node.animate) return;
    const effect = node.animate(frames, timing);
    effects.set(node, effect);
    effect.onfinish = effect.oncancel = () => { if (effects.get(node) === effect) effects.delete(node); };
  }
  signal.addEventListener('abort', () => {
    for (const effect of effects.values()) effect.cancel();
    effects.clear();
    scene.remove();
  }, { once: true });
  motion.addEventListener('change', () => {
    if (motion.matches) for (const effect of effects.values()) effect.cancel();
  }, { signal });
  host.prepend(scene);
  pressFeedback(scene, controls, signal);
  const reg = group(floor, 'rs-registration');
  reg.append(make('i'), make('i'),make('i'),make('i'));
  const caption = group(scene, 'rs-caption');
  function setState(text) { caption.textContent = text; }
  if (kind === 'signal') {
    group(stage, 'rs-press-frame');
    const drum = group(stage, 'rs-drum');
    group(drum, 'rs-drum-axle');
    const arm = group(stage, 'rs-arm');
    group(arm, 'rs-knob');
    const paper = group(stage, 'rs-paper', 'LIVE');
    const sheen = group(paper, 'rs-sheen');
    function signalState(on, action = false) {
      scene.toggleAttribute('data-on', on);
      setState(on ? 'INK TRANSFER COMPLETE' : 'PLATE LIFTED / NO INK');
      if (action && on) animate(sheen, [
        { opacity: 0, transform: 'translateX(-90%) skew(-20deg)' },
        { opacity: .48, offset: .34 },
        { opacity: 0, transform: 'translateX(95%) skew(-20deg)' },
      ], { duration: 640, easing: 'cubic-bezier(.18,.67,.35,1)' });
    }
    return { signal: signalState };
  }
  if (kind === 'counter') {
    const gear = group(stage, 'rs-gear');
    const carriage = group(stage, 'rs-carriage');
    const slugs = Array.from({length: 5}, (_, i) => group(carriage, i === 2 ? 'rs-type main' : 'rs-type', '000', 'span'));
    const paper = group(stage, 'rs-proof');
    const history = group(stage, 'rs-run-meter');
    let last = null, teeth = 0;
    return { count(value, min, max) {
      const change = last == null ? 0 : Math.sign(value - last);
      teeth += change * 48;
      gear.style.setProperty('--gear-deg', teeth + 'deg');
      history.style.setProperty('--run-pct', (impressionFraction(value, min, max) * 100) + '%');
      slugs.forEach((slug,i) => {
        const n = value + i - 2;
        slug.textContent = n < min || n > max ? '·' : String(n).padStart(2,'0');
      });
      paper.textContent = String(value).padStart(2,'0');
      if (change) {
        animate(carriage, [
          { transform: 'translateX(' + (change * 19) + 'px) translateY(-3px)' },
          { transform: 'translateX(' + (-change * 4) + 'px) translateY(1px)', offset: .59 },
          { transform: 'none' },
        ], { duration: 360, easing: 'cubic-bezier(.18,.68,.33,1)' });
        animate(paper, [
          { opacity: .25, transform: 'scale(1.13) rotate(-5deg)' },
          { opacity: 1, transform: 'scale(.97) rotate(-7deg)', offset: .49 },
          { opacity: 1, transform: 'none' },
        ], { duration: 420, delay: 137, fill: 'backwards', easing: 'ease-out' });
      }
      setState(`${value} IMPRESSIONS / ${max} LIMIT`);
      last = value;
    } };
  }
  if (kind === 'tabs') {
    const rack = group(stage, 'rs-rack');
    const plates = labels.map((name,i) => {
      const plate = group(rack,'rs-tab-plate');
      plate.dataset.pattern = String(i % 3);
      group(plate, 'rs-plate-art');
      group(plate, 'rs-plate-name', name);
      return plate;
    });
    let last = null;
    return { tab(index) {
      const plate = plates[index];
      if (!plate) return;
      const outgoing = last == null ? null : plates[last];
      if (index === last) return;
      const direction = last == null || index > last ? 1 : -1;
      plates.forEach((node,i) => { node.toggleAttribute('data-current', i === index); });
      if (outgoing) {
        animate(outgoing, [
          { visibility: 'visible', opacity: 1, transform: 'translateX(0) rotateY(0)' },
          { visibility: 'visible', opacity: 0, transform: 'translateX(' + (-direction * 55) + '%) rotateY(' + (direction * 28) + 'deg)' },
        ], { duration: 230, easing: 'ease-in' });
        animate(plate, [
          { opacity: 0, transform: 'translateX(' + (direction * 62) + '%) rotateY(' + (-direction * 36) + 'deg) translateY(-6px)' },
          { opacity: 1, transform: 'translateX(' + (-direction * 4) + '%) rotateY(5deg)', offset: .72 },
          { opacity: 1, transform: 'none' },
        ], { duration: 470, easing: 'cubic-bezier(.22,.71,.27,1)' });
      }
      setState('PLATE ' + String(index + 1).padStart(2,'0') + ' / REGISTERED');
      last = index;
    } };
  }
  if (kind === 'copy') {
    const roller = group(stage,'rs-feed-roller');
    const label = group(stage,'rs-label');
    group(label,'rs-label-title','PULL / PROOF');
    const value = group(label,'rs-label-value');
    group(label,'rs-bars');
    setState('WAITING FOR STOCK');
    return { copy(state, text) {
      scene.dataset.feed = state;
      if (state === 'success') {
        value.textContent = text;
        animate(roller, [{ backgroundPositionY:'0' },{ backgroundPositionY:'42px' }],
          { duration: 700, easing:'cubic-bezier(.14,.62,.27,1)' });
        animate(label, [
          { transform:'translateY(-48px) rotate(0deg)', opacity:0 },
          { opacity:1, transform:'translateY(0) rotate(0deg)',offset:.65 },
          { transform:'translateY(4px) rotate(-2deg)' },
          { transform:'none' },
        ], { duration: 705, easing:'cubic-bezier(.14,.62,.27,1)' });
      } else {
        effects.get(label)?.cancel(); effects.get(roller)?.cancel();
      }
      setState(state === 'success' ? 'LABEL FED / COPIED' :
        state === 'pending' ? 'FEEDING STOCK…' : 'MANUAL COPY / CHECK INPUT');
    } };
  }
  if (kind === 'split') {
    group(stage,'rs-ink-bed');
    const brayer = group(stage,'rs-brayer');
    const drum = group(brayer, 'rs-brayer-drum');
    let last = null;
    return { mix(percentage) {
      const value = percentage / 100;
      const pose = brayerPose(value, last ?? value);
      stage.style.setProperty('--ink-edge', percentage + '%');
      stage.style.setProperty('--ink-spread', pose.spread + '%');
      stage.style.setProperty('--brayer-x', pose.position + '%');
      brayer.style.setProperty('--brayer-tilt', ((pose.p - .5) * 18) + 'deg');
      drum.style.setProperty('--brayer-turn', (pose.turn / 12) + 'px');
      setState(percentage + '% VERMILION / ' + (100 - percentage) + '% GOLD');
      if (last !== null && Math.abs(value - last) > .004) animate(brayer, [
        { transform:'translateX(-50%) rotate(' + pose.tilt + 'deg)' },
        { transform:'translateX(-50%) rotate(' + ((pose.p - .5) * 18) + 'deg)' },
      ], { duration: 320, easing:'cubic-bezier(.15,.67,.23,1)' });
      last = value;
    } };
  }
  return null;
}
