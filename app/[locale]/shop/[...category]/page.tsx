"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { GLOBAL_MARKET_MATRIX } from "../../../../middleware";
import { supabase } from "../../../../lib/supabase";

// ====================================================================
// 📦 HIGH-LUXURY BRAND ARRAY: FALLBACK FOR ITEMS NOT YET IN SUPABASE
// ====================================================================
const MASTER_FRONTEND_PRODUCTS: ProductItem[] = [
  {
    id: "10000000-0000-0000-0000-000000000001",
    name: "COLONIA DELUXE",
    slug: "colonia-deluxe",
    base_price: 18000,
    images: [
      "/images/img/fizac-colonia-deluxe-20ml-01.jpg",
      "/images/img/fizac-colonia-deluxe-20ml-02.jpg"
    ],
    pillar: "fragrance",
    category_slug: "pb-frag-mens"
  },
  {
    id: "10000000-0000-0000-0000-000000000002",
    name: "ELIXIR OF GODS",
    slug: "elixir-of-gods",
    base_price: 18000,
    images: [
      "/images/img/fizac-elixir-of-gods-20ml-01.jpg",
      "/images/img/fizac-elixir-of-gods-20ml-02.jpg",
      "/images/img/fizac-elixir-of-gods-20ml-03.jpg",
      "/images/img/fizac-elixir-of-gods-20ml-04.jpg",
      "/images/img/fizac-elixir-of-gods-100ml-01.jpg",
      "/images/img/fizac-elixir-of-gods-100ml-02.jpg",
      "/images/img/fizac-elixir-of-gods-100ml-03.jpg",
      "/images/img/fizac-elixir-of-gods-100ml-04.jpg",
      "/images/img/fizac-elixir-of-gods-100ml-05.jpg",
      "/images/img/fizac-elixir-of-gods-100ml-06.jpg"
    ],
    pillar: "fragrance",
    category_slug: "pb-frag-mens"
  },
  {
    id: "20000000-0000-0000-0000-000000000001",
    name: "THE OBSIDIAN MOCHA OVERCOAT",
    slug: "obsidian-mocha-overcoat",
    base_price: 155000,
    images: ["/images/img/Brown overcoat 1.jpg", "/images/img/Brown overcoat 2.jpg"],
    pillar: "fashion",
    category_slug: "men-jackets-coats"
  },
  {
    id: "30000000-0000-0000-0000-000000000001",
    name: "THE NOIR LUG-SOLE CHELSEA BOOT",
    slug: "noir-lug-sole-chelsea-boot",
    base_price: 95000,
    images: ["/images/img/Black chelsea boot 2.jpg", "/images/img/product4.jpg"],
    pillar: "fashion",
    category_slug: ["men-shoes", "men-shoes-view-all", "men-boots-ankle-boots"]
  },
  {
    id: "30000000-0000-0000-0000-000000000002",
    name: "THE FIZAC SIGNATURE DUFFLE BAG",
    slug: "the-fizac-signature-duffle-bag",
    base_price: 110000,
    images: [
      "/images/img/product13.jpg",
      "/images/img/product14.jpg",
      "/images/img/product18.jpg"
    ],
    pillar: "fashion",
    category_slug: [
      "bags",
      "travel",
      "luggage",
      "duffle",
      "men-bags-view-all",
      "men-bags",
      "men-top-handles-bags",
      "men-shoulder-bags",
      "men-crossbody-bags",
      "men-travel",
      "men-travel-view-all",
      "men-travel-bags",
      "men-luggage-carry-on",
      "travel-group-women",
      "travel-women-view-all",
      "travel-women-luggage",
      "travel-women-bags",
      "travel-group-men",
      "travel-men-view-all",
      "travel-men-luggage",
      "travel-men-bags"
    ]
  },
  {
    id: "30000000-0000-0000-0000-000000000003",
    name: "FIZAC BOSTON CLOG SUEDE",
    slug: "fizac-boston-clog-suede",
    base_price: 87000,
    pillar: "fashion",
    images: [
      "/images/img/ADXD6032.jpg",
      "/images/img/KXOZ1439.JPG",
      "/images/img/CUXL6501.JPG"
    ],
    category_slug: [
      "men-shoes",
      "men-shoes-view-all",
      "men-sandals-mules",
      "clogs",
      "mules",
      "slippers"
    ]
  },
  {
    id: "20000000-0000-0000-0000-000000000002",
    name: "WHITE PINSTRIPE EMBROIDERED AGBADA SET",
    slug: "white-pinstripe-embroidered-agbada-set",
    base_price: 185000,
    pillar: "fashion",
    category_slug: [
      "men-dresses",
      "men-ready-to-wear-view-all",
      "men-ready-to-wear",
      "men-new-in",
      "men-new-in-view-all"
    ],
    images: [
      "/images/img/product5.jpg",
      "/images/img/CBHA8600.JPG"
    ],
    product_description:
      "Command attention with refined traditional prestige in this classic White Pinstripe Embroidered Agbada Set."
  }
];

const JOURNAL_IMAGES = [
  {
    src: "/images/img/Journal image.JPG",
    alt: "House of Fizac Journal Cover"
  },
  {
    src: "/images/img/Journal 2 image.JPG",
    alt: "House of Fizac Journal Spread Two"
  },
  {
    src: "/images/img/Journal 3 image.JPG",
    alt: "House of Fizac Journal Spread Three"
  }
];

const JOURNAL_PDF_URL = "/docs/House_of_Fizac_Journal_Vol_1_v2.pdf";
const JOURNAL_PDF_FILENAME = "House_of_Fizac_Journal_Vol_1_v2.pdf";

interface ProductVariant {
  id: string;
  sku: string | null;
  size_label: string | null;
  price_ngn: number;
  stock_qty: number;
  is_available: boolean;
  images: string[];
  sort_order: number;
}

interface ProductItem {
  id: string;
  name: string;
  slug: string;
  base_price: number;
  images: string[];
  category_slug: string | string[];
  pillar: string;
  product_description?: string;
  product_variants?: ProductVariant[];
}

export default function CategoryShelfPage() {
  const params = useParams();
  const currentLocale = typeof params?.locale === "string" ? params.locale.toLowerCase() : "ng";

  const categorySegments = Array.isArray(params?.category)
    ? params.category
    : typeof params?.category === "string"
      ? [params.category]
      : [];

  const pathString = categorySegments.join("/").toLowerCase();
  const isHouseOfFizacJournal =
    pathString.includes("wrd-group-house") || pathString.includes("house-of-fizac");

  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState<boolean>(!isHouseOfFizacJournal);

  useEffect(() => {
    if (isHouseOfFizacJournal) {
      setLoading(false);
      return;
    }

    let isMounted = true;

    async function fetchBoutiqueInventory() {
      try {
        setLoading(true);

        let catalog: ProductItem[] = [...MASTER_FRONTEND_PRODUCTS];

        const { data: dbProducts, error } = await supabase
          .from("products")
          .select(
            `
            id,
            name,
            slug,
            base_price,
            images,
            pillar,
            category_slug,
            product_description,
            product_variants (
              id,
              sku,
              size_label,
              price_ngn,
              stock_qty,
              is_available,
              images,
              sort_order
            )
          `
          )
          .eq("is_active", true);

        if (!error && Array.isArray(dbProducts) && dbProducts.length > 0) {
          const mergedMap = new Map<string, ProductItem>();

          for (const item of catalog) {
            mergedMap.set(item.slug.toLowerCase(), item);
          }

          for (const row of dbProducts as ProductItem[]) {
            if (!row.slug) continue;
            const key = row.slug.toLowerCase();
            const existing = mergedMap.get(key);

            mergedMap.set(key, {
              ...existing,
              ...row,
              images:
                Array.isArray(row.images) && row.images.length > 0
                  ? row.images
                  : existing?.images || [],
              category_slug:
                row.category_slug &&
                ((Array.isArray(row.category_slug) && row.category_slug.length > 0) ||
                  (typeof row.category_slug === "string" && row.category_slug.trim().length > 0))
                  ? row.category_slug
                  : existing?.category_slug || [],
              product_variants: Array.isArray(row.product_variants)
                ? [...row.product_variants].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
                : []
            });
          }

          catalog = Array.from(mergedMap.values());
        } else if (error) {
          console.warn("Supabase fetch fallback engaged:", error.message);
        }

        if (!isMounted) return;

        const lastSegment = (categorySegments[categorySegments.length - 1] || "").toLowerCase();

        if (categorySegments.length > 0) {
          const items = catalog.filter((p) => {
            const productCategories = Array.isArray(p.category_slug)
              ? p.category_slug.map((s) => s.toLowerCase())
              : [String(p.category_slug || "").toLowerCase()];

            return productCategories.some((slug) => {
              return (
                slug === lastSegment ||
                categorySegments.some((seg) => seg.toLowerCase() === slug) ||
                (slug.length > 0 && pathString.includes(slug))
              );
            });
          });

          if (items.length > 0) {
            setProducts(items);
            return;
          }
        }

        if (
          pathString.includes("haute-parfumerie") ||
          pathString.includes("pb-frag-view-all") ||
          pathString.includes("fragrance")
        ) {
          setProducts(catalog.filter((p) => p.pillar === "fragrance"));
          return;
        }

        if (
          pathString.includes("ready-to-wear") ||
          pathString.includes("clothing") ||
          pathString.includes("fashion")
        ) {
          setProducts(catalog.filter((p) => p.pillar === "fashion"));
          return;
        }

        if (pathString === "all" || pathString === "collections" || pathString === "view-all") {
          setProducts(catalog);
          return;
        }

        setProducts([]);
      } catch (err) {
        console.error("Storefront compilation exception error details:", err);
        if (isMounted) setProducts([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchBoutiqueInventory();

    return () => {
      isMounted = false;
    };
  }, [isHouseOfFizacJournal, pathString]);

  const getDisplayPricing = (item: ProductItem) => {
    const activeVariants = (item.product_variants || []).filter(
      (v) => v.is_available !== false && v.price_ngn > 0
    );

    if (activeVariants.length > 0) {
      const prices = activeVariants.map((v) => v.price_ngn);
      const minPrice = Math.min(...prices);
      const hasRange = Math.max(...prices) > minPrice;
      const firstVariantImages = activeVariants[0]?.images;
      const images =
        Array.isArray(firstVariantImages) && firstVariantImages.length > 0
          ? firstVariantImages
          : item.images;

      return { amount: minPrice, hasRange, images };
    }

    return { amount: item.base_price, hasRange: false, images: item.images };
  };

  const getLocalizedPrice = (amountInNaira: number, localeKey: string) => {
    const market = GLOBAL_MARKET_MATRIX[localeKey] || GLOBAL_MARKET_MATRIX["int"];
    let languageFormattingCode = `en-${market.localeCode.toUpperCase()}`;
    if (market.localeCode === "ng") languageFormattingCode = "en-NG";

    const exchangeRates: Record<string, number> = {
      NGN: 1, USD: 0.00073, EUR: 0.00070, GBP: 0.00060, BSD: 0.00063, CAD: 0.00085,
      MXN: 0.01200, PAB: 0.00063, ARS: 0.55000, BRL: 0.00330, CLP: 0.58000, COP: 2.65000,
      UYU: 0.02500, BGN: 0.00110, CZK: 0.01450, DKK: 0.00440, NOK: 0.00680, PLN: 0.00260,
      RON: 0.00290, SEK: 0.00670, CHF: 0.00056, TRY: 0.02100, AUD: 0.00096, CNY: 0.00450,
      HKD: 0.00490, IDR: 9.85000, JPY: 0.09600, MOP: 0.00510, MYR: 0.00280, NZD: 0.00105,
      PHP: 0.03600, SGD: 0.00084, KRW: 0.85000, TWD: 0.02000, THB: 0.02200, VND: 15.60000,
      INR: 0.05200, KZT: 0.28000, BHD: 0.00023, KWD: 0.00019, QAR: 0.00230, SAR: 0.00230,
      AED: 0.00230, MAD: 0.00630, ZAR: 0.01100, EGP: 0.03000, DZD: 0.08400, XOF: 0.39000,
      TND: 0.00190, GHS: 0.00920, XAF: 0.39000
    };

    const targetCurrency = market.currency || "USD";
    const conversionFactor = exchangeRates[targetCurrency] !== undefined ? exchangeRates[targetCurrency] : 0.00073;

    try {
      return new Intl.NumberFormat(languageFormattingCode, {
        style: "currency",
        currency: targetCurrency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(amountInNaira * conversionFactor);
    } catch {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: targetCurrency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(amountInNaira * conversionFactor);
    }
  };

  const getPageHeadline = () => {
    if (categorySegments.length === 0) return "Collections";
    const displayTitle = categorySegments[categorySegments.length - 1];
    return displayTitle.toString().replace(/-/g, " ");
  };

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-white flex items-center justify-center">
        <span className="text-[11px] tracking-[0.3em] uppercase text-neutral-400 animate-pulse">
          Sifting House Archive...
        </span>
      </div>
    );
  }

  if (isHouseOfFizacJournal) {
    return (
      <main className="w-full min-h-screen bg-white text-black font-sans pt-28 pb-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-[9px] tracking-[0.3em] text-neutral-400 font-bold uppercase mb-2">
              WORLD OF FIZAC · HOUSE JOURNAL
            </span>
            <h1 className="text-[22px] sm:text-[28px] tracking-[0.2em] font-light uppercase text-neutral-950">
              HOUSE OF FIZAC JOURNAL · VOL. 1
            </h1>
            <div className="w-8 h-[1px] bg-neutral-900/20 mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {JOURNAL_IMAGES.map((img) => (
              <div
                key={img.src}
                className="w-full aspect-[3/4] bg-neutral-50 overflow-hidden border border-neutral-100"
              >
                <img
                  src={encodeURI(img.src)}
                  alt={img.alt}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-center text-center">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={JOURNAL_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 bg-neutral-950 text-white text-[11px] tracking-[0.22em] uppercase hover:bg-neutral-800 transition-colors"
              >
                Read Journal (PDF)
              </a>
              <a
                href={JOURNAL_PDF_URL}
                download={JOURNAL_PDF_FILENAME}
                className="px-7 py-3.5 border border-neutral-900 text-neutral-950 text-[11px] tracking-[0.22em] uppercase hover:bg-neutral-100 transition-colors"
              >
                Download PDF
              </a>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full min-h-screen bg-white text-black font-sans pt-28 pb-32">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">

        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-[9px] tracking-[0.3em] text-neutral-400 font-bold uppercase mb-2">
            FIZAC SELECTION
          </span>
          <h1 className="text-[22px] sm:text-[28px] tracking-[0.2em] font-light uppercase text-neutral-950">
            {getPageHeadline()}
          </h1>
          <div className="w-8 h-[1px] bg-neutral-900/20 mt-5" />
          <span className="text-[10px] tracking-[0.15em] text-neutral-400 uppercase mt-3 font-mono font-medium">
            {products.length} Items Found
          </span>
        </div>

        {products.length === 0 ? (
          <div className="w-full py-16 text-center">
            <p className="text-[12px] tracking-[0.15em] uppercase text-neutral-400 font-light">
              No creations are currently staged under this selection.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {products.map((item) => {
              const { amount, hasRange, images } = getDisplayPricing(item);

              return (
                <Link
                  key={item.id}
                  href={`/${currentLocale}/product/${item.slug || item.id}`}
                  className="group flex flex-col cursor-pointer select-none"
                >
                  <div className="w-full aspect-[3/4] bg-neutral-50 overflow-hidden mb-4 border border-neutral-100/60 relative">
                    <img
                      src={images?.[0] || "/images/img/placeholder.jpg"}
                      alt={item.name}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    {images?.[1] && (
                      <img
                        src={images[1]}
                        alt={`${item.name} alternate view`}
                        className="w-full h-full object-cover object-center absolute inset-0 opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100"
                      />
                    )}
                  </div>
                  <div className="px-1 flex flex-col space-y-1.5">
                    <h3 className="text-[12px] tracking-[0.12em] font-medium text-neutral-800 uppercase line-clamp-1">
                      {item.name}
                    </h3>
                    <span className="text-[12px] tracking-[0.1em] font-semibold text-neutral-900 font-mono">
                      {hasRange ? `From ${getLocalizedPrice(amount, currentLocale)}` : getLocalizedPrice(amount, currentLocale)}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}