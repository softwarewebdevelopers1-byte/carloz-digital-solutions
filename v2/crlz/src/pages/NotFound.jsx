import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container page-pad notfound">
      <span className="eyebrow">404</span>
      <h1>This page does not exist.</h1>
      <p>The page you are looking for may have moved or never existed.</p>
      <Link to="/" className="btn btn--primary">
        Return home
      </Link>
    </div>
  );
}
