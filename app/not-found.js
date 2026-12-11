export const metadata = { title: 'Page not found | Baliwood Bingin' };

export default function NotFound() {
  return (
    <main className="plain-page notfound">
      <a href="/" className="plain-logo" aria-label="Baliwood Bingin home">
        <img src="/images/logo-b-240.webp" alt="Baliwood Bingin" width="86" height="120" loading="lazy" decoding="async" />
      </a>
      <h1>This page has moved</h1>
      <p>Our site is now one page: the resort, rooms, the villa, wellness and booking are all on it.</p>
      <div className="btn-row">
        <a className="btn btn-pool" href="/">Go to the home page</a>
        <a className="btn btn-outline" href="/#stay">Contact us</a>
      </div>
    </main>
  );
}
