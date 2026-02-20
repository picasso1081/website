import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container text-center" style={{ marginTop: '50px' }}>
      <h1 className="display-4">404 - Page Not Found</h1>
      <p className="lead">The page you are looking for does not exist.</p>
      <Link href="/" className="btn btn-primary">
        Return Home
      </Link>
    </div>
  );
}
