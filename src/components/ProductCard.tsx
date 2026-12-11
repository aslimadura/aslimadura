import React, { useState } from 'react';
import { Heart, Check, ShoppingCart } from 'lucide-react';
import type { Product } from '../types';
import {
  calculateDiscountPercent,
  formatRupiah,
  generateProductSvgDataUri,
} from '../utils/commerce';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onSelect: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

/**
 * Memoized Modern-Minimalist Product Card:
 * - rounded-3xl card with crisp studio product photography and subtle hover lift (transform & opacity only, 60fps)
 * - Displays promo price + strikethrough original price (when promo is active) cleanly without crowding narrow mobile columns
 * - Uses a dedicated 44x44px circular Shopping Cart icon button (no '+ Beli' text overflow on mobile)
 */
export const ProductCard: React.FC<ProductCardProps> = React.memo(
  ({ product, isWishlisted, onSelect, onAddToCart, onToggleWishlist }) => {
    const [justAdded, setJustAdded] = useState(false);
    const [imgError, setImgError] = useState(false);

    const hasCustomPhoto = Boolean(product.customImageUrl && !imgError);
    const discountPercent = calculateDiscountPercent(
      product.price,
      product.originalPrice
    );
    const hasPromo =
      Boolean(product.originalPrice) &&
      (product.originalPrice as number) > product.price &&
      discountPercent > 0;

    const imageSrc = hasCustomPhoto
      ? product.customImageUrl!
      : generateProductSvgDataUri({
          title: product.name,
          subtitle: product.subcategory,
          primaryColor: product.visualConfig.primaryColor,
          accentColor: product.visualConfig.accentColor,
          capColor: product.visualConfig.capColor,
          formType: product.visualConfig.formType,
          badgeLabel: product.visualConfig.badgeLabel,
        });

    const handleQuickAdd = (e: React.MouseEvent) => {
      e.stopPropagation();
      onAddToCart(product);
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 650);
    };

    const handleHeartClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      onToggleWishlist(product.id);
    };

    return (
      <article
        onClick={() => onSelect(product.id)}
        className="group relative w-full min-w-0 rounded-3xl bg-white border border-slate-200/85 hover:border-[#2E8B57]/45 shadow-2xs hover:shadow-xl hover:shadow-[#113628]/10 overflow-hidden flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1 cursor-pointer select-none"
      >
        {/* Top Studio Image Canvas with explicit aspect-[4/3.5] to prevent CLS */}
        <div className="relative w-full aspect-[4/3.5] bg-[#E8F5EE] overflow-hidden">
          <img
            src={imageSrc}
            alt={product.name}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />

          {/* Subtle Bottom Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/15 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300"
          />

          {/* Top-Left Floating Wishlist Heart Button (44x44px tap target) */}
          <button
            type="button"
            onClick={handleHeartClick}
            aria-label={
              isWishlisted
                ? `Hapus ${product.name} dari Favorit`
                : `Simpan ${product.name} ke Favorit`
            }
            className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 min-h-[44px] min-w-[44px] w-11 h-11 rounded-full bg-white/92 backdrop-blur-md border border-white/70 shadow-xs flex items-center justify-center text-[#13221B]/80 hover:bg-white hover:text-[#113628] transition-transform duration-150 active:scale-90 cursor-pointer"
          >
            <Heart
              className={`w-4.5 h-4.5 sm:w-5 sm:h-5 transition-colors ${
                isWishlisted
                  ? 'fill-[#113628] text-[#113628]'
                  : 'text-[#13221B]/75'
              }`}
            />
          </button>

          {/* Subtle Compact Discount Tag (Top-Right, only when promo active) */}
          {hasPromo && (
            <span className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-10 px-2 py-0.5 rounded-lg bg-[#113628]/90 backdrop-blur-xs text-[#A7F3D0] text-[10px] sm:text-[11px] font-extrabold tabular-nums tracking-tight shadow-xs">
              -{discountPercent}%
            </span>
          )}
        </div>

        {/* Modern-Minimalist Info Deck & Precision Mobile Action Bar */}
        <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-2.5 bg-white min-w-0">
          <div className="min-w-0">
            <p className="text-[10px] sm:text-xs text-[#64748B] truncate font-semibold tracking-tight">
              {product.subcategory}
            </p>
            <h3 className="text-[13px] sm:text-[15px] font-extrabold text-[#13221B] leading-[1.3] line-clamp-2 min-h-[2.15rem] sm:min-h-[2.45rem] mt-0.5 group-hover:text-[#113628] transition-colors">
              {product.name}
            </h3>
          </div>

          {/* Dedicated Bottom Price Stack (Original Strikethrough + Promo Price) & Cart Icon Button */}
          <div className="pt-2 border-t border-slate-100 flex items-end justify-between gap-2 min-w-0">
            <div className="min-w-0 flex-1 space-y-0.5">
              {hasPromo && product.originalPrice ? (
                <p className="text-[10px] sm:text-xs text-slate-400 line-through font-semibold tabular-nums leading-none truncate">
                  {formatRupiah(product.originalPrice)}
                </p>
              ) : (
                <p className="text-[10px] sm:text-xs text-transparent select-none leading-none">
                  &nbsp;
                </p>
              )}
              <p className="text-[13px] sm:text-[16px] font-extrabold text-[#2E8B57] tabular-nums tracking-tight leading-tight truncate">
                {formatRupiah(product.price)}
              </p>
            </div>

            <button
              type="button"
              onClick={handleQuickAdd}
              title={`Tambah ${product.name} ke keranjang`}
              aria-label={`Tambah ${product.name} ke keranjang`}
              className={`min-h-[44px] min-w-[44px] w-11 h-11 rounded-full flex items-center justify-center text-white shadow-xs shadow-[#113628]/15 transition-all duration-200 active:scale-90 shrink-0 cursor-pointer ${
                justAdded
                  ? 'bg-[#2E8B57]'
                  : 'bg-[#113628] hover:bg-[#1b523d] group-hover:shadow-md'
              }`}
            >
              {justAdded ? (
                <Check className="w-4.5 h-4.5 stroke-[2.6]" />
              ) : (
                <ShoppingCart className="w-4.5 h-4.5 stroke-[2.2]" />
              )}
            </button>
          </div>
        </div>
      </article>
    );
  }
);

ProductCard.displayName = 'ProductCard';
