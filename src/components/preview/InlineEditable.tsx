'use client';

import React from 'react';

interface InlineEditableProps {
  value: string;
  onSave: (value: string) => void;
  className?: string;
  multiline?: boolean;
  placeholder?: string;
}

/**
 * Small content-editable field used inside the A4 preview.
 * Changes are committed to the shared ResumeContext on blur, so the form
 * editor and preview always use the same source of truth.
 */
export function InlineEditable({
  value,
  onSave,
  className = '',
  multiline = false,
  placeholder = 'Click to edit',
}: InlineEditableProps) {
  return (
    <span
      contentEditable
      suppressContentEditableWarning
      role="textbox"
      aria-label={placeholder}
      aria-multiline={multiline}
      spellCheck
      className={`cursor-text rounded-sm outline-none decoration-dotted underline-offset-2 hover:underline hover:decoration-indigo-400 focus:bg-indigo-50 focus:ring-1 focus:ring-indigo-300 print:no-underline print:focus:bg-transparent ${className}`}
      onBlur={(event) => {
        const nextValue = event.currentTarget.innerText ?? event.currentTarget.textContent ?? '';
        if (nextValue !== value) onSave(nextValue);
      }}
      onKeyDown={(event) => {
        if (!multiline && event.key === 'Enter') {
          event.preventDefault();
          event.currentTarget.blur();
        }
        if (event.key === 'Escape') {
          event.currentTarget.textContent = value;
          event.currentTarget.blur();
        }
      }}
      data-placeholder={placeholder}
    >
      {value}
    </span>
  );
}
