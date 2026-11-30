import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <span>Hệ thống Y tế Thẻ Thông Minh</span>
        <Link to="/about">Giới thiệu hệ thống</Link>
      </div>
    </footer>
  );
}
