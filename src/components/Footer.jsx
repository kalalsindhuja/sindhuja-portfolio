import React from "react";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-inner">
        <a className="footer-brand" href="#home">S<span>.</span>K</a>
        <p>Designed with intention. Built with care.</p>
        <span>© {new Date().getFullYear()} Kalal Sindhuja</span>
      </div>
    </footer>
  );
}
