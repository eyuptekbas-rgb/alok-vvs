import Link from "next/link";
import { Phone, Mail, Clock, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* CTA banner */}
      <div className="bg-sky-600">
        <div className="max-w-7xl mx-auto px-6 py-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Brug for en VVS-fagmand?
          </h2>
          <p className="text-sky-100 mb-8 max-w-2xl mx-auto">
            Kontakt os i dag for en uforpligtende snak om dit projekt. Vi er
            klar til at hjælpe.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/tilbud"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-sky-700 font-semibold rounded-xl hover:bg-sky-50 transition-colors shadow-sm"
            >
              Få gratis tilbud
            </Link>
            <a
              href="tel:+4561484829"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-sky-700 text-white font-semibold rounded-xl hover:bg-sky-800 transition-colors"
            >
              <Phone size={18} />
              61 48 48 29
            </a>
          </div>
        </div>
      </div>

      {/* Footer content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 80 80" fill="none">
                  <path
                    d="M18 32C18 25.4 23.4 20 30 20H46V32H36C32.7 32 30 34.7 30 38V46H18V32Z"
                    fill="white"
                  />
                  <path d="M50 20H62V32H50V20Z" fill="white" />
                  <path
                    d="M30 54H42V84C42 90.6 36.6 96 30 96H18V84H30V54Z"
                    fill="white"
                  />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">ALOK VVS</span>
            </div>
            <p className="text-sm text-slate-400 mb-4">
              Autoriseret VVS-installatør og kloakmester. Professionelle
              løsninger til private og erhverv.
            </p>
            <div className="flex gap-2">
              <span className="inline-block px-3 py-1 bg-slate-800 text-xs text-slate-300 rounded-full">
                Autoriseret VVS
              </span>
              <span className="inline-block px-3 py-1 bg-slate-800 text-xs text-slate-300 rounded-full">
                Kloakmester
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Navigation
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm hover:text-sky-400 transition-colors"
                >
                  Forside
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sm hover:text-sky-400 transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/om-os"
                  className="text-sm hover:text-sky-400 transition-colors"
                >
                  Om os
                </Link>
              </li>
              <li>
                <Link
                  href="/kontakt"
                  className="text-sm hover:text-sky-400 transition-colors"
                >
                  Kontakt
                </Link>
              </li>
              <li>
                <Link
                  href="/tilbud"
                  className="text-sm hover:text-sky-400 transition-colors"
                >
                  Få tilbud
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick services */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Services
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/services/vvs-installation"
                  className="text-sm hover:text-sky-400 transition-colors"
                >
                  VVS Installation
                </Link>
              </li>
              <li>
                <Link
                  href="/services/badevaerelse"
                  className="text-sm hover:text-sky-400 transition-colors"
                >
                  Badeværelse
                </Link>
              </li>
              <li>
                <Link
                  href="/services/fjernvarme"
                  className="text-sm hover:text-sky-400 transition-colors"
                >
                  Fjernvarme
                </Link>
              </li>
              <li>
                <Link
                  href="/services/akut-vvs"
                  className="text-sm hover:text-sky-400 transition-colors"
                >
                  Akut VVS
                </Link>
              </li>
              <li>
                <Link
                  href="/services/kloak"
                  className="text-sm hover:text-sky-400 transition-colors"
                >
                  Kloak
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Kontakt
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+4561484829"
                  className="flex items-center gap-3 text-sm hover:text-sky-400 transition-colors"
                >
                  <Phone size={16} className="text-sky-400 shrink-0" />
                  61 48 48 29
                </a>
              </li>
              <li>
                <a
                  href="mailto:kontakt@alokvvs.dk"
                  className="flex items-center gap-3 text-sm hover:text-sky-400 transition-colors"
                >
                  <Mail size={16} className="text-sky-400 shrink-0" />
                  kontakt@alokvvs.dk
                </a>
              </li>
              <li>
                <div className="flex items-center gap-3 text-sm">
                  <Clock size={16} className="text-sky-400 shrink-0" />
                  Man–Fre: 08:00–16:30
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm">
                  <MapPin size={16} className="text-sky-400 shrink-0 mt-0.5" />
                  Sjælland &amp; omegn
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Alok VVS. Alle rettigheder
            forbeholdes.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privatliv"
              className="text-xs text-slate-500 hover:text-sky-400 transition-colors"
            >
              Privatlivspolitik
            </Link>
            <Link
              href="/betingelser"
              className="text-xs text-slate-500 hover:text-sky-400 transition-colors"
            >
              Betingelser
            </Link>
            <Link
              href="/cookies"
              className="text-xs text-slate-500 hover:text-sky-400 transition-colors"
            >
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
