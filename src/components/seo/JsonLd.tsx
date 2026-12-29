/**
 * Renders safe JSON-LD structured data into a <script type="application/ld+json"> tag.
 * Escapes "<" to prevent script-tag breakout.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
