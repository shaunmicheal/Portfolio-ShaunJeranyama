import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-start justify-center bg-white px-5 text-black sm:px-8">
      <p className="label-caps">( 404 )</p>
      <h1 className="display-tight mt-4 text-[clamp(3rem,10vw,8rem)] font-extrabold">
        Nothin&apos; here.
      </h1>
      <Link to="/" className="pill-btn pill-btn--dark mt-8">
        Back home →
      </Link>
    </main>
  );
}

export default NotFound;
