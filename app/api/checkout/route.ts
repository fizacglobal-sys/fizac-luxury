import { NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabase';

export const dynamic = 'force-dynamic';

const AUTHORIZED_CURRENCIES = ['USD', 'EUR', 'GBP', 'NGN', 'CAD', 'AED', 'ZAR'] as const;
type CurrencyCode = (typeof AUTHORIZED_CURRENCIES)[number];

function sanitizeInput(text: string): string {
  if (!text) return '';
  return text.replace(/[^a-zA-Z0-9\-_]/g, '').trim();
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const productId = sanitizeInput(body?.productId ? String(body.productId) : '');
    const variantId = sanitizeInput(body?.variantId ? String(body.variantId) : '');
    const sku = sanitizeInput(body?.sku ? String(body.sku) : '');
    const currencyCode = String(body?.currencyCode ?? 'NGN').toUpperCase().trim() as CurrencyCode;

    if ((!productId && !variantId && !sku) || !currencyCode) {
      return NextResponse.json(
        { success: false, message: 'Validation Failure: Missing product/variant identifier.' },
        { status: 400 }
      );
    }

    if (!AUTHORIZED_CURRENCIES.includes(currencyCode)) {
      return NextResponse.json(
        { success: false, message: 'Security Warning: Unauthorized currency parameter rejected.' },
        { status: 403 }
      );
    }

    if (currencyCode !== 'NGN') {
      return NextResponse.json(
        {
          success: false,
          message: `Checkout currently supports NGN directly from product_variants.price_ngn (${currencyCode} conversion not yet configured).`,
        },
        { status: 422 }
      );
    }

    let query = supabase
      .from('product_variants')
      .select('id, product_id, sku, size_label, price_ngn, stock_qty, is_available')
      .eq('is_available', true);

    if (variantId) {
      query = query.eq('id', variantId);
    } else if (sku) {
      query = query.eq('sku', sku);
    } else {
      query = query.eq('product_id', productId);
    }

    const { data: variant, error } = await query.limit(1).maybeSingle();

    if (error) {
      console.error('[Checkout Variant Lookup Error]', error.message);
      return NextResponse.json(
        { success: false, message: 'Unable to verify product pricing.' },
        { status: 500 }
      );
    }

    const priceNgn = Number(variant?.price_ngn ?? 0);
    if (!variant || !Number.isFinite(priceNgn) || priceNgn <= 0) {
      return NextResponse.json(
        { success: false, message: 'Price verification failed: variant unavailable or unpriced.' },
        { status: 422 }
      );
    }

    if (typeof variant.stock_qty === 'number' && variant.stock_qty <= 0) {
      return NextResponse.json(
        { success: false, message: 'Variant is currently out of stock.' },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Market integrity check verified. Session cleared for generation.',
        checkoutSession: {
          productId: variant.product_id,
          variantId: variant.id,
          sku: variant.sku,
          sizeLabel: variant.size_label,
          currency: 'NGN',
          amount: priceNgn,
          // Paystack expects kobo (minor units) when you initialize payment:
          amountKobo: Math.round(priceNgn * 100),
        },
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error('[Checkout Route Error]', error);
    return NextResponse.json(
      { success: false, message: 'Critical Server Handshake Refused.' },
      { status: 500 }
    );
  }
}