import { useState } from "react";

const CHARS =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function randomCode(length = 6) {
  let code = "";
  for (let i = 0; i < length; i++) {
    code += CHARS[Math.floor(Math.random() * CHARS.length)];
  }
  return code;
}

function isValidUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export default function Home({ links, addLink, deleteLink }) {
  const [longUrl, setLongUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState("");

  const baseUrl = `${window.location.origin}${import.meta.env.BASE_URL}s/`;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    const url = longUrl.trim();
    const custom = customCode.trim();

    if (!isValidUrl(url)) {
      setError("Please enter a valid URL starting with http:// or https://");
      return;
    }

    if (custom && !/^[a-zA-Z0-9_-]{3,30}$/.test(custom)) {
      setError(
        "Custom link must be 3–30 characters: letters, numbers, - or _ only."
      );
      return;
    }

    if (custom && links.some((l) => l.code === custom)) {
      setError(`The short link "${custom}" is already taken. Try another.`);
      return;
    }

    let code = custom;
    if (!code) {
      do {
        code = randomCode();
      } while (links.some((l) => l.code === code));
    }

    const newLink = {
      code,
      longUrl: url,
      createdAt: new Date().toISOString(),
    };
    addLink(newLink);
    setResult(newLink);
    setLongUrl("");
    setCustomCode("");
  };

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(baseUrl + code);
      setCopied(code);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      setError("Could not copy – please copy the link manually.");
    }
  };

  return (
    <>
      <section className="card">
        <h1>Shorten a long URL</h1>
        <p className="muted">
          Paste a long link, optionally pick your own short name, and get a
          link that's easy to share.
        </p>

        <form onSubmit={handleSubmit} className="form">
          <label htmlFor="longUrl">Long URL</label>
          <input
            id="longUrl"
            type="text"
            placeholder="https://example.com/a/very/long/link?with=params"
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
          />

          <label htmlFor="custom">Custom short link (optional)</label>
          <div className="prefix-input">
            <span>{baseUrl}</span>
            <input
              id="custom"
              type="text"
              placeholder="my-link"
              value={customCode}
              onChange={(e) => setCustomCode(e.target.value)}
            />
          </div>

          {error && <p className="error">{error}</p>}

          <button type="submit">Shorten URL</button>
        </form>

        {result && (
          <div className="result">
            <span>Your short link:</span>
            <a href={baseUrl + result.code} target="_blank" rel="noreferrer">
              {baseUrl + result.code}
            </a>
            <button className="small" onClick={() => handleCopy(result.code)}>
              {copied === result.code ? "Copied!" : "Copy"}
            </button>
          </div>
        )}
      </section>

      <section className="card">
        <h2>Your links ({links.length})</h2>
        {links.length === 0 ? (
          <p className="muted">No links yet. Shorten one above!</p>
        ) : (
          <ul className="link-list">
            {links.map((link) => (
              <li key={link.code}>
                <div className="link-info">
                  <a
                    href={baseUrl + link.code}
                    target="_blank"
                    rel="noreferrer"
                    className="short"
                  >
                    /s/{link.code}
                  </a>
                  <span className="long" title={link.longUrl}>
                    {link.longUrl}
                  </span>
                </div>
                <div className="actions">
                  <button
                    className="small"
                    onClick={() => handleCopy(link.code)}
                  >
                    {copied === link.code ? "Copied!" : "Copy"}
                  </button>
                  <button
                    className="small danger"
                    onClick={() => deleteLink(link.code)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
