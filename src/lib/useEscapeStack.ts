import { useEffect, useRef } from 'react';

interface EscapeEntry {
  id: number;
  priority: number;
  handler: () => void;
}

const stack: EscapeEntry[] = [];
let nextId = 1;
let listenerBound = false;

function handleGlobalKeyDown(event: KeyboardEvent) {
  if (event.key !== 'Escape' || stack.length === 0) return;
  let top = stack[0];
  for (let i = 1; i < stack.length; i += 1) {
    const item = stack[i];
    if (item.priority > top.priority || (item.priority === top.priority && item.id > top.id)) {
      top = item;
    }
  }
  event.preventDefault();
  event.stopImmediatePropagation();
  event.stopPropagation();
  top.handler();
}

function syncListener() {
  if (typeof window === 'undefined') return;
  if (stack.length > 0 && !listenerBound) {
    window.addEventListener('keydown', handleGlobalKeyDown, true);
    listenerBound = true;
  } else if (stack.length === 0 && listenerBound) {
    window.removeEventListener('keydown', handleGlobalKeyDown, true);
    listenerBound = false;
  }
}

/**
 * Coordinates Escape-key handling across nested modals, drawers, popovers, and context menus.
 * Higher priority (or later registration at equal priority) consumes Escape first so inner menus
 * close without dismissing outer dialogs.
 */
export function useEscapeStack(active: boolean, onEscape: () => void, priority = 50): void {
  const handlerRef = useRef(onEscape);
  handlerRef.current = onEscape;

  useEffect(() => {
    if (!active) return;
    const id = nextId++;
    const entry: EscapeEntry = {
      id,
      priority,
      handler: () => handlerRef.current(),
    };
    stack.push(entry);
    syncListener();
    return () => {
      const idx = stack.findIndex((item) => item.id === id);
      if (idx >= 0) stack.splice(idx, 1);
      syncListener();
    };
  }, [active, priority]);
}
