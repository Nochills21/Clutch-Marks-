// Hover or click a note's highlighted keyword and this shows what the note says
// about it.
//
// The terms are the note's own `<strong>` runs, styled in the brand gold so they
// read as links; before this they looked clickable and did nothing. The card is
// rendered into `document.body` and positioned from the term's own rectangle
// because the note is injected as one HTML string, so there is no React element
// to hang a Radix trigger on.
//
// Interaction rules, in the order a reader meets them:
//   hover     — preview the definition, leave and it closes;
//   click     — pin it open, click again (or press Escape, or scroll) to close;
//   keyboard  — Tab reaches each term, Enter/Space pins, Escape closes. Every
//               decorated term already carries role="button" and tabindex="0"
//               from `markKeywordTerms`.
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { definitionFor, explicitDefinition, headingFor, markKeywordTerms, noteBodyText } from "@/lib/keywordGlossary";

interface Card {
  term: string;
  definition: string;
  heading: string | null;
  /** True when the note's author wrote this definition for the term. */
  authored: boolean;
  /** Viewport rectangle of the term, captured when the card opens. */
  rect: DOMRect;
}

const CARD_MAX_WIDTH = 320;
const CARD_GAP = 8;

function cardWidth(): number {
  return Math.min(CARD_MAX_WIDTH, Math.max(220, window.innerWidth - CARD_GAP * 2));
}

function positionFor(rect: DOMRect): { left: number; top: number; width: number } {
  const width = cardWidth();
  const maxLeft = Math.max(CARD_GAP, window.innerWidth - width - CARD_GAP);
  const left = Math.min(Math.max(CARD_GAP, rect.left), maxLeft);
  const below = rect.bottom + CARD_GAP;
  // Flip above the term when there is no room under it — a term near the bottom
  // of a phone screen would otherwise open a card the reader cannot see.
  const estimated = 150;
  const top =
    below + estimated > window.innerHeight && rect.top > estimated + CARD_GAP
      ? rect.top - estimated - CARD_GAP
      : below;
  return { left, top, width };
}

export function KeywordExplainer({
  selector,
  contentKey,
}: {
  /** The rendered note body (the element the note HTML was injected into). */
  selector: string;
  /** Changes whenever a new note body is injected into that element. */
  contentKey: string;
}) {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  const [card, setCard] = useState<Card | null>(null);
  const [pinned, setPinned] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const cardRef = useRef<Card | null>(null);
  const activeTerm = useRef<HTMLElement | null>(null);
  cardRef.current = card;

  // The note is one injected HTML string, so the container is found by its
  // attribute rather than passed through a ref the reader has to maintain.
  useEffect(() => {
    setContainer(document.querySelector<HTMLElement>(selector));
  }, [selector, contentKey]);

  const cancelClose = useCallback(() => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const close = useCallback(() => {
    cancelClose();
    activeTerm.current?.setAttribute("aria-expanded", "false");
    activeTerm.current = null;
    setPinned(false);
    setCard(null);
  }, [cancelClose]);

  const open = useCallback(
    (element: HTMLElement, bodyText: string, pin: boolean) => {
      const term = element.dataset.keyword ?? element.textContent?.trim() ?? "";
      const authored = explicitDefinition(element);
      const found = authored ? { definition: authored } : definitionFor(term, bodyText);
      if (!found) return;
      cancelClose();
      if (activeTerm.current && activeTerm.current !== element) {
        activeTerm.current.setAttribute("aria-expanded", "false");
      }
      activeTerm.current = element;
      element.setAttribute("aria-expanded", "true");
      setCard({
        term,
        definition: found.definition,
        heading: headingFor(element, element.ownerDocument),
        authored: Boolean(authored),
        rect: element.getBoundingClientRect(),
      });
      setPinned(pin);
    },
    [cancelClose],
  );

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => {
      if (!cardRef.current || !pinned) setCard(null);
    }, 140);
  }, [cancelClose, pinned]);

  // Decorate the terms whenever a new note body is injected. The container
  // element survives a route change (the reader reuses the page), so the body
  // itself has to be the dependency that triggers this.
  useEffect(() => {
    close();
    if (!container) return;
    markKeywordTerms(container, noteBodyText(container));
  }, [container, contentKey, close]);

  // Event delegation on the note body: the terms are not React children.
  useEffect(() => {
    if (!container) return;
    const bodyText = () => noteBodyText(container);
    const termOf = (target: EventTarget | null) =>
      target instanceof Element ? (target.closest("strong.cm-keyword") as HTMLElement | null) : null;

    const onOver = (event: PointerEvent) => {
      const term = termOf(event.target);
      if (!term || pinned) return;
      open(term, bodyText(), false);
    };
    const onFocusIn = (event: FocusEvent) => {
      const term = termOf(event.target);
      if (!term) return;
      open(term, bodyText(), false);
    };
    const onClick = (event: MouseEvent) => {
      const term = termOf(event.target);
      if (!term) return;
      event.preventDefault();
      const same = pinned && cardRef.current?.term === (term.dataset.keyword ?? "");
      if (same) close();
      else open(term, bodyText(), true);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      const term = termOf(event.target);
      if (!term) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open(term, bodyText(), true);
      }
    };
    const onOut = () => scheduleClose();

    container.addEventListener("pointerover", onOver);
    container.addEventListener("pointerout", onOut);
    container.addEventListener("focusin", onFocusIn);
    container.addEventListener("focusout", onOut);
    container.addEventListener("click", onClick);
    container.addEventListener("keydown", onKeyDown);
    return () => {
      container.removeEventListener("pointerover", onOver);
      container.removeEventListener("pointerout", onOut);
      container.removeEventListener("focusin", onFocusIn);
      container.removeEventListener("focusout", onOut);
      container.removeEventListener("click", onClick);
      container.removeEventListener("keydown", onKeyDown);
      cancelClose();
    };
  }, [container, open, close, scheduleClose, pinned, cancelClose]);

  // A pinned card would describe a term that scrolled away from it.
  useEffect(() => {
    if (!pinned) return;
    window.addEventListener("scroll", close, { passive: true, capture: true });
    return () => window.removeEventListener("scroll", close, { capture: true });
  }, [pinned, close]);

  if (!card) return null;
  const { left, top, width } = positionFor(card.rect);

  return createPortal(
    <div
      role="dialog"
      aria-label={`${card.term} — from this note`}
      data-keyword-card={card.term}
      onPointerEnter={cancelClose}
      onPointerLeave={() => {
        if (!pinned) scheduleClose();
      }}
      className="fixed z-[70] rounded-lg border border-border bg-card p-3 text-left shadow-lg"
      style={{ left, top, width }}
    >
      <p className="text-sm font-semibold text-[hsl(var(--gold-deep))] dark:text-[hsl(var(--gold))]">{card.term}</p>
      {card.heading ? (
        <p className="mt-0.5 text-[11px] uppercase tracking-wide text-muted-foreground">{card.heading}</p>
      ) : null}
      <p className={`mt-1.5 text-sm leading-relaxed ${card.authored ? "text-foreground" : "text-muted-foreground"}`}>{card.definition}</p>
      {card.authored ? null : (
        <p className="mt-2 text-[11px] text-muted-foreground/80">
          From this note — the full section is the explanation.
        </p>
      )}
    </div>,
    document.body,
  );
}

export default KeywordExplainer;
