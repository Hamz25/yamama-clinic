'use client';

import { useCallback, useRef, useState, type ChangeEvent, type PointerEvent } from 'react';
import { useDirection } from './useDirection';

/**
 * Logic for the before/after comparison slider.
 * `position` (0–100) is how much of the AFTER photo shows, measured from the start side
 * (left in English, right in Arabic). Dragging towards the end side shows more "after".
 */
export function useBeforeAfter(initial = 50) {
  const { isRtl } = useDirection();
  const [position, setPosition] = useState(initial);
  const dragging = useRef(false);

  const fromPointer = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const offset = isRtl ? rect.right - e.clientX : e.clientX - rect.left;
      setPosition(Math.round(Math.max(0, Math.min(100, (offset / rect.width) * 100))));
    },
    [isRtl],
  );

  const onPointerDown = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      fromPointer(e);
    },
    [fromPointer],
  );
  const onPointerMove = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (dragging.current) fromPointer(e);
    },
    [fromPointer],
  );
  const stop = useCallback(() => {
    dragging.current = false;
  }, []);

  const onRangeChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => setPosition(Number(e.target.value)),
    [],
  );

  return {
    position,
    /** Hides the part of the "after" photo beyond the handle. */
    clipPath: isRtl ? `inset(0 0 0 ${100 - position}%)` : `inset(0 ${100 - position}% 0 0)`,
    surfaceHandlers: { onPointerDown, onPointerMove, onPointerUp: stop, onPointerCancel: stop },
    rangeProps: { value: position, onChange: onRangeChange, min: 0, max: 100, step: 1 },
  };
}
