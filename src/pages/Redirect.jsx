import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";

export default function Redirect({ links }) {
  const { code } = useParams();
  const link = links.find((l) => l.code === code);

  useEffect(() => {
    if (link) {
      window.location.replace(link.longUrl);
    }
  }, [link]);

  if (!link) {
    return (
      <section className="card">
        <h1>Link not found</h1>
        <p className="muted">
          No short link named <code>{code}</code> exists.
        </p>
        <Link to="/" className="button-link">
          ← Create a short link
        </Link>
      </section>
    );
  }

  return (
    <section className="card">
      <h1>Redirecting…</h1>
      <p className="muted">
        Taking you to <a href={link.longUrl}>{link.longUrl}</a>
      </p>
    </section>
  );
}
