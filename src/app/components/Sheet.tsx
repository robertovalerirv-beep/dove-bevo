import type { ComponentChildren } from "preact";
import { useId, useLayoutEffect, useRef } from "preact/hooks";
import { it } from "../i18n/lang";
import { Icon } from "./Icon";

interface Props {
  title: string;
  onClose: () => void;
  /** Shown at the top left when the sheet has a previous step. */
  onBack?: () => void;
  /**
   * Steps of «Aggiungi prezzo» (SPEC 7.3, 1.19): «Indietro» shows only the arrow (its name stays for
   * screen readers) and the bar name is a subtitle, so it is read in full.
   */
  iconBack?: boolean;
  /** Changes when the content is swapped (a new step): focus moves to its `[autofocus]` element. */
  step?: string;
  /** The content writes its own title (the bar receipt): the sheet only shows a grip and a close button. */
  bare?: boolean;
  /**
   * Anchored at the top (the search, SPEC 1.23): its field stays put and its content grows downward.
   * On iPhone Safari the keyboard covers the lower half without shortening the page, so a sheet anchored
   * at the bottom that grows upward pushes its field above the screen.
   */
  top?: boolean;
  /** The same page drawn again (a price was saved): it is already there, so it does not slide in. */
  still?: boolean;
  children: ComponentChildren;
}

/** A drag this long, or a quick one past the smaller length, closes the sheet. */
const DRAG_CLOSE = 100;
const FLICK = { px: 30, speed: 0.5 };
/** Under this a press is a tap, not a drag. */
const DRAG_START = 6;

/** Only the website's CSS gives the sheets a way out, and with it the drag (SPEC 1.25). */
const wayOut = (dialog: HTMLElement) =>
  Number.parseFloat(getComputedStyle(dialog).getPropertyValue("--sheet-leave")) || 0;

/** Milliseconds of the way out; 0 closes at once. With reduced motion the drag stays, the slide does not. */
const leaveMs = (dialog: HTMLElement) =>
  matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : wayOut(dialog);

/** Bottom sheet on a native modal <dialog>: focus trap, Esc and inert background for free. */
export function Sheet({
  title,
  onClose,
  onBack,
  iconBack,
  step,
  bare,
  top,
  still,
  children,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const leaving = useRef(false);
  const timer = useRef(0);
  const drag = useRef<{ id: number; y: number; at: number; moved: boolean } | null>(null);

  /** The sheet goes out the way it came, then the page is told; once per gesture. */
  function leave(from = 0) {
    const dialog = ref.current;
    if (leaving.current) return;
    const ms = dialog ? leaveMs(dialog) : 0;
    if (!dialog || !ms) {
      onClose();
      return;
    }
    leaving.current = true;
    dialog.dataset.leaving = "";
    const out = dialog.animate(
      [
        { transform: `translateY(${String(from)}px)` },
        { transform: `translateY(${top ? "-100%" : "100%"})` },
      ],
      { duration: ms, easing: "ease-in", fill: "forwards" },
    );
    timer.current = window.setTimeout(() => {
      onClose();
      // Still here a moment later (the page kept it open): it must be seen again.
      timer.current = window.setTimeout(() => {
        out.cancel();
        dialog.style.transform = "";
        delete dialog.dataset.leaving;
        leaving.current = false;
      }, 600);
    }, ms);
  }

  // Dragging the top of a bottom sheet down closes it (SPEC 7.2); its buttons stay buttons.
  const dragging = top
    ? {}
    : {
        onPointerDown: (e: PointerEvent) => {
          const dialog = ref.current;
          if (!dialog || leaving.current || !e.isPrimary || e.button !== 0) return;
          if ((e.target as Element).closest("button, a") || !wayOut(dialog)) return;
          drag.current = { id: e.pointerId, y: e.clientY, at: e.timeStamp, moved: false };
          // From now on every move is this strip's: a quick mouse would be off it before the drag starts.
          (e.currentTarget as Element).setPointerCapture(e.pointerId);
        },
        onPointerMove: (e: PointerEvent) => {
          const d = drag.current;
          const dialog = ref.current;
          if (!d || !dialog || e.pointerId !== d.id) return;
          const dy = Math.max(0, e.clientY - d.y);
          if (!d.moved && dy < DRAG_START) return;
          d.moved = true;
          dialog.style.transform = `translateY(${String(dy)}px)`;
        },
        onPointerUp: (e: PointerEvent) => {
          endDrag(e, false);
        },
        onPointerCancel: (e: PointerEvent) => {
          endDrag(e, true);
        },
      };

  function endDrag(e: PointerEvent, cancelled: boolean) {
    const d = drag.current;
    const dialog = ref.current;
    if (!d || !dialog || e.pointerId !== d.id) return;
    drag.current = null;
    if (!d.moved) return;
    const dy = Math.max(0, e.clientY - d.y);
    const quick = dy > FLICK.px && dy / Math.max(1, e.timeStamp - d.at) > FLICK.speed;
    if (!cancelled && (dy > DRAG_CLOSE || quick)) {
      leave(dy);
      return;
    }
    dialog.style.transform = "";
    dialog.animate([{ transform: `translateY(${String(dy)}px)` }, { transform: "none" }], {
      duration: leaveMs(dialog),
      easing: "ease-out",
    });
  }
  const titleId = useId();
  // Layout effects run in order: open the dialog first, then move focus into it.
  useLayoutEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (dialog && !dialog.open) dialog.showModal();
    return () => {
      // Gone while it was on its way out (the Back button): the page must not be closed a second time.
      window.clearTimeout(timer.current);
      dialog?.close();
      if (opener?.isConnected) opener.focus();
    };
  }, []);
  // Layout effect: still inside the tap that changed step, so phones open the keyboard on a field.
  // WebKit does not always honour autofocus inside showModal(), hence the explicit focus.
  // Only the topmost sheet takes the focus: a page that finishes loading under another sheet (the bar
  // page under the price step reopened after an error, SPEC 1.20) must not pull it away.
  useLayoutEffect(() => {
    const dialog = ref.current;
    const open = document.querySelectorAll("dialog[open]");
    if (dialog && open[open.length - 1] !== dialog) return;
    (dialog?.querySelector<HTMLElement>("[autofocus]") ?? dialog?.querySelector("h2"))?.focus();
  }, [step]);
  return (
    <dialog
      ref={ref}
      class={["sheet", bare && "sheet--bare", top && "sheet--top"].filter(Boolean).join(" ")}
      data-still={still ? "" : undefined}
      aria-labelledby={bare ? undefined : titleId}
      aria-label={bare ? title : undefined}
      onCancel={(e) => {
        e.preventDefault();
        leave();
      }}
    >
      {bare && (
        <div class="sheet__grip" {...dragging}>
          <span aria-hidden="true" />
          <button
            type="button"
            class="btn btn--ghost sheet__x"
            onClick={() => {
              leave();
            }}
          >
            <Icon name="close" />
            <span class="sr-only">{it.common.close}</span>
          </button>
        </div>
      )}
      {!bare && (
        <div class={iconBack ? "sheet__head sheet__head--steps" : "sheet__head"} {...dragging}>
          {onBack && (
            <button
              type="button"
              class={
                iconBack
                  ? "btn btn--ghost sheet__back sheet__back--icon"
                  : "btn btn--ghost sheet__back"
              }
              onClick={onBack}
            >
              <Icon name="back" />
              {iconBack ? <span class="sr-only">{it.add.back}</span> : it.add.back}
            </button>
          )}
          <h2 id={titleId} class="sheet__title" tabIndex={-1}>
            {title}
          </h2>
          <button
            type="button"
            class="btn btn--ghost"
            onClick={() => {
              leave();
            }}
          >
            <Icon name="close" />
            {it.common.close}
          </button>
        </div>
      )}
      <div class="sheet__body">{children}</div>
    </dialog>
  );
}
