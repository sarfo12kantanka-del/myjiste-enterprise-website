import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section not-found">
      <span className="eyebrow">404 · Page not found</span>
      <h1>Looks like this page took a detour.</h1>
      <p>The page you’re looking for isn’t here. Let’s get you back on track.</p>
      <Link className="button button-primary" to="/">Back to home</Link>
    </section>
  );
}
