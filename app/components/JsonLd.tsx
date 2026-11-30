/**
 * Renders a JSON-LD block.
 *
 * Nine pages were hand-rolling `<script type="application/ld+json"
 * dangerouslySetInnerHTML={{ __html: JSON.stringify(...) }} />`; one component
 * keeps the escaping consistent and makes the schema visible in the JSX.
 */
export default function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
