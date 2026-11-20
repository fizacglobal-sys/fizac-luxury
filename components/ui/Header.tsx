"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import MenuDrawer from "./MenuDrawer";
import SearchOverlay from "./SearchOverlay";
import ContactDrawer from "./ContactDrawer";

interface HeaderProps {
  activeCurrency?: string;
  activeRegion?: string;
  currentLocale?: string;
}

export default function Header({
  activeCurrency = "NGN",
  activeRegion = "Nigeria",
  currentLocale = "ng"
}: HeaderProps) {
  // State to manage whether the full-screen luxury menu drawer is open or closed
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  // State to toggle the luxury full-screen search view overlay frame
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  // State to toggle the luxury Contact / Concierge drawer
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);

  // Live bag counter & synced client session state
  const [bagCount, setBagCount] = useState<number>(0);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  // LIVE CONFIGURATION BAG COUNTER & SESSION SYNC LISTENER
  useEffect(() => {
    function syncHeaderState() {
      if (typeof window !== "undefined") {
        // 1. Sync Shopping Bag Count
        const existingBag = localStorage.getItem("fizac_luxury_bag");
        if (existingBag) {
          try {
            const bagArray = JSON.parse(existingBag);
            const totalUnitsSum = bagArray.reduce(
              (sum: number, item: any) => sum + (item.quantity || 1),
              0
            );
            setBagCount(totalUnitsSum);
          } catch {
            setBagCount(0);
          }
        } else {
          setBagCount(0);
        }

        // 2. Sync Client Session State (checks local session / Supabase token if present)
        const storedUser = localStorage.getItem("fizac_client_user");
        if (storedUser) {
          try {
            const parsed = JSON.parse(storedUser);
            setUserEmail(parsed?.email || "Client");
          } catch {
            setUserEmail(storedUser);
          }
        } else {
          // Fallback check for Supabase auth token in localStorage
          const sbKey = Object.keys(localStorage).find(
            (k) => k.startsWith("sb-") && k.endsWith("-auth-token")
          );
          if (sbKey) {
            try {
              const sbSession = JSON.parse(localStorage.getItem(sbKey) || "{}");
              setUserEmail(sbSession?.user?.email || null);
            } catch {
              setUserEmail(null);
            }
          } else {
            setUserEmail(null);
          }
        }
      }
    }

    syncHeaderState();

    window.addEventListener("storage", syncHeaderState);
    window.addEventListener("fizac-auth-change", syncHeaderState);
    return () => {
      window.removeEventListener("storage", syncHeaderState);
      window.removeEventListener("fizac-auth-change", syncHeaderState);
    };
  }, []);

  // Unified Sign-Out handler synced across Header & MenuDrawer
  const handleSignOut = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("fizac_client_user");
      Object.keys(localStorage).forEach((key) => {
        if (key.startsWith("sb-") && key.endsWith("-auth-token")) {
          localStorage.removeItem(key);
        }
      });
      setUserEmail(null);
      window.dispatchEvent(new Event("fizac-auth-change"));
      window.location.href = `/${currentLocale}`;
    }
  };

  // Custom refresh function to completely restart the home screen experience on logo click
  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      window.location.href = `/${currentLocale}`;
    }
  };

  const handleOpenLiveChat = () => {
    console.log("Triggering live chat...");
  };

  const handleOpenContactForm = () => {
    if (typeof window !== "undefined") {
      window.location.href = `/${currentLocale}/contact`;
    }
  };

  return (
    <>
      {/* Main Header Wrapper: Hard-coded font-sans to force Helvetica styling across all sub-elements */}
      <header
        style={{ fontFamily: "Helvetica, Arial, sans-serif" }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-neutral-100 transition-all duration-300"
      >
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* ================= LEFT UTILITIES (Helvetica) ================= */}
          <div className="flex items-center space-x-4 sm:space-x-6 flex-1 justify-start">
            <button
              onClick={() => setIsMenuOpen(true)}
              className="flex items-center space-x-1.5 sm:space-x-2 text-[10px] sm:text-[11px] tracking-[0.15em] text-neutral-800 font-normal hover:opacity-60 transition-opacity cursor-pointer uppercase"
            >
              <svg
                className="w-4 h-4 stroke-[1.25]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 9h16.5m-16.5 6.75h16.5"
                />
              </svg>
              <span className="hidden md:inline">MENU</span>
            </button>

            {/* SEARCH TRIGGER BUTTON */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center space-x-1.5 sm:space-x-2 text-[10px] sm:text-[11px] tracking-[0.15em] text-neutral-800 font-normal hover:opacity-60 transition-opacity cursor-pointer uppercase"
            >
              <svg
                className="w-4 h-4 stroke-[1.25]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
              <span className="hidden md:inline">SEARCH</span>
            </button>
          </div>

          {/* ================= CENTER SIDE: GRANJON ROMAN LOGO IDENTITY ================= */}
          <div className="flex flex-col items-center justify-center flex-1 text-center">
            <a
              href={`/${currentLocale}`}
              onClick={handleLogoClick}
              className="flex flex-col items-center group"
            >
              <span
                style={{
                  fontFamily: "'Granjon', 'Garamond', 'Baskerville', 'Georgia', serif"
                }}
                className="text-lg sm:text-xl md:text-2xl tracking-[0.4em] font-normal text-neutral-950 transition-transform duration-300 group-hover:scale-[1.01]"
              >
                FIZAC
              </span>
            </a>
          </div>

          {/* ================= RIGHT UTILITIES (Helvetica) ================= */}
          <div className="flex items-center space-x-3.5 sm:space-x-5 md:space-x-6 flex-1 justify-end text-[10px] sm:text-[11px] tracking-[0.15em] text-neutral-800 font-normal">
            {/* Dynamic Location Badge */}
            <div className="hidden md:flex items-center space-x-1 text-[9px] font-normal tracking-[0.2em] text-neutral-400 bg-neutral-50 px-3 py-1.5 rounded-full border border-neutral-100/60 uppercase">
              <span className="text-neutral-700 font-normal">{activeRegion}</span>
              <span className="text-neutral-300 mx-0.5">·</span>
              <span className="font-mono text-neutral-900 font-medium">
                {activeCurrency}
              </span>
            </div>

            {/* CALL US TRIGGER BUTTON */}
            <button
              onClick={() => setIsContactOpen(true)}
              className="hover:opacity-60 transition-opacity hidden lg:inline-block cursor-pointer uppercase tracking-[0.15em]"
            >
              CALL US
            </button>

            <Link
              href={`/${currentLocale}/wishlist`}
              className="hover:opacity-60 transition-opacity flex items-center"
              aria-label="Wishlist"
            >
              <svg
                className="w-4 h-4 stroke-[1.25]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                />
              </svg>
            </Link>

            <Link
              href={`/${currentLocale}/account`}
              className="hover:opacity-60 transition-opacity flex items-center relative"
              aria-label="My Account"
              title={userEmail ? `Signed in as ${userEmail}` : "Sign In / My Account"}
            >
              <svg
                className="w-4.5 h-4.5 stroke-[1.25]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                />
              </svg>
              {userEmail && (
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-950 ml-1" />
              )}
            </Link>

            {/* Dynamic Shopping Bag Link Container */}
            <Link
              href={`/${currentLocale}/bag`}
              className="hover:opacity-60 transition-opacity flex items-center"
              aria-label="Shopping Bag"
            >
              <svg
                className="w-4 h-4 stroke-[1.25]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"
                />
              </svg>
              <span
                style={{ fontSize: "9px" }}
                className="ml-1 font-medium bg-neutral-950 text-white w-3.5 h-3.5 rounded-full flex items-center justify-center text-center"
              >
                {bagCount}
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Lateral Navigation Drawer Panel Overlay (Synced with Header) */}
      <MenuDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onOpenContact={() => setIsContactOpen(true)}
        currentLocale={currentLocale}
        activeRegion={activeRegion}
        activeCurrency={activeCurrency}
        bagCount={bagCount}
        userEmail={userEmail}
        onSignOut={handleSignOut}
      />

      {/* Global Interactive Full-Screen Luxury Search Overlay Container */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        currentLocale={currentLocale}
      />

      {/* Concierge Slide-Out Contact Drawer */}
      <ContactDrawer
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        onOpenLiveChat={handleOpenLiveChat}
        onOpenContactForm={handleOpenContactForm}
      />
    </>
  );
}