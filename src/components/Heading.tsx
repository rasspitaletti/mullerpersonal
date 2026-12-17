import type { ElementType } from "react";

type Props = { lines: readonly string[]; accent?: string; as?: ElementType; className?: string; id?: string };

/** Título com linhas mascaradas; a última palavra em destaque, como na referência. */
export default function Heading({ lines, accent, as: Tag = "h2", className = "", id }: Props) {
  return (
    <Tag id={id} className={`display ${className}`} data-lines>
      {lines.map((l, i) => (
        <span key={i} className="split-line">
          <span className="split-inner">
            {l}
            {accent && i === lines.length - 1 ? <> <span className="accent">{accent}</span></> : null}
          </span>
        </span>
      ))}
    </Tag>
  );
}
