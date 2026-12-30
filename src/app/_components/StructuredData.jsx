// Structured data (JSON-LD) for search engines and AI tools: invisible on the page. React writes a
// script's text as it is, and "<" is escaped so no text in the data can end the script early.
export default function StructuredData({ data }) {
  return (
    <script type="application/ld+json">
      {JSON.stringify(data).replace(/</g, "\\u003c")}
    </script>
  );
}
