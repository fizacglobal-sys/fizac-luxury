"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  NAVIGATION_TREE,
  TABS_LIST,
  SECONDARY_LINKS_LIST,
  FeaturedCampaign
} from "../../data/navigationTree";

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact?: () => void;
  currentLocale?: string;
  activeRegion?: string;
  activeCurrency?: string;
  bagCount?: number;
  userEmail?: string | null;
  onSignOut?: () => void;
}

interface SecondaryLinkItem {
  id: string;
  label: string;
  href?: string;
}

export default function MenuDrawer({
  isOpen,
  onClose,
  onOpenContact,
  currentLocale: propLocale,
  activeRegion = "Nigeria",
  activeCurrency = "NGN",
  bagCount = 0,
  userEmail = null,
  onSignOut
}: MenuDrawerProps) {
  const [activePillar, setActivePillar] = useState<string>("new-arrival");
  const [mobileSubView, setMobileSubView] = useState<string | null>(null);
  const [imgError, setImgError] = useState<Record<string, boolean>>({});
  const [logoError, setLogoError] = useState<boolean>(false);
  const desktopPanelRef = useRef<HTMLDivElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);

  const params = useParams();
  const currentLocale =
    propLocale ||
    (typeof params?.locale === "string" ? params.locale.toLowerCase() : "ng");

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "unset";
      setMobileSubView(null);
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (desktopPanelRef.current) desktopPanelRef.current.scrollTop = 0;
    if (mobilePanelRef.current) mobilePanelRef.current.scrollTop = 0;
  }, [activePillar, mobileSubView]);

  if (!isOpen) return null;

  const currentPillarData = NAVIGATION_TREE[activePillar] || {
    title: "",
    sections: []
  };

  const secondaryLinks = SECONDARY_LINKS_LIST as SecondaryLinkItem[];

  const renderCampaignCard = (campaign: FeaturedCampaign, pillarKey: string) => {
    const hasBrokenImg = imgError[pillarKey];

    return (
      <Link
        href={`/${currentLocale}${campaign.href}`}
        onClick={onClose}
        className="group relative block w-full shrink-0 overflow-hidden bg-neutral-950 border border-neutral-200/80 mb-12"
      >
        <div className="relative h-56 md:h-64 w-full overflow-hidden">
          {!hasBrokenImg ? (
            <img
              src={encodeURI(campaign.imageUrl)}
              alt={campaign.title}
              onError={() =>
                setImgError((prev) => ({ ...prev, [pillarKey]: true }))
              }
              className="h-full w-full object-cover opacity-85 transition-transform duration-1000 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full bg-neutral-950 flex items-start justify-end p-6">
              <span className="text-[10px] tracking-[0.45em] text-[#C5A059]/40 uppercase font-medium select-none">
                FIZAC
              </span>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

          <div className="absolute inset-0 p-7 md:p-8 flex flex-col justify-end text-white">
            <span className="text-[9px] tracking-[0.32em] uppercase text-[#E5C97B] font-medium mb-2">
              {campaign.eyebrow}
            </span>
            <h3 className="text-[16px] md:text-[18px] tracking-[0.22em] font-medium uppercase mb-1.5">
              {campaign.title}
            </h3>
            <p className="text-[11px] tracking-[0.06em] text-neutral-200/95 font-normal line-clamp-2 max-w-md mb-4">
              {campaign.subtitle}
            </p>
            <span className="text-[10px] tracking-[0.26em] uppercase font-medium inline-flex items-center gap-2 border-b border-[#C5A059]/80 pb-1 w-fit group-hover:border-white transition-colors">
              <span>{campaign.ctaLabel}</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </span>
          </div>
        </div>
      </Link>
    );
  };

  const renderClientUtilities = () => (
    <div className="pt-7 border-t border-neutral-200/70 flex flex-col space-y-4">
      <span className="text-[9px] tracking-[0.32em] text-neutral-500 font-medium uppercase">
        {userEmail ? `CLIENT SPACE · ${userEmail}` : "CLIENT SPACE"}
      </span>

      <Link
        href={`/${currentLocale}/account`}
        onClick={onClose}
        className="text-[11px] tracking-[0.22em] uppercase font-medium text-neutral-900 hover:text-neutral-500 transition-colors flex items-center justify-between"
      >
        <span>{userEmail ? "MY ACCOUNT" : "SIGN IN / MY ACCOUNT"}</span>
        <span className="text-neutral-400 text-[10px]">&rsaquo;</span>
      </Link>

      <Link
        href={`/${currentLocale}/account/orders`}
        onClick={onClose}
        className="text-[11px] tracking-[0.22em] uppercase font-normal text-neutral-700 hover:text-black transition-colors flex items-center justify-between"
      >
        <span>MY ORDERS</span>
        <span className="text-neutral-400 text-[10px]">&rsaquo;</span>
      </Link>

      <Link
        href={`/${currentLocale}/wishlist`}
        onClick={onClose}
        className="text-[11px] tracking-[0.22em] uppercase font-normal text-neutral-700 hover:text-black transition-colors flex items-center justify-between"
      >
        <span>WISHLIST</span>
        <span className="text-neutral-400 text-[10px]">&rsaquo;</span>
      </Link>

      <Link
        href={`/${currentLocale}/bag`}
        onClick={onClose}
        className="text-[11px] tracking-[0.22em] uppercase font-normal text-neutral-700 hover:text-black transition-colors flex items-center justify-between"
      >
        <span>SHOPPING BAG</span>
        <span className="text-[10px] font-mono font-medium text-neutral-900">
          ({bagCount})
        </span>
      </Link>

      {userEmail && (
        <button
          type="button"
          onClick={() => {
            if (onSignOut) onSignOut();
            onClose();
          }}
          className="text-[11px] tracking-[0.22em] text-left uppercase font-normal text-neutral-500 hover:text-black transition-colors pt-1 cursor-pointer"
        >
          SIGN OUT
        </button>
      )}

      <div className="pt-4 border-t border-neutral-100 flex flex-col space-y-3.5">
        <button
          type="button"
          onClick={() => {
            onClose();
            if (onOpenContact) onOpenContact();
          }}
          className="text-[11px] tracking-[0.22em] text-left uppercase font-semibold text-neutral-950 hover:text-neutral-500 transition-colors flex items-center justify-between w-full cursor-pointer"
        >
          <span>CLIENT ADVISOR</span>
          <span className="text-[10px]">&rsaquo;</span>
        </button>

        <Link
          href={`/${currentLocale}/shop/srv-group-appointment`}
          onClick={onClose}
          className="text-[11px] tracking-[0.22em] uppercase font-normal text-neutral-700 hover:text-black transition-colors flex items-center justify-between"
        >
          <span>BOOK AN APPOINTMENT</span>
          <span className="text-neutral-400 text-[10px]">&rsaquo;</span>
        </Link>

        <div className="pt-2 flex items-center justify-between text-[9px] tracking-[0.28em] text-neutral-500 uppercase">
          <span className="font-medium">REGION</span>
          <span className="text-neutral-900 font-semibold">
            {activeRegion} · {activeCurrency}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Fizac Navigation"
      className="fixed inset-0 z-50 flex"
    >
      <div
        className="absolute inset-0 bg-black/35 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative w-full max-w-[1020px] bg-white h-dvh shadow-2xl flex flex-col md:flex-row text-black overflow-hidden ml-auto border-l border-neutral-200/80">
        {/* ================= DESKTOP & TABLET PURE WHITE RAIL ================= */}
        <div className="hidden md:flex w-[300px] lg:w-[320px] shrink-0 bg-white border-r border-neutral-200/70 px-9 pt-10 pb-12 flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center gap-3.5 pb-7 mb-8 border-b border-neutral-200/70">
              {!logoError ? (
                <img
                  src="/images/img/logo.png"
                  alt="FIZAC"
                  onError={() => setLogoError(true)}
                  className="h-8 w-8 object-contain"
                />
              ) : (
                <span className="inline-flex h-8 w-8 items-center justify-center border border-neutral-900 text-[12px] tracking-[0.2em] font-semibold text-neutral-950">
                  F
                </span>
              )}
              <div className="flex flex-col">
                <span className="text-[11px] tracking-[0.34em] uppercase font-semibold text-neutral-950">
                  FIZAC
                </span>
                <span className="text-[8px] tracking-[0.3em] uppercase font-medium text-neutral-500">
                  MAISON
                </span>
              </div>
            </div>

            <div className="flex flex-col space-y-6">
              {TABS_LIST.map((tab) => {
                const isSelected = activePillar === tab.id;
                const hasSubMenus =
                  (NAVIGATION_TREE[tab.id]?.sections?.length ?? 0) > 0;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActivePillar(tab.id)}
                    className={`text-[12px] tracking-[0.22em] text-left uppercase flex justify-between items-center w-full transition-all duration-200 hover:text-black group cursor-pointer ${
                      isSelected
                        ? "text-black font-semibold pl-3 border-l-2 border-[#C5A059]"
                        : "text-neutral-600 font-normal pl-0 border-l-2 border-transparent"
                    }`}
                  >
                    <span>{tab.label}</span>
                    {hasSubMenus && (
                      <span
                        className={`text-[11px] transition-transform duration-200 group-hover:translate-x-1 ${
                          isSelected ? "text-[#C5A059]" : "text-neutral-400"
                        }`}
                      >
                        &rsaquo;
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-neutral-200/70 flex flex-col space-y-5">
            {secondaryLinks.map((link) => {
              const isSelected = activePillar === link.id;

              if (link.href) {
                return (
                  <Link
                    key={link.id}
                    href={`/${currentLocale}${link.href}`}
                    onClick={onClose}
                    className="text-[11px] tracking-[0.25em] font-normal text-neutral-600 hover:text-black transition-colors block uppercase"
                  >
                    {link.label}
                  </Link>
                );
              }

              const hasSubMenus =
                (NAVIGATION_TREE[link.id]?.sections?.length ?? 0) > 0;

              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => setActivePillar(link.id)}
                  className={`text-[11px] tracking-[0.25em] text-left uppercase flex justify-between items-center w-full transition-all duration-200 hover:text-black group cursor-pointer ${
                    isSelected
                      ? "text-black font-semibold pl-3 border-l-2 border-[#C5A059]"
                      : "text-neutral-600 font-normal border-l-2 border-transparent"
                  }`}
                >
                  <span>{link.label}</span>
                  {hasSubMenus && (
                    <span className="text-[10px] text-neutral-400 group-hover:translate-x-1 transition-transform">
                      &rsaquo;
                    </span>
                  )}
                </button>
              );
            })}

            {renderClientUtilities()}
          </div>
        </div>

        {/* ================= RIGHT EDITORIAL DIRECTORY ================= */}
        <div
          id="right-compartment-view"
          ref={desktopPanelRef}
          className="hidden md:flex md:flex-1 flex-col px-12 lg:px-16 pt-10 pb-14 overflow-y-auto bg-white relative"
        >
          <div className="flex items-center justify-between pb-6 mb-9 border-b border-neutral-200/70 w-full shrink-0">
            <h2 className="text-[11px] tracking-[0.32em] font-medium text-neutral-600 uppercase">
              {currentPillarData.title}
            </h2>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Menu"
              className="text-neutral-500 hover:text-black transition-colors p-1 cursor-pointer"
            >
              <svg
                className="w-5 h-5 stroke-[1.5]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {currentPillarData.featuredCampaign &&
            renderCampaignCard(
              currentPillarData.featuredCampaign,
              activePillar
            )}

          <div className="grid grid-cols-2 gap-x-12 lg:gap-x-14 gap-y-12 w-full pb-12">
            {currentPillarData.sections.map((subCat) => (
              <div key={subCat.slug} className="flex flex-col space-y-5">
                <div className="flex justify-between items-center border-b border-neutral-200/70 pb-2.5">
                  <Link
                    href={`/${currentLocale}/shop/${subCat.slug}`}
                    onClick={onClose}
                    className="text-[11.5px] tracking-[0.22em] font-medium text-neutral-950 uppercase hover:text-neutral-500 transition-colors"
                  >
                    {subCat.subCategoryName}
                  </Link>
                  <span className="text-[11px] text-neutral-400 select-none">
                    &rsaquo;
                  </span>
                </div>

                <ul className="flex flex-col space-y-3.5">
                  {subCat.subSubCategories.map((leaf) => (
                    <li key={leaf.slug}>
                      <Link
                        href={`/${currentLocale}/shop/${leaf.slug}`}
                        onClick={onClose}
                        className="text-[11px] tracking-[0.18em] font-normal text-neutral-700 hover:text-black hover:translate-x-1 transition-all duration-200 inline-block uppercase"
                      >
                        {leaf.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ================= MOBILE EDITORIAL DRILL-DOWN ================= */}
        <div className="flex md:hidden flex-col w-full h-full bg-white relative pt-16">
          <div className="absolute top-0 left-0 right-0 h-16 px-6 border-b border-neutral-200/70 flex items-center justify-between bg-white z-10">
            {mobileSubView ? (
              <button
                type="button"
                onClick={() => setMobileSubView(null)}
                className="text-[10.5px] tracking-[0.24em] uppercase font-medium flex items-center gap-2 text-neutral-950 cursor-pointer"
              >
                <span>&larr;</span> BACK
              </button>
            ) : (
              <span className="text-[11px] tracking-[0.3em] uppercase text-neutral-950 font-semibold">
                FIZAC
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              className="text-[10px] uppercase tracking-[0.24em] font-medium text-neutral-600 hover:text-black cursor-pointer"
            >
              Close
            </button>
          </div>

          <div ref={mobilePanelRef} className="flex-1 overflow-y-auto px-6 py-7">
            {!mobileSubView ? (
              <div className="flex flex-col space-y-6 pb-12">
                <div className="space-y-5 pb-6 border-b border-neutral-200/70">
                  {TABS_LIST.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActivePillar(tab.id);
                        setMobileSubView(tab.id);
                      }}
                      className="text-[12px] tracking-[0.22em] text-left uppercase font-normal flex justify-between items-center w-full py-2 text-neutral-950 cursor-pointer"
                    >
                      <span>{tab.label}</span>
                      <span className="text-neutral-400 text-xs">&rsaquo;</span>
                    </button>
                  ))}
                </div>

                <div className="space-y-5 pt-1">
                  {secondaryLinks.map((link) =>
                    link.href ? (
                      <Link
                        key={link.id}
                        href={`/${currentLocale}${link.href}`}
                        onClick={onClose}
                        className="text-[11px] tracking-[0.22em] uppercase font-normal text-neutral-700 block py-1.5"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => {
                          setActivePillar(link.id);
                          setMobileSubView(link.id);
                        }}
                        className="text-[11px] tracking-[0.22em] text-left uppercase font-normal flex justify-between items-center w-full py-1.5 text-neutral-700 cursor-pointer"
                      >
                        <span>{link.label}</span>
                        <span className="text-neutral-400 text-xs">&rsaquo;</span>
                      </button>
                    )
                  )}

                  {renderClientUtilities()}
                </div>
              </div>
            ) : (
              <div className="space-y-6 pb-12">
                <h3 className="text-[11px] uppercase tracking-[0.3em] text-neutral-600 font-medium border-b border-neutral-200/70 pb-3">
                  {currentPillarData.title}
                </h3>

                {currentPillarData.featuredCampaign &&
                  renderCampaignCard(
                    currentPillarData.featuredCampaign,
                    activePillar
                  )}

                <div className="flex flex-col space-y-8">
                  {currentPillarData.sections.map((subCat) => (
                    <div key={subCat.slug} className="flex flex-col space-y-3">
                      <Link
                        href={`/${currentLocale}/shop/${subCat.slug}`}
                        onClick={onClose}
                        className="text-[12px] uppercase tracking-[0.22em] font-medium text-neutral-950 flex justify-between items-center border-b border-neutral-200/70 pb-2"
                      >
                        <span>{subCat.subCategoryName}</span>
                        <span className="text-neutral-400 text-xs">&rsaquo;</span>
                      </Link>

                      <ul className="flex flex-col space-y-3">
                        {subCat.subSubCategories.map((leaf) => (
                          <li key={leaf.slug}>
                            <Link
                              href={`/${currentLocale}/shop/${leaf.slug}`}
                              onClick={onClose}
                              className="text-[11px] tracking-[0.18em] font-normal text-neutral-700 hover:text-black block py-1 uppercase"
                            >
                              {leaf.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}