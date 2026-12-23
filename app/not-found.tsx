import Link from "next/link";

export default function NotFound() {
  return (
    <main className="portfolio not-found">
      <h1>Wrong turn.</h1>
      <p>This page does not exist, or it has moved.</p>
      <Link className="btn btn--dark" href="/">Back to the start</Link>
    </main>
  );
}
