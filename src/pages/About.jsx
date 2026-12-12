import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="card">
      <h1>About Us</h1>
      <p>
        ShortLink is a small React app built for <strong>CPIT-405 Lab 8</strong>{" "}
        at King Abdulaziz University. It turns long, messy URLs into short
        links that are easy to share.
      </p>

      <h2>Features</h2>
      <ul>
        <li>Shorten any http/https URL into a random 6-character link.</li>
        <li>Choose your own custom short link text.</li>
        <li>Copy, open, or delete your saved links.</li>
        <li>Links are kept in your browser so they survive a page refresh.</li>
      </ul>

      <h2>What it demonstrates</h2>
      <ul>
        <li>
          <code>useState</code> for form inputs, errors, results, and the list
          of links.
        </li>
        <li>
          Event handling with <code>onChange</code>, <code>onSubmit</code>, and{" "}
          <code>onClick</code>.
        </li>
        <li>
          React Router for the Home and About pages and the{" "}
          <code>/s/:code</code> redirect route.
        </li>
      </ul>

      <Link to="/" className="button-link">
        ← Back to the shortener
      </Link>
    </section>
  );
}
