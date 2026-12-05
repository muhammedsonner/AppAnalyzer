import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="w-full border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col">
        {/* FooterMain */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="">
            <h3 className="text-foreground text-2xl font-semibold">
              AppAnalyzer
            </h3>
            <span className="text-muted">
              Uygulama analiz ve değerlendirme platformu.
            </span>
          </div>
          <div className="items-center">
            <ul className="flex gap-x-4 text-muted">
              <li className="hover:text-accent">
                <Link to="/">Ana Sayfa</Link>
              </li>
              <li className="hover:text-accent">
                <Link to="/applications">Uygulamalar</Link>
              </li>
              <li className="hover:text-accent">
                <Link to="/about">Hakkında</Link>
              </li>
            </ul>
          </div>
        </div>
        {/* FooterBottom */}
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-muted">
          <h3>© {new Date().getFullYear()} AppAnalyzer</h3>
          <span>Bitirme Projesi</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
