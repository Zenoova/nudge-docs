/** The text of a page, styled by the `doc` rules of `globals.css`. */
export function Document({ html }: { html: string }) {
  return <article className="doc mx-auto w-full max-w-2xl px-5 py-12" dangerouslySetInnerHTML={{ __html: html }} />;
}
