import { useLayoutEffect, useRef, useState } from "preact/hooks";

/**
 * A pill track of mutually exclusive options. The thumb is measured from
 * the checked button rather than computed from equal shares: labels differ
 * in width, and more so between languages.
 */
export function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly (readonly [T, string])[];
  value: T;
  onChange: (v: T) => void;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState<{ left: number; width: number } | null>(null);
  // The first placement must not slide in from the left edge.
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const place = () => {
      const on = el.querySelector<HTMLElement>('[aria-checked="true"]');
      setThumb(on ? { left: on.offsetLeft, width: on.offsetWidth } : null);
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    for (const b of Array.from(el.querySelectorAll(":scope > button"))) ro.observe(b);
    return () => ro.disconnect();
  }, [value, options.map(([, l]) => l).join("\n")]);

  useLayoutEffect(() => {
    if (thumb && !ready) requestAnimationFrame(() => setReady(true));
  }, [thumb, ready]);

  return (
    <div class={`segmented${ready ? " ready" : ""}`} role="radiogroup" aria-label={label} ref={ref}>
      {thumb && <span class="segmented-thumb" aria-hidden="true" style={{ transform: `translateX(${thumb.left}px)`, width: `${thumb.width}px` }} />}
      {options.map(([v, text]) => (
        <button type="button" key={String(v)} role="radio" aria-checked={value === v} class={value === v ? "on" : ""} onClick={() => onChange(v)}>
          {text}
        </button>
      ))}
    </div>
  );
}
