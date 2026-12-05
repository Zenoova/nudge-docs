import Link from "next/link";

export default function NotFound() {
  return (
    <div className="doc mx-auto w-full max-w-2xl px-5 py-24 text-center">
      <h1>Page not found</h1>
      <p>
        <Link href="/">Back to the home page</Link>
      </p>
    </div>
  );
}
