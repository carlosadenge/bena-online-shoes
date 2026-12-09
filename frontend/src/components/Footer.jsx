import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h3>Bena Online Shoes</h3>
          <p>Quality shoes, delivered to you.</p>
        </div>

        <div>
          <h3>Contact us</h3>
          <p>
            Phone: <a href="tel:+254710699031">0710 699 031</a>
          </p>
          <p>Location: Nairobi, Kenya</p>
        </div>

        <div>
          <h3>Quick links</h3>
          <p>
            <Link to="/shop">Shop</Link>
          </p>
          <p>
            <Link to="/cart">Cart</Link>
          </p>
        </div>
      </div>

      <p className="footer-bottom">
        &copy; {new Date().getFullYear()} Bena Online Shoes. Payment on delivery.
      </p>
    </footer>
  );
}

export default Footer;