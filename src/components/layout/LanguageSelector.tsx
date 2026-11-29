import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { languageCookie, languageKeys, languages, localizedPath, type Language } from "@/i18n/routing";

function rememberLanguage(language: Language) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${languageCookie}=${language}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
}

export function LanguageSelector({ label, language }: { label: string; language: Language }) {
  const menuId = useId();
  const triggerId = useId();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const options = useRef<Array<HTMLButtonElement | null>>([]);
  const selectedIndex = languageKeys.indexOf(language);

  useEffect(() => {
    if (!open) return;
    options.current[selectedIndex]?.focus();
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, [open, selectedIndex]);

  function select(nextLanguage: Language) {
    rememberLanguage(nextLanguage);
    if (nextLanguage === language) {
      setOpen(false);
      trigger.current?.focus();
      return;
    }

    const { pathname, search, hash } = window.location;
    const currentPage = pathname.slice(language.length + 1) || "/";
    window.location.assign(localizedPath(nextLanguage, currentPage) + search + hash);
  }

  function onOptionKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "Escape" || event.key === "Tab") {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
      }
      setOpen(false);
      trigger.current?.focus();
      return;
    }

    const last = languageKeys.length - 1;
    const destinations: Record<string, number> = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    options.current[destinations[event.key]]?.focus();
  }

  return (
    <div
      className="language-selector"
      ref={root}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        id={triggerId}
        type="button"
        ref={trigger}
        className="language-selector__trigger"
        aria-label={`${label}: ${languages[language].code}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
          event.preventDefault();
          setOpen(true);
          if (open) options.current[selectedIndex]?.focus();
        }}
      >
        <Globe aria-hidden size={17} strokeWidth={1.35} />
        <bdi>{languages[language].code}</bdi>
        <ChevronDown className="language-selector__chevron" aria-hidden size={13} strokeWidth={1.4} />
      </button>
      {open && (
        <div className="language-selector__menu" id={menuId} role="menu" aria-labelledby={triggerId}>
          {languageKeys.map((key, index) => (
            <button
              key={key}
              type="button"
              role="menuitemradio"
              aria-checked={language === key}
              tabIndex={-1}
              ref={(button) => { options.current[index] = button; }}
              onClick={() => select(key)}
              onKeyDown={(event) => onOptionKeyDown(event, index)}
            >
              <span lang={languages[key].tag} dir={languages[key].direction}>{languages[key].name}</span>
              <bdi className="language-selector__option-code">{languages[key].code}</bdi>
              <span className="language-selector__check" aria-hidden>
                {language === key && <Check size={15} strokeWidth={1.65} />}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
