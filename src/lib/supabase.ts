import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type {
  AffiliateProfile,
  Order,
  Product,
  UserShippingProfile,
} from '../types';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL ?? '').trim();
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim();

export function isSupabaseConfigured(): boolean {
  return (
    SUPABASE_URL.length > 0 &&
    SUPABASE_ANON_KEY.length > 0 &&
    SUPABASE_URL.startsWith('https://') &&
    !SUPABASE_URL.includes('YOUR_SUPABASE')
  );
}

export const supabase: SupabaseClient | null = isSupabaseConfigured()
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

/**
 * Safely fetches the public product catalog from Supabase if configured and seeded.
 * Returns null when Supabase is not configured or the table is empty so local defaults remain intact.
 */
export async function fetchProductsFromSupabase(): Promise<Product[] | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('products')
      .select('payload')
      .eq('is_active', true)
      .order('updated_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return null;
    }

    const parsed = data
      .map((row) => row.payload as Product | null)
      .filter((item): item is Product => Boolean(item && item.id && item.name));

    return parsed.length > 0 ? parsed : null;
  } catch {
    return null;
  }
}

export async function syncProductToSupabase(product: Product): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { error } = await supabase.from('products').upsert(
      {
        id: product.id,
        slug: product.slug,
        name: product.name,
        category: product.category,
        price: product.price,
        original_price: product.originalPrice ?? null,
        stock: product.stock,
        is_popular: product.isPopular,
        affiliate_enabled: product.affiliateEnabled !== false,
        affiliate_commission_rate: product.affiliateCommissionRate ?? 10,
        is_active: true,
        payload: product,
      },
      { onConflict: 'id' }
    );
    return !error;
  } catch {
    return false;
  }
}

export async function syncOrderToSupabase(order: Order): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { error } = await supabase.from('orders').upsert(
      {
        id: order.id,
        customer_name: order.customerName,
        customer_phone: order.customerPhone,
        customer_city: order.customerCity,
        customer_address: order.customerAddress,
        courier: order.courier,
        payment_method: order.paymentMethod,
        status: order.status,
        subtotal: order.subtotal,
        discount: order.discountAmount,
        shipping_cost: order.shippingCost,
        total: order.total,
        coupon_code: order.couponCode ?? null,
        affiliate_code: order.affiliateCode ?? null,
        affiliate_commission: order.affiliateCommissionAmount ?? 0,
        items: order.items,
        payload: order,
      },
      { onConflict: 'id' }
    );
    return !error;
  } catch {
    return false;
  }
}

export async function syncAffiliateToSupabase(
  affiliate: AffiliateProfile
): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { error } = await supabase.from('affiliates').upsert(
      {
        uid: affiliate.uid,
        display_name: affiliate.displayName,
        email: affiliate.email,
        photo_url: affiliate.photoURL ?? '',
        affiliate_code: affiliate.affiliateCode,
        commission_rate_percent: affiliate.commissionRatePercent,
        total_clicks: affiliate.totalClicks,
        total_conversions: affiliate.totalConversions,
        pending_commission: affiliate.pendingCommission,
        paid_commission: affiliate.paidCommission,
        bank_name: affiliate.bankName ?? '',
        bank_account_number: affiliate.bankAccountNumber ?? '',
        bank_account_name: affiliate.bankAccountName ?? '',
        payout_requested: Boolean(affiliate.payoutRequested),
      },
      { onConflict: 'uid' }
    );
    return !error;
  } catch {
    return false;
  }
}

export async function syncShippingProfileToSupabase(
  userUid: string,
  profile: UserShippingProfile
): Promise<boolean> {
  if (!supabase || !userUid) return false;
  try {
    const { error } = await supabase.from('user_shipping_profiles').upsert(
      {
        user_uid: userUid,
        customer_name: profile.customerName,
        customer_phone: profile.customerPhone,
        customer_city: profile.customerCity,
        customer_address: profile.customerAddress,
        preferred_courier: profile.preferredCourier,
        preferred_payment_method: profile.preferredPaymentMethod,
      },
      { onConflict: 'user_uid' }
    );
    return !error;
  } catch {
    return false;
  }
}
