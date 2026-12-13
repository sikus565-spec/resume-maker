export interface PrintOptions {
  previewContainer?: HTMLElement | null;
  onBeforePrint?: () => void;
}

export function triggerResumePrint(options: PrintOptions = {}): void {
  if (typeof window === 'undefined') return;

  if (options.previewContainer) {
    options.previewContainer.scrollTop = 0;
    options.previewContainer.scrollLeft = 0;
  }

  options.onBeforePrint?.();

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      window.print();
    });
  });
}
