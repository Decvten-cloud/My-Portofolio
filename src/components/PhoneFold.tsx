"use client";

import { useId, useState, type ReactNode } from "react";

type PhoneFoldProps = {
  /** Text of the button that opens it. */
  more: string;
  less: string;
  className: string;
  children: ReactNode;
};

/** Folds its content away on phones, behind a button. Larger screens always show everything. */
export default function PhoneFold({ more, less, className, children }: PhoneFoldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();

  return (
    <div className={`fold ${className} ${isOpen ? "is-open" : ""}`}>
      <div id={id} className="fold-content">
        {children}
      </div>
      <button
        type="button"
        className="btn btn-small fold-button"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? less : more}
      </button>
    </div>
  );
}
