import { Fragment } from "react";

/**
 * Renders a string with **bold** markers as text + <strong>, so data files can
 * keep the brief's emphasis without HTML. Nothing else is interpreted.
 */
export function Rich({ text, strongClassName = "font-semibold text-charcoal" }: { text: string; strongClassName?: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className={strongClassName}>
            {part.slice(2, -2)}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
