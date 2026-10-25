"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import { services, serviceGroups } from "@/lib/services";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <>
      {/* Top bar */}
      <div className="hidden lg:block bg-sky-700 text-white text-sm">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
          <p>Autoriseret VVS-installatør & Kloakmester</p>
          <div className="flex items-center gap-6">
            <a
              href="tel:+4561484829"
              className="flex items-center gap-1.5 hover:text-sky-200 transition-colors"
            >
              <Phone size={14} />
              61 48 48 29
            </a>
            <a
              href="mailto:kontakt@alokvvs.dk"
              className="flex items-center gap-1.5 hover:text-sky-200 transition-colors"
            >
              <Mail size={14} />
              kontakt@alokvvs.dk
            </a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 80 80"
                  fill="none"
                  className="lg:w-7 lg:h-7"
                >
                  <path
                    d="M18 32C18 25.4 23.4 20 30 20H46V32H36C32.7 32 30 34.7 30 38V46H18V32Z"
                    fill="white"
                  />
                  <path d="M50 20H62V32H50V20Z" fill="white" />
                  <path
                    d="M30 54H42V84C42 90.6 36.6 96 30 96H18V84H30V54Z"
                    fill="white"
                  />
                  <path
                    d="M66 72C66 82 58 90 48 90C38 90 30 82 30 72C30 60 48 42 48 42C48 42 66 60 66 72Z"
                    fill="#DCEBFF"
                  />
                </svg>
              </div>
              <div>
                <span className="text-xl lg:text-2xl font-bold text-slate-900 tracking-tight">
                  ALOK VVS
                </span>
                <span className="hidden sm:block text-xs text-slate-500 -mt-0.5">
                  Autoriseret VVS-installatør
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link
                href="/"
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-sky-700 hover:bg-sky-50 rounded-lg transition-colors"
              >
                Forside
              </Link>

              {/* Services mega-menu */}
              <div className="relative group">
                <Link
                  href="/services"
                  className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-sky-700 hover:bg-sky-50 rounded-lg transition-colors inline-flex items-center gap-1"
                >
                  Services
                  <ChevronDown
                    size={14}
                    className="transition-transform group-hover:rotate-180"
                  />
                </Link>

                {/* Mega-menu dropdown */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 w-[600px]">
                    <div className="grid grid-cols-2 gap-6">
                      {serviceGroups.map((group) => (
                        <div key={group.id}>
                          <p className="text-xs font-semibold text-sky-600 uppercase tracking-wider mb-2">
                            {group.title}
                          </p>
                          <ul className="space-y-1">
                            {group.services.map((service) => (
                              <li key={service.slug}>
                                <Link
                                  href={`/services/${service.slug}`}
                                  className="block px-3 py-1.5 text-sm text-slate-600 hover:text-sky-700 hover:bg-sky-50 rounded-lg transition-colors"
                                >
                                  {service.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <Link
                href="/om-os"
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-sky-700 hover:bg-sky-50 rounded-lg transition-colors"
              >
                Om os
              </Link>
              <Link
                href="/kontakt"
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-sky-700 hover:bg-sky-50 rounded-lg transition-colors"
              >
                Kontakt
              </Link>
              <Link
                href="/tilbud"
                className="ml-2 px-5 py-2.5 bg-sky-600 text-white text-sm font-semibold rounded-xl hover:bg-sky-700 transition-colors shadow-sm"
              >
                Få tilbud
              </Link>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
              aria-label={mobileOpen ? "Luk menu" : "Åbn menu"}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white">
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-base font-medium text-slate-700 hover:text-sky-700 hover:bg-sky-50 rounded-xl transition-colors"
              >
                Forside
              </Link>

              {/* Services accordion */}
              <div>
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 text-base font-medium text-slate-700 hover:text-sky-700 hover:bg-sky-50 rounded-xl transition-colors"
                >
                  Services
                  <ChevronDown
                    size={18}
                    className={`transition-transform ${
                      servicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {servicesOpen && (
                  <div className="pl-4 space-y-1 mt-1">
                    <Link
                      href="/services"
                      onClick={() => setMobileOpen(false)}
                      className="block px-4 py-2 text-sm font-semibold text-sky-600 hover:bg-sky-50 rounded-lg transition-colors"
                    >
                      Alle services →
                    </Link>
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="block px-4 py-2 text-sm text-slate-600 hover:text-sky-700 hover:bg-sky-50 rounded-lg transition-colors"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/om-os"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-base font-medium text-slate-700 hover:text-sky-700 hover:bg-sky-50 rounded-xl transition-colors"
              >
                Om os
              </Link>
              <Link
                href="/kontakt"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-base font-medium text-slate-700 hover:text-sky-700 hover:bg-sky-50 rounded-xl transition-colors"
              >
                Kontakt
              </Link>

              <div className="pt-3 space-y-3">
                <Link
                  href="/tilbud"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center px-5 py-3 bg-sky-600 text-white font-semibold rounded-xl hover:bg-sky-700 transition-colors shadow-sm"
                >
                  Få tilbud
                </Link>
                <a
                  href="tel:+4561484829"
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-sky-50 text-sky-700 font-semibold rounded-xl hover:bg-sky-100 transition-colors"
                >
                  <Phone size={18} />
                  Ring 61 48 48 29
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
