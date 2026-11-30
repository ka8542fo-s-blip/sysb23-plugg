import { forwardRef, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from "react";
import { clampView, fitRect, fitView, panBy, pinch, scaleLimits, viewCenter, viewFromCenter, zoomAt } from "../../lib/mapView.js";
import { BASE_DETAIL, BASE_DETAIL_AT, DETAIL, DETAIL_AT } from "../../lib/mapLayout.js";
import MapWorld from "./MapWorld.jsx";

// Kartans yta (Säkerhet): en ruta där världen (MapWorld) går att zooma och
// panorera. Mus: hjulet zoomar mot pekaren, dra för att panorera. Pekskärm:
// nyp och dra. Tangentbord (med fokus i kartan): piltangenter panorerar, +
// och − zoomar, 0 visar allt. Knapparna i verktygsraden styr via ref
// (fit, zoomBy, focusStation).
//
// Vyn { k, x, y } ligger i en ref och skrivs direkt till världens transform,
// så att en gest inte ritar om React-trädet. React får bara veta när nivån
// byts (detaljytorna visas från en viss skala) och, glest, vilken skala som
// gäller. Vyn sparas som mittpunkt en kvarts sekund efter sista rörelsen
// (`onViewChange`); null betyder "Visa allt".

const SAVE_DELAY = 250;
const DRAG_THRESHOLD = 5;
const EASE = "transform 340ms cubic-bezier(0.22, 0.61, 0.36, 1)";

const MapCanvas = forwardRef(function MapCanvas(
  { map, layout, savedView, onViewChange, onScale, thread, nist, selected, onConcept, children, className = "" },
  ref,
) {
  const viewportRef = useRef(null);
  const worldRef = useRef(null);
  const view = useRef(null);
  const size = useRef({ width: 0, height: 0 });
  // true så länge vyn är "Visa allt": då följer den med när ytan byter storlek.
  const fitted = useRef(!savedView);
  const saveTimer = useRef(null);
  const callbacks = useRef({ onViewChange, onScale });
  callbacks.current = { onViewChange, onScale };
  const [levels, setLevels] = useState({ detail: false, baseDetail: false });
  const [dragging, setDragging] = useState(false);

  const flushSave = useCallback(() => {
    clearTimeout(saveTimer.current);
    saveTimer.current = null;
    if (!view.current || !size.current.width) return;
    callbacks.current.onViewChange?.(fitted.current ? null : viewCenter(view.current, size.current));
  }, []);

  // Nivån följer skalan: detaljytorna visas från DETAIL_AT (grunden från
  // BASE_DETAIL_AT). Samma tillstånd tillbaka om inget ändras.
  const syncLevels = useCallback(() => {
    if (!view.current) return;
    const detail = view.current.k >= DETAIL_AT;
    const baseDetail = view.current.k >= BASE_DETAIL_AT;
    setLevels((prev) => (prev.detail === detail && prev.baseDetail === baseDetail ? prev : { detail, baseDetail }));
  }, []);
  const apply = useCallback(
    (next, animate = false) => {
      const world = worldRef.current;
      if (!world || !size.current.width) return;
      const clamped = clampView(next, size.current, layout.world);
      view.current = clamped;
      world.style.transition = animate ? EASE : "none";
      world.style.transform = `translate(${clamped.x}px, ${clamped.y}px) scale(${clamped.k})`;
      syncLevels();
      callbacks.current.onScale?.(clamped.k, fitted.current);
      clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(flushSave, SAVE_DELAY);
    },
    [layout.world, flushSave, syncLevels],
  );

  const limits = useCallback(() => scaleLimits(size.current, layout.world), [layout.world]);

  const fit = useCallback(
    (animate = true) => {
      fitted.current = true;
      apply(fitView(size.current, layout.world), animate);
    },
    [apply, layout.world],
  );

  const zoomBy = useCallback(
    (factor) => {
      if (!view.current) return;
      fitted.current = false;
      apply(zoomAt(view.current, { x: size.current.width / 2, y: size.current.height / 2 }, factor, limits()), true);
    },
    [apply, limits],
  );

  // Zooma in på en station så att begreppen går att läsa. `inset.right` är
  // bredden på en panel som ligger över kartans högra del.
  const focusStation = useCallback(
    (id, inset = {}) => {
      const rect = layout.rects[id];
      if (!rect) return;
      const area = { width: Math.max(200, size.current.width - (inset.right || 0)), height: size.current.height };
      const padded = { x: rect.x - 4, y: rect.y - 4, w: rect.w + 8, h: rect.h + 8 };
      const options =
        id === layout.base
          ? { minScale: BASE_DETAIL, maxScale: BASE_DETAIL * 1.2 }
          : // Hellre läsbar text och lite att dra i än hela stationen i liten stil.
            { minScale: DETAIL * 0.85, maxScale: DETAIL * 1.1 };
      fitted.current = false;
      apply(fitRect(area, padded, { padding: 10, ...options }), true);
    },
    [apply, layout],
  );

  // Flytta kartan åt vänster om en station ligger under panelen till höger.
  const revealStation = useCallback(
    (id, inset = {}) => {
      const rect = layout.rects[id];
      const current = view.current;
      if (!rect || !current) return;
      const left = rect.x * current.k + current.x;
      const right = (rect.x + rect.w) * current.k + current.x;
      const limit = size.current.width - (inset.right || 0) - 8;
      const shift = Math.min(right - limit, Math.max(0, left - 8));
      if (shift <= 0) return;
      fitted.current = false;
      apply(panBy(current, -shift, 0), true);
    },
    [apply, layout],
  );

  useImperativeHandle(ref, () => ({ fit, zoomBy, focusStation, revealStation }), [fit, zoomBy, focusStation, revealStation]);

  // Ytans storlek: första gången ställs den sparade vyn (eller "Visa allt")
  // in, sedan behåller vyn sin mittpunkt när ytan byter storlek.
  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;
    const measure = () => {
      const next = { width: viewport.clientWidth, height: viewport.clientHeight };
      if (!next.width || !next.height) return;
      const previous = size.current;
      if (previous.width === next.width && previous.height === next.height && view.current) return;
      const center = view.current && previous.width ? viewCenter(view.current, previous) : null;
      size.current = next;
      if (fitted.current) apply(fitView(next, layout.world));
      else apply(viewFromCenter(center ?? savedView, next) ?? fitView(next, layout.world));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    return () => observer.disconnect();
    // savedView läses bara vid första mätningen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apply, layout.world]);

  // Sista rörelsen sparas också när kartan lämnas.
  useEffect(() => flushSave, [flushSave]);

  // Hjulet zoomar mot pekaren. Lyssnaren måste vara icke-passiv för att
  // sidan inte ska rulla samtidigt.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;
    const onWheel = (event) => {
      if (!view.current) return;
      event.preventDefault();
      const rect = viewport.getBoundingClientRect();
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? rect.height : 1);
      // Nyp på styrplattan kommer som hjul med ctrl och små steg.
      const factor = Math.exp(-delta * (event.ctrlKey ? 0.01 : 0.0018));
      fitted.current = false;
      apply(zoomAt(view.current, { x: event.clientX - rect.left, y: event.clientY - rect.top }, factor, limits()));
    };
    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", onWheel);
  }, [apply, limits]);

  // Dra för att panorera, nyp med två fingrar för att zooma.
  const pointers = useRef(new Map());
  const gesture = useRef(null);
  const suppressClick = useRef(false);

  // Fångar pekaren, så att draget fortsätter utanför kartan. En pekare som
  // redan har släppts går inte att fånga; då gör det inget.
  const capture = (id) => {
    try {
      viewportRef.current?.setPointerCapture?.(id);
    } catch {
      /* pekaren är inte längre aktiv */
    }
  };
  const local = (event) => {
    const rect = viewportRef.current.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };
  function onPointerDown(event) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const point = local(event);
    pointers.current.set(event.pointerId, point);
    if (pointers.current.size === 1) {
      gesture.current = { start: point, last: point, moved: false };
    } else if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      gesture.current = { pinch: pinch(a, b), moved: true };
      for (const id of pointers.current.keys()) capture(id);
      setDragging(true);
    }
  }
  function onPointerMove(event) {
    if (!pointers.current.has(event.pointerId) || !gesture.current || !view.current) return;
    const point = local(event);
    pointers.current.set(event.pointerId, point);
    const state = gesture.current;
    if (pointers.current.size >= 2 && state.pinch) {
      const [a, b] = [...pointers.current.values()];
      const next = pinch(a, b);
      const zoomed = zoomAt(view.current, next, next.distance / (state.pinch.distance || 1), limits());
      fitted.current = false;
      apply(panBy(zoomed, next.x - state.pinch.x, next.y - state.pinch.y));
      state.pinch = next;
      return;
    }
    if (!state.start) return;
    if (!state.moved) {
      if (Math.hypot(point.x - state.start.x, point.y - state.start.y) < DRAG_THRESHOLD) return;
      state.moved = true;
      // Först nu fångas pekaren, så att ett vanligt klick når knappen under.
      capture(event.pointerId);
      setDragging(true);
    }
    fitted.current = false;
    apply(panBy(view.current, point.x - state.last.x, point.y - state.last.y));
    state.last = point;
  }
  function onPointerEnd(event) {
    if (!pointers.current.has(event.pointerId)) return;
    pointers.current.delete(event.pointerId);
    const state = gesture.current;
    if (state?.moved) suppressClick.current = true;
    if (pointers.current.size === 0) {
      gesture.current = null;
      setDragging(false);
      // Klicket som följer på ett drag ska inte öppna något.
      setTimeout(() => {
        suppressClick.current = false;
      }, 0);
    } else if (pointers.current.size === 1) {
      const [rest] = [...pointers.current.values()];
      gesture.current = { start: rest, last: rest, moved: true };
    }
  }
  function onClickCapture(event) {
    if (!suppressClick.current) return;
    suppressClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  }

  function onKeyDown(event) {
    if (event.metaKey || event.ctrlKey || event.altKey || !view.current) return;
    const step = 80;
    const moves = { ArrowLeft: [step, 0], ArrowRight: [-step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
    if (moves[event.key]) {
      event.preventDefault();
      fitted.current = false;
      apply(panBy(view.current, ...moves[event.key]), true);
    } else if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      zoomBy(1.3);
    } else if (event.key === "-") {
      event.preventDefault();
      zoomBy(1 / 1.3);
    } else if (event.key === "0") {
      event.preventDefault();
      fit();
    }
  }

  const onStation = useCallback((id) => focusStation(id), [focusStation]);

  // Panelerna (`children`) ligger utanför själva ytan, så att man kan rulla
  // och markera text i dem utan att kartan flyttar sig.
  return (
    <div className={`relative ${className}`}>
    <div
      ref={viewportRef}
      tabIndex={0}
      role="group"
      aria-label="Kartan. Dra för att panorera, zooma med hjulet eller plus och minus, 0 visar allt."
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onClickCapture={onClickCapture}
      onKeyDown={onKeyDown}
      className={`absolute inset-0 touch-none select-none overflow-hidden rounded-card border border-line bg-paper outline-none focus-visible:border-pine ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      <div
        ref={worldRef}
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: layout.world.width, height: layout.world.height }}
      >
        <MapWorld
          map={map}
          layout={layout}
          detail={levels.detail}
          baseDetail={levels.baseDetail}
          thread={thread}
          nist={nist}
          selected={selected}
          onStation={onStation}
          onConcept={onConcept}
        />
      </div>
    </div>
      {children}
    </div>
  );
});

export default MapCanvas;
