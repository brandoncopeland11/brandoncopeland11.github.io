import { useCallback, useEffect, useRef, useState } from "react";

const DRAG_THRESHOLD_PX = 6;
const TOAST_DURATION_MS = 2200;

export const PROTOTYPE_ASSETS = {
  collectionAds: "/case-studies/project-one/prototype",
  addToList: "/case-studies/project-two/prototype",
};

export const useToast = () => {
  const [toast, setToast] = useState({ message: "", visible: false });
  const hideTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast({ message, visible: true });
    window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(
      () => setToast((current) => ({ ...current, visible: false })),
      TOAST_DURATION_MS
    );
  }, []);

  useEffect(() => () => window.clearTimeout(hideTimerRef.current), []);

  return { toast, showToast };
};

/** Touch and trackpads scroll natively; this adds click-and-drag for mouse users. */
export const useDragScroll = (railRef, onDraggingChange) => {
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let drag = null;
    let suppressClick = false;

    const onPointerDown = (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, startLeft: rail.scrollLeft, active: false };
    };

    const onPointerMove = (event) => {
      if (!drag || event.pointerId !== drag.id) return;

      const dx = event.clientX - drag.x;
      if (!drag.active) {
        if (Math.abs(dx) < DRAG_THRESHOLD_PX) return;
        drag.active = true;
        rail.setPointerCapture(event.pointerId);
        onDraggingChange(true);
      }
      rail.scrollLeft = drag.startLeft - dx;
    };

    const endDrag = () => {
      if (drag?.active) {
        suppressClick = true;
        window.setTimeout(() => {
          suppressClick = false;
        }, 0);
      }
      drag = null;
      onDraggingChange(false);
    };

    const onClickCapture = (event) => {
      if (!suppressClick) return;
      event.preventDefault();
      event.stopPropagation();
    };

    const onDragStart = (event) => event.preventDefault();

    rail.addEventListener("pointerdown", onPointerDown);
    rail.addEventListener("pointermove", onPointerMove);
    rail.addEventListener("pointerup", endDrag);
    rail.addEventListener("pointercancel", endDrag);
    rail.addEventListener("click", onClickCapture, true);
    rail.addEventListener("dragstart", onDragStart);
    return () => {
      rail.removeEventListener("pointerdown", onPointerDown);
      rail.removeEventListener("pointermove", onPointerMove);
      rail.removeEventListener("pointerup", endDrag);
      rail.removeEventListener("pointercancel", endDrag);
      rail.removeEventListener("click", onClickCapture, true);
      rail.removeEventListener("dragstart", onDragStart);
    };
  }, [railRef, onDraggingChange]);
};

export function DevicePrototype({ kind, isDragging = false, toast, children }) {
  return (
    <div
      className={`device-prototype${isDragging ? " is-dragging" : ""}`}
      data-device-prototype={kind}
    >
      <div className="device-prototype__frame" aria-hidden="true" />
      <div className="device-prototype__screen">
        {children}
        <div
          className={`device-prototype__toast${toast.visible ? " is-visible" : ""}`}
          role="status"
          aria-live="polite"
        >
          {toast.message}
        </div>
      </div>
    </div>
  );
}

export function PlaceholderCard() {
  return (
    <div className="device-prototype__placeholders" aria-hidden="true">
      <article className="device-prototype__placeholder-card">
        <span className="device-prototype__shimmer device-prototype__shimmer--title" />{" "}
        <span className="device-prototype__shimmer device-prototype__shimmer--square" />
      </article>
    </div>
  );
}
