import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="case-page case-page--missing">
      <div className="case-page__inner">
        <p className="case-eyebrow">( 404 )</p>
        <h1 className="case-missing__title">
          Nothing
          <br />
          <span>to see here.</span>
        </h1>
        <p className="case-intro">
          The page you're looking for doesn't exist or may have moved.
        </p>
        <Link to="/" className="case-text-link">
          <span>Return to homepage</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </main>
  );
}
