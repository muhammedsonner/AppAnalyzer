import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="w-full border-t">
      <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col">
        {/* FooterMain */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="">
            <h3 className="text-2xl font-semibold">AppAnalyzer</h3>
            <span className="text-gray-600">
              Uygulama analiz ve değerlendirme platformu.
            </span>
          </div>
          <div className="items-center">
            <ul className="flex gap-x-4">
              <li>
                <Link to="/">Ana Sayfa</Link>
              </li>
              <li>
                <Link to="/applications">Uygulamalar</Link>
              </li>
              <li>
                <Link to="/about">Hakkında</Link>
              </li>
            </ul>
          </div>
        </div>
        {/* FooterBottom */}
        <div className="mt-6 flex flex-col gap-2 text-gray-600 sm:flex-row sm:items-center sm:justify-between">
          <h3>© {new Date().getFullYear()} AppAnalyzer</h3>
          <span>Bitirme Projesi</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
