import { useEffect, useRef } from "react";
import Dropdown from "./Dropdown.jsx";
import Icon from "./Icon.jsx";

// Arrow keys, Home and End move between the options
function OptionList({ label, items, value, onPick }) {
  const list = useRef(null);

  // Start on the current choice so the keyboard (and the scroll position) begin there
  useEffect(() => {
    const buttons = list.current.querySelectorAll("button");
    (list.current.querySelector("[aria-selected=true]") ?? buttons[0])?.focus();
  }, []);

  const onKeyDown = (e) => {
    const buttons = [...list.current.querySelectorAll("button")];
    const at = buttons.indexOf(document.activeElement);
    const target = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: buttons.length - 1 }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    buttons[Math.min(Math.max(target, 0), buttons.length - 1)]?.focus();
  };

  return (
    <ul ref={list} role="listbox" aria-label={label} onKeyDown={onKeyDown} className="max-h-72 overflow-y-auto overscroll-contain">
      {items.map(([optionValue, text]) => {
        const on = optionValue === value;
        return (
          <li key={optionValue}>
            <button
              role="option"
              aria-selected={on}
              onClick={() => onPick(optionValue)}
              className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors hover:bg-text/10 focus-visible:bg-text/10 ${on ? "bg-text/5 font-medium text-accent" : ""}`}
            >
              <span className="truncate">{text}</span>
              {on && <Icon name="check" size={14} />}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

// A themed dropdown (instead of the browser's own): `any` adds a first "no filter" option; highlighted once something is chosen
export default function Select({ label, value, onChange, options, any, highlight = false }) {
  const items = any ? [["", any], ...options] : options;
  const shown = items.find(([optionValue]) => optionValue === value)?.[1] ?? items[0][1];

  return (
    <Dropdown label={label} display={shown} highlight={highlight}>
      {(close) => (
        <OptionList label={label} items={items} value={value} onPick={(v) => { onChange(v); close(); }} />
      )}
    </Dropdown>
  );
}
