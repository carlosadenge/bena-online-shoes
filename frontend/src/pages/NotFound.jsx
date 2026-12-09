import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <main className="container">
      <h1>Page not found</h1>
      <p>
        <Link to="/">Go back to the shop</Link>
      </p>
    </main>
  );
}

export default NotFound;