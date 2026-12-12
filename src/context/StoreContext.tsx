import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  INITIAL_ARTICLES,
  INITIAL_COUPONS,
  INITIAL_FAQS,
  INITIAL_HERO_BANNERS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_STORE_SETTINGS,
} from '../data/seedData';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import {
  fetchProductsFromSupabase,
  isSupabaseConfigured,
  syncAffiliateToSupabase,
  syncOrderToSupabase,
  syncProductToSupabase,
  syncShippingProfileToSupabase,
} from '../lib/supabase';
import type {
  ActivePage,
  AffiliateCommissionRecord,
  AffiliateProfile,
  BenefitCategory,
  CartItem,
  Coupon,
  FAQItem,
  HerbalArticle,
  HeroBanner,
  Order,
  OrderStatus,
  Product,
  StoreSettings,
  UserShippingProfile,
  VariantFormType,
} from '../types';
import {
  ADMIN_WHATSAPP_NUMBER,
  calculateOrderAffiliateCommission,
  calculateUnitPrice,
  generateAffiliateCode,
  normalizeWhatsAppNumber,
} from '../utils/commerce';

const STORAGE_KEYS = {
  PRODUCTS: 'asli_madura_products_v4',
  CART: 'asli_madura_cart_v4',
  WISHLIST: 'asli_madura_wishlist_v4',
  ORDERS: 'asli_madura_orders_v4',
  COUPONS: 'asli_madura_coupons_v4',
  BANNERS: 'asli_madura_banners_v4',
  ARTICLES: 'asli_madura_articles_v4',
  SETTINGS: 'asli_madura_settings_v4',
  AFFILIATES: 'asli_madura_affiliates_v4',
  CURRENT_AFFILIATE: 'asli_madura_current_affiliate_v4',
  AFFILIATE_COMMISSIONS: 'asli_madura_affiliate_commissions_v4',
  ACTIVE_REFERRAL: 'asli_madura_active_referral_v4',
  SHIPPING_PROFILE: 'asli_madura_shipping_profile_v5',
  PREFERRED_COUPON: 'asli_madura_preferred_coupon_v4',
  TERMS_ACCEPTED: 'asli_madura_terms_accepted_v1',
};

const INITIAL_SHIPPING_PROFILE: UserShippingProfile = {
  customerName: '',
  customerPhone: '',
  customerCity: '',
  customerAddress: '',
  preferredCourier: 'J&T Express',
  preferredPaymentMethod: 'QRIS Instan',
  updatedAt: '',
};

const INITIAL_AFFILIATES: AffiliateProfile[] = [
  {
    uid: 'google-mitra-aufa-01',
    displayName: 'Aufa Imiliyana (Mitra Utama)',
    email: 'aufa.imiliyana@gmail.com',
    photoURL: '',
    affiliateCode: 'MADURA-AUF001',
    commissionRatePercent: 10,
    totalClicks: 48,
    totalConversions: 9,
    pendingCommission: 145000,
    paidCommission: 420000,
    bankName: 'BCA',
    bankAccountNumber: '0882194401',
    bankAccountName: 'Aufa Imiliyana',
    payoutRequested: true,
    createdAt: '2026-11-20 09:00 WIB',
    updatedAt: '2026-11-23 07:00 WIB',
  },
  {
    uid: 'google-mitra-rina-02',
    displayName: 'Hj. Rina Sumenep',
    email: 'rina.sumenep@gmail.com',
    photoURL: '',
    affiliateCode: 'MADURA-RIN002',
    commissionRatePercent: 10,
    totalClicks: 29,
    totalConversions: 5,
    pendingCommission: 82500,
    paidCommission: 195000,
    bankName: 'DANA',
    bankAccountNumber: '081234567890',
    bankAccountName: 'Hj. Rina Sumenep',
    payoutRequested: false,
    createdAt: '2026-11-21 14:20 WIB',
    updatedAt: '2026-11-23 06:30 WIB',
  },
];

const INITIAL_COMMISSION_RECORDS: AffiliateCommissionRecord[] = [
  {
    id: 'COM-9012',
    orderId: 'JAM-84210',
    affiliateCode: 'MADURA-AUF001',
    affiliateUid: 'google-mitra-aufa-01',
    customerName: 'Ibu Nadia Kusuma',
    orderTotal: 245000,
    commissionAmount: 24500,
    status: 'Pending',
    createdAt: '2026-11-22 15:40 WIB',
  },
  {
    id: 'COM-9011',
    orderId: 'JAM-83904',
    affiliateCode: 'MADURA-RIN002',
    affiliateUid: 'google-mitra-rina-02',
    customerName: 'Bapak Hendra Wijaya',
    orderTotal: 310000,
    commissionAmount: 31000,
    status: 'Cair',
    createdAt: '2026-11-21 11:15 WIB',
  },
];

function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

interface ToastNotification {
  id: number;
  message: string;
  type: 'success' | 'info';
}

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  wishlistIds: string[];
  orders: Order[];
  coupons: Coupon[];
  heroBanners: HeroBanner[];
  articles: HerbalArticle[];
  faqs: FAQItem[];
  storeSettings: StoreSettings;
  activePage: ActivePage;
  selectedProductId: string;
  selectedCategory: BenefitCategory;
  searchQuery: string;
  isCartDrawerOpen: boolean;
  isSideMenuOpen: boolean;
  cartBounceTick: number;
  toast: ToastNotification | null;
  isAdminUnlocked: boolean;

  // Google Auth & Automatic Affiliate System
  currentAffiliate: AffiliateProfile | null;
  affiliates: AffiliateProfile[];
  affiliateCommissions: AffiliateCommissionRecord[];
  activeReferralCode: string;
  isAffiliateModalOpen: boolean;
  isGoogleLoginPromptOpen: boolean;
  hasAcceptedTerms: boolean;
  isAuthLoading: boolean;
  shippingProfile: UserShippingProfile;
  preferredCouponCode: string;
  setIsAffiliateModalOpen: (open: boolean) => void;
  setIsGoogleLoginPromptOpen: (open: boolean) => void;
  acceptTerms: () => void;
  setActiveReferralCode: (code: string) => void;
  setPreferredCouponCode: (code: string) => void;
  saveShippingProfile: (profile: Omit<UserShippingProfile, 'updatedAt'>) => void;
  simulateAffiliateReferralClick: () => void;
  loginWithGoogle: () => Promise<void>;
  loginWithQuickGoogleAccount: (customName?: string, customEmail?: string) => void;
  logoutUser: () => Promise<void>;
  updateAffiliatePayoutInfo: (info: {
    bankName: string;
    bankAccountNumber: string;
    bankAccountName: string;
  }) => Promise<void>;
  requestAffiliatePayout: () => Promise<void>;
  approveAffiliatePayout: (affiliateUid: string) => Promise<void>;

  // Navigation & UI
  navigateTo: (page: ActivePage, productId?: string) => void;
  openProductDetail: (productId: string) => void;
  setSelectedCategory: (cat: BenefitCategory) => void;
  setSearchQuery: (q: string) => void;
  setIsCartDrawerOpen: (open: boolean) => void;
  setIsSideMenuOpen: (open: boolean) => void;
  showToast: (message: string, type?: 'success' | 'info') => void;
  setIsAdminUnlocked: (unlocked: boolean) => void;

  // Cart & Wishlist Actions
  addToCart: (
    product: Product,
    variantName?: VariantFormType,
    sizeLabel?: string,
    quantity?: number,
    openDrawer?: boolean
  ) => void;
  updateCartQuantity: (cartItemId: string, delta: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  reorderItems: (order: Order) => void;

  // Checkout & Product Review Actions
  placeOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>) => Order;
  addProductReview: (
    productId: string,
    reviewInput: {
      rating: number;
      comment: string;
      author?: string;
      city?: string;
    }
  ) => void;

  // Admin CRUD Actions
  saveProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  updateOrderStatus: (
    orderId: string,
    status: OrderStatus,
    trackingNumber?: string
  ) => void;
  saveHeroBanner: (banner: HeroBanner) => void;
  saveCoupon: (coupon: Coupon) => void;
  deleteCoupon: (code: string) => void;
  saveArticle: (article: HerbalArticle) => void;
  deleteArticle: (articleId: string) => void;
  updateStoreSettings: (settings: StoreSettings) => void;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextType | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const cached = loadFromStorage<Product[]>(
      STORAGE_KEYS.PRODUCTS,
      INITIAL_PRODUCTS
    );
    const seedById = new Map(INITIAL_PRODUCTS.map((p) => [p.id, p]));
    const upgradedCached = cached.map((item) => {
      const seed = seedById.get(item.id);
      if (!seed) return item;
      const needsReviewUpgrade =
        !Array.isArray(item.reviews) ||
        item.reviews.length < 55 ||
        (item.reviewCount ?? 0) < 1000;
      if (!needsReviewUpgrade) return item;
      const seedCommentSet = new Set(
        seed.reviews.map((r) => r.comment.trim())
      );
      const userSubmittedReviews = (item.reviews ?? []).filter(
        (r) => r.comment && !seedCommentSet.has(r.comment.trim())
      );
      return {
        ...item,
        rating: seed.rating,
        reviewCount: Math.max(
          seed.reviewCount + userSubmittedReviews.length,
          item.reviewCount ?? 0
        ),
        reviews: [...userSubmittedReviews, ...seed.reviews],
      };
    });
    const cachedIds = new Set(upgradedCached.map((p) => p.id));
    const missingSeedProducts = INITIAL_PRODUCTS.filter(
      (p) => !cachedIds.has(p.id)
    );
    return missingSeedProducts.length > 0
      ? [...upgradedCached, ...missingSeedProducts]
      : upgradedCached;
  });
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.CART, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadFromStorage(STORAGE_KEYS.WISHLIST, [
      'jamu-empot-super',
      'jamu-sehat-lelaki',
    ])
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    loadFromStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS)
  );
  const [coupons, setCoupons] = useState<Coupon[]>(() =>
    loadFromStorage(STORAGE_KEYS.COUPONS, INITIAL_COUPONS)
  );
  const [heroBanners, setHeroBanners] = useState<HeroBanner[]>(() =>
    loadFromStorage(STORAGE_KEYS.BANNERS, INITIAL_HERO_BANNERS)
  );
  const [articles, setArticles] = useState<HerbalArticle[]>(() =>
    loadFromStorage(STORAGE_KEYS.ARTICLES, INITIAL_ARTICLES)
  );
  const [storeSettings, setStoreSettings] = useState<StoreSettings>(() => {
    const loaded = loadFromStorage(
      STORAGE_KEYS.SETTINGS,
      INITIAL_STORE_SETTINGS
    );
    const normalizedAddress =
      !loaded.address || loaded.address.includes('Jl. Trunojoyo')
        ? 'Kabupaten Pamekasan, Provinsi Jawa Timur.'
        : loaded.address;
    const rawWa = (loaded.whatsappNumber || '').replace(/\D/g, '');
    const normalizedWhatsapp =
      !rawWa || rawWa === '6281234567890' || rawWa === '081234567890'
        ? ADMIN_WHATSAPP_NUMBER
        : normalizeWhatsAppNumber(loaded.whatsappNumber);
    const normalizedPromo =
      loaded.promoAnnouncement?.includes('Gratis Ongkir se-Jawa Timur')
        ? ''
        : (loaded.promoAnnouncement ?? '');
    return {
      ...INITIAL_STORE_SETTINGS,
      ...loaded,
      promoAnnouncement: normalizedPromo,
      whatsappNumber: normalizedWhatsapp,
      address: normalizedAddress,
      affiliateCommissionPercent: loaded.affiliateCommissionPercent ?? 10,
    };
  });

  const [shippingProfile, setShippingProfile] = useState<UserShippingProfile>(
    () =>
      loadFromStorage(
        STORAGE_KEYS.SHIPPING_PROFILE,
        INITIAL_SHIPPING_PROFILE
      )
  );
  const [preferredCouponCode, setPreferredCouponCode] = useState<string>(() =>
    loadFromStorage(STORAGE_KEYS.PREFERRED_COUPON, '')
  );

  const [affiliates, setAffiliates] = useState<AffiliateProfile[]>(() =>
    loadFromStorage(STORAGE_KEYS.AFFILIATES, INITIAL_AFFILIATES)
  );
  const [currentAffiliate, setCurrentAffiliate] =
    useState<AffiliateProfile | null>(() =>
      loadFromStorage<AffiliateProfile | null>(
        STORAGE_KEYS.CURRENT_AFFILIATE,
        null
      )
    );
  const [affiliateCommissions, setAffiliateCommissions] = useState<
    AffiliateCommissionRecord[]
  >(() =>
    loadFromStorage(
      STORAGE_KEYS.AFFILIATE_COMMISSIONS,
      INITIAL_COMMISSION_RECORDS
    )
  );
  const [activeReferralCode, setActiveReferralCode] = useState<string>(() =>
    loadFromStorage(STORAGE_KEYS.ACTIVE_REFERRAL, '')
  );
  const [isAffiliateModalOpen, setIsAffiliateModalOpenState] =
    useState<boolean>(false);
  const [isGoogleLoginPromptOpen, setIsGoogleLoginPromptOpen] =
    useState<boolean>(false);
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState<boolean>(() =>
    loadFromStorage<boolean>(STORAGE_KEYS.TERMS_ACCEPTED, false)
  );
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(false);

  const acceptTerms = useCallback(() => {
    setHasAcceptedTerms(true);
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.TERMS_ACCEPTED,
        JSON.stringify(true)
      );
    } catch {
      // ignore
    }
  }, []);

  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>(
    INITIAL_PRODUCTS[0].id
  );
  const [selectedCategory, setSelectedCategory] =
    useState<BenefitCategory>('Populer');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);
  const [isSideMenuOpen, setIsSideMenuOpen] = useState<boolean>(false);
  const [cartBounceTick, setCartBounceTick] = useState<number>(0);
  const [toast, setToast] = useState<ToastNotification | null>(null);
  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(false);

  // Sync to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.PRODUCTS,
        JSON.stringify(products)
      );
    } catch {
      // ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.WISHLIST,
        JSON.stringify(wishlistIds)
      );
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.COUPONS,
        JSON.stringify(coupons)
      );
    } catch {
      // ignore
    }
  }, [coupons]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.BANNERS,
        JSON.stringify(heroBanners)
      );
    } catch {
      // ignore
    }
  }, [heroBanners]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.ARTICLES,
        JSON.stringify(articles)
      );
    } catch {
      // ignore
    }
  }, [articles]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.SETTINGS,
        JSON.stringify(storeSettings)
      );
    } catch {
      // ignore
    }
  }, [storeSettings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.AFFILIATES,
        JSON.stringify(affiliates)
      );
    } catch {
      // ignore
    }
  }, [affiliates]);

  useEffect(() => {
    try {
      if (currentAffiliate) {
        window.localStorage.setItem(
          STORAGE_KEYS.CURRENT_AFFILIATE,
          JSON.stringify(currentAffiliate)
        );
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.CURRENT_AFFILIATE);
      }
    } catch {
      // ignore
    }
  }, [currentAffiliate]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.AFFILIATE_COMMISSIONS,
        JSON.stringify(affiliateCommissions)
      );
    } catch {
      // ignore
    }
  }, [affiliateCommissions]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.ACTIVE_REFERRAL,
        JSON.stringify(activeReferralCode)
      );
    } catch {
      // ignore
    }
  }, [activeReferralCode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.SHIPPING_PROFILE,
        JSON.stringify(shippingProfile)
      );
    } catch {
      // ignore
    }
  }, [shippingProfile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.PREFERRED_COUPON,
        JSON.stringify(preferredCouponCode)
      );
    } catch {
      // ignore
    }
  }, [preferredCouponCode]);

  // Optional Supabase remote catalog hydration when VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY are configured
  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    let cancelled = false;
    void fetchProductsFromSupabase().then((remoteProducts) => {
      if (!cancelled && remoteProducts && remoteProducts.length > 0) {
        setProducts(remoteProducts);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const showToast = useCallback(
    (message: string, type: 'success' | 'info' = 'success') => {
      const id = Date.now();
      setToast({ id, message, type });
      window.setTimeout(() => {
        setToast((prev) => (prev?.id === id ? null : prev));
      }, 2800);
    },
    []
  );

  // Upsert affiliate into local state list & currentAffiliate
  const syncLocalAffiliateProfile = useCallback(
    (profile: AffiliateProfile) => {
      setCurrentAffiliate(profile);
      setAffiliates((prev) => {
        const idx = prev.findIndex(
          (a) =>
            a.uid === profile.uid || a.affiliateCode === profile.affiliateCode
        );
        if (idx > -1) {
          const next = [...prev];
          next[idx] = profile;
          return next;
        }
        return [profile, ...prev];
      });
    },
    []
  );

  // Detect ?ref=MADURA-XXXX on initial load and attribute click
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const refParam = params.get('ref')?.toUpperCase().trim();
    if (refParam && refParam.length >= 4) {
      setActiveReferralCode(refParam);
      setAffiliates((prev) =>
        prev.map((aff) =>
          aff.affiliateCode.toUpperCase() === refParam
            ? { ...aff, totalClicks: aff.totalClicks + 1 }
            : aff
        )
      );
      setCurrentAffiliate((prev) =>
        prev && prev.affiliateCode.toUpperCase() === refParam
          ? { ...prev, totalClicks: prev.totalClicks + 1 }
          : prev
      );
    }
  }, []);

  // Listen to Firebase Auth state & auto-provision Firestore /affiliates/{uid}
  useEffect(() => {
    let unsubSnapshot: (() => void) | null = null;

    const unsubAuth = onAuthStateChanged(auth, async (fbUser: User | null) => {
      if (unsubSnapshot) {
        unsubSnapshot();
        unsubSnapshot = null;
      }

      if (!fbUser) {
        return;
      }

      const uid = fbUser.uid;
      const displayName =
        fbUser.displayName || fbUser.email?.split('@')[0] || 'Mitra Asli Madura';
      const email = fbUser.email || 'mitra@aslimadura.id';
      const photoURL = fbUser.photoURL || '';
      const affiliateCode = generateAffiliateCode(displayName, uid);
      const nowStr = `${new Date().toISOString().slice(0, 10)} ${new Date()
        .toTimeString()
        .slice(0, 5)} WIB`;

      const affiliateDocRef = doc(db, 'affiliates', uid);

      try {
        const snap = await getDoc(affiliateDocRef);
        if (!snap.exists()) {
          await setDoc(affiliateDocRef, {
            uid,
            displayName: displayName.slice(0, 100),
            email: email.slice(0, 150),
            photoURL: photoURL.slice(0, 500),
            affiliateCode,
            commissionRatePercent: 10,
            totalClicks: 0,
            totalConversions: 0,
            pendingCommission: 0,
            paidCommission: 0,
            bankName: 'BCA',
            bankAccountNumber: '',
            bankAccountName: displayName.slice(0, 100),
            payoutRequested: false,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.WRITE, `affiliates/${uid}`);
        } catch {
          // Fallback to local profile if offline or unverified email
        }
      }

      unsubSnapshot = onSnapshot(
        affiliateDocRef,
        (docSnap) => {
          if (docSnap.exists()) {
            const d = docSnap.data();
            const profile: AffiliateProfile = {
              uid: d.uid || uid,
              displayName: d.displayName || displayName,
              email: d.email || email,
              photoURL: d.photoURL || photoURL,
              affiliateCode: d.affiliateCode || affiliateCode,
              commissionRatePercent:
                typeof d.commissionRatePercent === 'number'
                  ? d.commissionRatePercent
                  : 10,
              totalClicks:
                typeof d.totalClicks === 'number' ? d.totalClicks : 0,
              totalConversions:
                typeof d.totalConversions === 'number' ? d.totalConversions : 0,
              pendingCommission:
                typeof d.pendingCommission === 'number'
                  ? d.pendingCommission
                  : 0,
              paidCommission:
                typeof d.paidCommission === 'number' ? d.paidCommission : 0,
              bankName: d.bankName || 'BCA',
              bankAccountNumber: d.bankAccountNumber || '',
              bankAccountName: d.bankAccountName || displayName,
              payoutRequested: Boolean(d.payoutRequested),
              createdAt: nowStr,
              updatedAt: nowStr,
            };
            syncLocalAffiliateProfile(profile);
          }
        },
        (err) => {
          try {
            handleFirestoreError(err, OperationType.GET, `affiliates/${uid}`);
          } catch {
            // Keep local profile synced
          }
        }
      );
    });

    return () => {
      unsubAuth();
      if (unsubSnapshot) unsubSnapshot();
    };
  }, [syncLocalAffiliateProfile]);

  const loginWithQuickGoogleAccount = useCallback(
    (customName?: string, customEmail?: string) => {
      const displayName = (customName || 'Mitra Google Asli Madura').trim();
      const email = (customEmail || 'mitra.google@gmail.com')
        .trim()
        .toLowerCase();
      const uid = `google-${email.replace(/[^a-z0-9]/g, '').slice(0, 16)}`;
      const existing = affiliates.find(
        (a) => a.email.toLowerCase() === email || a.uid === uid
      );

      if (existing) {
        syncLocalAffiliateProfile(existing);
        showToast(
          `Selamat datang kembali, ${existing.displayName}! Kode Affiliate: ${existing.affiliateCode}`
        );
        return;
      }

      const nowStr = `${new Date().toISOString().slice(0, 10)} ${new Date()
        .toTimeString()
        .slice(0, 5)} WIB`;
      const newProfile: AffiliateProfile = {
        uid,
        displayName,
        email,
        photoURL: '',
        affiliateCode: generateAffiliateCode(displayName, uid),
        commissionRatePercent: storeSettings.affiliateCommissionPercent ?? 10,
        totalClicks: 1,
        totalConversions: 0,
        pendingCommission: 0,
        paidCommission: 0,
        bankName: 'BCA',
        bankAccountNumber: '',
        bankAccountName: displayName,
        payoutRequested: false,
        createdAt: nowStr,
        updatedAt: nowStr,
      };

      syncLocalAffiliateProfile(newProfile);
      showToast(
        `Login Google berhasil! Affiliate Otomatis aktif (${newProfile.affiliateCode})`
      );
    },
    [
      affiliates,
      storeSettings.affiliateCommissionPercent,
      syncLocalAffiliateProfile,
      showToast,
    ]
  );

  const loginWithGoogle = useCallback(async () => {
    setIsAuthLoading(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const fbUser = cred.user;
      const displayName =
        fbUser.displayName || fbUser.email?.split('@')[0] || 'Mitra Asli Madura';
      const code = generateAffiliateCode(displayName, fbUser.uid);
      acceptTerms();
      showToast(
        `Login Google berhasil! Kode Affiliate Otomatis Anda: ${code}`
      );
    } catch (err: unknown) {
      const errorCode =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      if (
        errorCode === 'auth/popup-closed-by-user' ||
        errorCode === 'auth/cancelled-popup-request'
      ) {
        showToast('Proses masuk dengan Akun Google dibatalkan.', 'info');
      } else if (errorCode === 'auth/popup-blocked') {
        showToast(
          'Pop-up login Google diblokir browser. Mohon izinkan pop-up untuk masuk.',
          'info'
        );
      } else {
        showToast(
          'Gagal menghubungkan Akun Google. Silakan coba kembali beberapa saat lagi.',
          'info'
        );
      }
    } finally {
      setIsAuthLoading(false);
    }
  }, [acceptTerms, showToast]);

  const logoutUser = useCallback(async () => {
    try {
      await signOut(auth);
    } catch {
      // ignore
    }
    setCurrentAffiliate(null);
    showToast('Anda telah keluar dari Akun Google & Affiliate.', 'info');
  }, [showToast]);

  const updateAffiliatePayoutInfo = useCallback(
    async (info: {
      bankName: string;
      bankAccountNumber: string;
      bankAccountName: string;
    }) => {
      if (!currentAffiliate) return;
      const nowStr = `${new Date().toISOString().slice(0, 10)} ${new Date()
        .toTimeString()
        .slice(0, 5)} WIB`;
      const updated: AffiliateProfile = {
        ...currentAffiliate,
        bankName: info.bankName.trim() || 'BCA',
        bankAccountNumber: info.bankAccountNumber.trim(),
        bankAccountName:
          info.bankAccountName.trim() || currentAffiliate.displayName,
        updatedAt: nowStr,
      };
      syncLocalAffiliateProfile(updated);

      if (auth.currentUser && auth.currentUser.uid === currentAffiliate.uid) {
        try {
          await updateDoc(doc(db, 'affiliates', currentAffiliate.uid), {
            bankName: updated.bankName.slice(0, 60),
            bankAccountNumber: updated.bankAccountNumber.slice(0, 50),
            bankAccountName: updated.bankAccountName.slice(0, 100),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          try {
            handleFirestoreError(
              err,
              OperationType.UPDATE,
              `affiliates/${currentAffiliate.uid}`
            );
          } catch {
            // local state already updated
          }
        }
      }
      showToast('Rekening / E-Wallet pencairan komisi berhasil disimpan.');
    },
    [currentAffiliate, syncLocalAffiliateProfile, showToast]
  );

  const requestAffiliatePayout = useCallback(async () => {
    if (!currentAffiliate) return;
    if (currentAffiliate.pendingCommission <= 0) {
      showToast('Belum ada saldo komisi aktif untuk dicairkan.', 'info');
      return;
    }
    if (!currentAffiliate.bankAccountNumber.trim()) {
      showToast(
        'Mohon isi nomor rekening atau E-Wallet pencairan terlebih dahulu.',
        'info'
      );
      return;
    }

    const nowStr = `${new Date().toISOString().slice(0, 10)} ${new Date()
      .toTimeString()
      .slice(0, 5)} WIB`;
    const updated: AffiliateProfile = {
      ...currentAffiliate,
      payoutRequested: true,
      updatedAt: nowStr,
    };
    syncLocalAffiliateProfile(updated);

    if (auth.currentUser && auth.currentUser.uid === currentAffiliate.uid) {
      try {
        await updateDoc(doc(db, 'affiliates', currentAffiliate.uid), {
          payoutRequested: true,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        try {
          handleFirestoreError(
            err,
            OperationType.UPDATE,
            `affiliates/${currentAffiliate.uid}`
          );
        } catch {
          // local state already updated
        }
      }
    }

    showToast(
      'Permintaan pencairan komisi berhasil dikirim ke Admin Asli Madura!'
    );
  }, [currentAffiliate, syncLocalAffiliateProfile, showToast]);

  const approveAffiliatePayout = useCallback(
    async (affiliateUid: string) => {
      const target = affiliates.find((a) => a.uid === affiliateUid);
      if (!target || target.pendingCommission <= 0) return;

      const amountToPay = target.pendingCommission;
      const nowStr = `${new Date().toISOString().slice(0, 10)} ${new Date()
        .toTimeString()
        .slice(0, 5)} WIB`;

      const updated: AffiliateProfile = {
        ...target,
        pendingCommission: 0,
        paidCommission: target.paidCommission + amountToPay,
        payoutRequested: false,
        updatedAt: nowStr,
      };

      setAffiliates((prev) =>
        prev.map((a) => (a.uid === affiliateUid ? updated : a))
      );
      if (currentAffiliate?.uid === affiliateUid) {
        setCurrentAffiliate(updated);
      }

      setAffiliateCommissions((prev) =>
        prev.map((c) =>
          c.affiliateUid === affiliateUid ||
          c.affiliateCode === target.affiliateCode
            ? { ...c, status: 'Cair' }
            : c
        )
      );

      if (auth.currentUser) {
        try {
          await updateDoc(doc(db, 'affiliates', affiliateUid), {
            pendingCommission: 0,
            paidCommission: updated.paidCommission,
            payoutRequested: false,
            updatedAt: serverTimestamp(),
          });
        } catch {
          // local state already updated
        }
      }

      showToast(
        `Komisi affiliate ${target.displayName} berhasil dicairkan ke ${target.bankName}!`
      );
    },
    [affiliates, currentAffiliate, showToast]
  );

  const navigateTo = useCallback((page: ActivePage, productId?: string) => {
    if (productId) {
      setSelectedProductId(productId);
    }
    setActivePage(page);
    setIsSideMenuOpen(false);
    setIsAffiliateModalOpenState(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Any call to setIsAffiliateModalOpen(true) navigates directly to the dedicated full-page User Dashboard ('account') instead of opening a pop-up modal
  const setIsAffiliateModalOpen = useCallback(
    (open: boolean) => {
      setIsAffiliateModalOpenState(false);
      if (open) {
        setActivePage('account');
        setIsSideMenuOpen(false);
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    },
    []
  );

  const saveShippingProfile = useCallback(
    (profile: Omit<UserShippingProfile, 'updatedAt'>) => {
      const nowStr = `${new Date().toISOString().slice(0, 10)} ${new Date()
        .toTimeString()
        .slice(0, 5)} WIB`;
      const isCleared =
        !profile.customerName.trim() &&
        !profile.customerPhone.trim() &&
        !profile.customerCity.trim() &&
        !profile.customerAddress.trim();
      const updated: UserShippingProfile = {
        customerName: profile.customerName.trim().slice(0, 100),
        customerPhone: profile.customerPhone.trim().slice(0, 30),
        customerCity: profile.customerCity.trim().slice(0, 100),
        customerAddress: profile.customerAddress.trim().slice(0, 300),
        preferredCourier: profile.preferredCourier,
        preferredPaymentMethod: profile.preferredPaymentMethod,
        updatedAt: isCleared ? '' : nowStr,
      };
      setShippingProfile(updated);
      if (currentAffiliate?.uid && isSupabaseConfigured()) {
        void syncShippingProfileToSupabase(currentAffiliate.uid, updated);
      }
      showToast(
        isCleared
          ? 'Catatan alamat pengiriman berhasil dikosongkan.'
          : 'Alamat pengiriman tersimpan (dapat dipilih manual saat checkout).'
      );
    },
    [currentAffiliate?.uid, showToast]
  );

  const simulateAffiliateReferralClick = useCallback(() => {
    if (!currentAffiliate) return;
    const code = currentAffiliate.affiliateCode.toUpperCase();
    setActiveReferralCode(code);
    const updated: AffiliateProfile = {
      ...currentAffiliate,
      totalClicks: currentAffiliate.totalClicks + 1,
    };
    syncLocalAffiliateProfile(updated);
    showToast(
      `Simulasi +1 Klik Referral (${code}) berhasil tercatat di metrik real-time!`
    );
  }, [currentAffiliate, syncLocalAffiliateProfile, showToast]);

  const openProductDetail = useCallback((productId: string) => {
    setSelectedProductId(productId);
    setActivePage('detail');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const addToCart = useCallback(
    (
      product: Product,
      variantName?: VariantFormType,
      sizeLabel?: string,
      quantity = 1,
      openDrawer = false
    ) => {
      const chosenVariant =
        product.variants.find((v) => v.name === variantName) ??
        product.variants[0];
      const chosenSize =
        product.sizes.find((s) => s.label === sizeLabel) ?? product.sizes[0];

      const unitPrice = calculateUnitPrice(
        product.price,
        chosenVariant?.priceDelta ?? 0,
        chosenSize?.priceMultiplier ?? 1
      );

      const cartItemId = `${product.id}__${chosenVariant.name}__${chosenSize.label}`;

      setCart((prev) => {
        const existingIndex = prev.findIndex((i) => i.cartItemId === cartItemId);
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            cartItemId,
            productId: product.id,
            variantName: chosenVariant.name,
            sizeLabel: chosenSize.label,
            unitPrice,
            quantity,
          },
        ];
      });

      setCartBounceTick((t) => t + 1);
      showToast(
        `${product.name} (${chosenVariant.name} · ${chosenSize.label}) masuk keranjang`
      );
      if (openDrawer) {
        setIsCartDrawerOpen(true);
      }
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        const next = exists
          ? prev.filter((id) => id !== productId)
          : [...prev, productId];
        showToast(
          exists ? 'Dihapus dari daftar Favorit' : 'Disimpan ke daftar Favorit',
          'info'
        );
        return next;
      });
    },
    [showToast]
  );

  const reorderItems = useCallback(
    (order: Order) => {
      for (const item of order.items) {
        const found = products.find((p) => p.id === item.productId);
        if (found) {
          addToCart(found, item.variantName, item.sizeLabel, item.quantity, false);
        }
      }
      setIsCartDrawerOpen(true);
      showToast(`Pesanan ${order.id} berhasil dimasukkan kembali ke keranjang!`);
    },
    [products, addToCart, showToast]
  );

  const placeOrder = useCallback(
    (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>): Order => {
      const randomNum = Math.floor(10000 + Math.random() * 90000);
      const now = new Date();
      const dateStr = now.toISOString().slice(0, 10);
      const timeStr = now.toTimeString().slice(0, 5);
      const createdAt = `${dateStr} ${timeStr} WIB`;

      // Determine active affiliate attribution (from orderData, URL ?ref=, or currently logged in affiliate)
      const effectiveRefCode = (
        orderData.affiliateCode ||
        activeReferralCode ||
        currentAffiliate?.affiliateCode ||
        ''
      )
        .toUpperCase()
        .trim();

      const matchedAffiliate = effectiveRefCode
        ? affiliates.find(
            (a) => a.affiliateCode.toUpperCase() === effectiveRefCode
          )
        : undefined;

      const ratePercent =
        matchedAffiliate?.commissionRatePercent ??
        storeSettings.affiliateCommissionPercent ??
        10;

      const commissionAmount = effectiveRefCode
        ? calculateOrderAffiliateCommission(
            orderData.items,
            products,
            ratePercent
          )
        : 0;

      const newOrder: Order = {
        ...orderData,
        id: `JAM-${randomNum}`,
        createdAt,
        status:
          orderData.paymentMethod === 'COD (Bayar di Tempat)'
            ? 'Diproses'
            : 'Menunggu Bayar',
        affiliateCode: effectiveRefCode || undefined,
        affiliateCommissionAmount:
          commissionAmount > 0 ? commissionAmount : undefined,
      };

      setOrders((prev) => [newOrder, ...prev]);
      if (isSupabaseConfigured()) {
        void syncOrderToSupabase(newOrder);
      }

      // Automatically credit affiliate conversion & pending commission
      if (effectiveRefCode && commissionAmount > 0) {
        if (matchedAffiliate) {
          const updatedAff: AffiliateProfile = {
            ...matchedAffiliate,
            totalConversions: matchedAffiliate.totalConversions + 1,
            pendingCommission:
              matchedAffiliate.pendingCommission + commissionAmount,
            updatedAt: createdAt,
          };
          setAffiliates((prev) =>
            prev.map((a) => (a.uid === matchedAffiliate.uid ? updatedAff : a))
          );
          if (currentAffiliate?.uid === matchedAffiliate.uid) {
            setCurrentAffiliate(updatedAff);
          }
          if (isSupabaseConfigured()) {
            void syncAffiliateToSupabase(updatedAff);
          }
        }

        const newCommissionRecord: AffiliateCommissionRecord = {
          id: `COM-${Math.floor(1000 + Math.random() * 9000)}`,
          orderId: newOrder.id,
          affiliateCode: effectiveRefCode,
          affiliateUid: matchedAffiliate?.uid ?? 'external-ref',
          customerName: newOrder.customerName,
          orderTotal: newOrder.total,
          commissionAmount,
          status: 'Pending',
          createdAt,
        };
        setAffiliateCommissions((prev) => [newCommissionRecord, ...prev]);
      }

      // Decrement stock for ordered products
      setProducts((prev) =>
        prev.map((prod) => {
          const orderedQty = orderData.items
            .filter((i) => i.productId === prod.id)
            .reduce((sum, i) => sum + i.quantity, 0);
          if (orderedQty === 0) return prod;
          return {
            ...prod,
            stock: Math.max(0, prod.stock - orderedQty),
          };
        })
      );

      setCart([]);
      showToast(
        commissionAmount > 0
          ? `Pesanan ${newOrder.id} dibuat! Komisi Affiliate +Rp ${commissionAmount.toLocaleString('id-ID')} tercatat.`
          : `Pesanan ${newOrder.id} berhasil dibuat!`
      );
      return newOrder;
    },
    [
      activeReferralCode,
      currentAffiliate,
      affiliates,
      products,
      storeSettings.affiliateCommissionPercent,
      showToast,
    ]
  );

  const addProductReview = useCallback(
    (
      productId: string,
      reviewInput: {
        rating: number;
        comment: string;
        author?: string;
        city?: string;
      }
    ) => {
      const safeRating = Math.min(5, Math.max(1, Math.round(reviewInput.rating)));
      const authorName = (
        reviewInput.author ||
        currentAffiliate?.displayName ||
        'Pelanggan Asli Madura'
      ).trim();
      const cityName = (reviewInput.city || 'Surabaya, Jawa Timur').trim();
      const now = new Date();
      const dateStr = now.toISOString().slice(0, 10);

      setProducts((prev) =>
        prev.map((prod) => {
          if (prod.id !== productId) return prod;
          const nextReviews = [
            {
              id: `rev-${Date.now()}`,
              author: authorName,
              city: cityName,
              rating: safeRating,
              comment: reviewInput.comment.trim(),
              date: dateStr,
              verified: true,
            },
            ...prod.reviews,
          ];
          const avgRating = Number(
            (
              nextReviews.reduce((acc, r) => acc + r.rating, 0) /
              nextReviews.length
            ).toFixed(1)
          );
          return {
            ...prod,
            reviews: nextReviews,
            reviewCount: prod.reviewCount + 1,
            rating: avgRating,
          };
        })
      );

      showToast('Terima kasih! Ulasan & rating pesanan Anda berhasil diterbitkan.');
    },
    [currentAffiliate, showToast]
  );

  const saveProduct = useCallback(
    (product: Product) => {
      setProducts((prev) => {
        const idx = prev.findIndex((p) => p.id === product.id);
        if (idx > -1) {
          const copy = [...prev];
          copy[idx] = product;
          return copy;
        }
        return [product, ...prev];
      });
      if (isSupabaseConfigured()) {
        void syncProductToSupabase(product);
      }
      showToast(`Produk "${product.name}" berhasil disimpan.`);
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      showToast('Produk berhasil dihapus dari katalog.', 'info');
    },
    [showToast]
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus, trackingNumber?: string) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? {
                ...o,
                status,
                trackingNumber:
                  trackingNumber !== undefined ? trackingNumber : o.trackingNumber,
              }
            : o
        )
      );
      showToast(`Status pesanan ${orderId} diperbarui ke "${status}".`);
    },
    [showToast]
  );

  const saveHeroBanner = useCallback(
    (banner: HeroBanner) => {
      setHeroBanners((prev) => {
        const idx = prev.findIndex((b) => b.id === banner.id);
        if (idx > -1) {
          const next = [...prev];
          next[idx] = banner;
          return next;
        }
        return [...prev, banner];
      });
      showToast('Banner Hero utama berhasil diperbarui.');
    },
    [showToast]
  );

  const saveCoupon = useCallback(
    (coupon: Coupon) => {
      const normalized = { ...coupon, code: coupon.code.toUpperCase().trim() };
      setCoupons((prev) => {
        const idx = prev.findIndex((c) => c.code === normalized.code);
        if (idx > -1) {
          const next = [...prev];
          next[idx] = normalized;
          return next;
        }
        return [...prev, normalized];
      });
      showToast(`Kupon ${normalized.code} berhasil disimpan.`);
    },
    [showToast]
  );

  const deleteCoupon = useCallback(
    (code: string) => {
      setCoupons((prev) => prev.filter((c) => c.code !== code));
      showToast(`Kupon ${code} dihapus.`, 'info');
    },
    [showToast]
  );

  const saveArticle = useCallback(
    (article: HerbalArticle) => {
      setArticles((prev) => {
        const idx = prev.findIndex((a) => a.id === article.id);
        if (idx > -1) {
          const next = [...prev];
          next[idx] = article;
          return next;
        }
        return [article, ...prev];
      });
      showToast(`Artikel "${article.title}" berhasil disimpan.`);
    },
    [showToast]
  );

  const deleteArticle = useCallback(
    (articleId: string) => {
      setArticles((prev) => prev.filter((a) => a.id !== articleId));
      showToast('Artikel berhasil dihapus.', 'info');
    },
    [showToast]
  );

  const updateStoreSettings = useCallback(
    (settings: StoreSettings) => {
      setStoreSettings({
        ...settings,
        whatsappNumber: normalizeWhatsAppNumber(settings.whatsappNumber),
      });
      const rate = settings.affiliateCommissionPercent ?? 10;
      setAffiliates((prev) =>
        prev.map((a) => ({ ...a, commissionRatePercent: rate }))
      );
      setCurrentAffiliate((prev) =>
        prev ? { ...prev, commissionRatePercent: rate } : null
      );
      showToast('Pengaturan toko & komisi affiliate berhasil disimpan.');
    },
    [showToast]
  );

  const resetDemoData = useCallback(() => {
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
    setCoupons(INITIAL_COUPONS);
    setHeroBanners(INITIAL_HERO_BANNERS);
    setArticles(INITIAL_ARTICLES);
    setStoreSettings({
      ...INITIAL_STORE_SETTINGS,
      affiliateCommissionPercent: 10,
    });
    setAffiliates(INITIAL_AFFILIATES);
    setAffiliateCommissions(INITIAL_COMMISSION_RECORDS);
    showToast('Data demo Asli Madura berhasil di-reset ke awal.');
  }, [showToast]);

  const value = useMemo(
    () => ({
      products,
      cart,
      wishlistIds,
      orders,
      coupons,
      heroBanners,
      articles,
      faqs: INITIAL_FAQS,
      storeSettings,
      activePage,
      selectedProductId,
      selectedCategory,
      searchQuery,
      isCartDrawerOpen,
      isSideMenuOpen,
      cartBounceTick,
      toast,
      isAdminUnlocked,
      currentAffiliate,
      affiliates,
      affiliateCommissions,
      activeReferralCode,
      isAffiliateModalOpen,
      isGoogleLoginPromptOpen,
      hasAcceptedTerms,
      isAuthLoading,
      shippingProfile,
      preferredCouponCode,
      setIsAffiliateModalOpen,
      setIsGoogleLoginPromptOpen,
      acceptTerms,
      setActiveReferralCode,
      setPreferredCouponCode,
      saveShippingProfile,
      simulateAffiliateReferralClick,
      loginWithGoogle,
      loginWithQuickGoogleAccount,
      logoutUser,
      updateAffiliatePayoutInfo,
      requestAffiliatePayout,
      approveAffiliatePayout,
      navigateTo,
      openProductDetail,
      setSelectedCategory,
      setSearchQuery,
      setIsCartDrawerOpen,
      setIsSideMenuOpen,
      showToast,
      setIsAdminUnlocked,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      reorderItems,
      placeOrder,
      addProductReview,
      saveProduct,
      deleteProduct,
      updateOrderStatus,
      saveHeroBanner,
      saveCoupon,
      deleteCoupon,
      saveArticle,
      deleteArticle,
      updateStoreSettings,
      resetDemoData,
    }),
    [
      products,
      cart,
      wishlistIds,
      orders,
      coupons,
      heroBanners,
      articles,
      storeSettings,
      activePage,
      selectedProductId,
      selectedCategory,
      searchQuery,
      isCartDrawerOpen,
      isSideMenuOpen,
      cartBounceTick,
      toast,
      isAdminUnlocked,
      currentAffiliate,
      affiliates,
      affiliateCommissions,
      activeReferralCode,
      isAffiliateModalOpen,
      isGoogleLoginPromptOpen,
      hasAcceptedTerms,
      isAuthLoading,
      shippingProfile,
      preferredCouponCode,
      setIsAffiliateModalOpen,
      acceptTerms,
      saveShippingProfile,
      simulateAffiliateReferralClick,
      loginWithGoogle,
      loginWithQuickGoogleAccount,
      logoutUser,
      updateAffiliatePayoutInfo,
      requestAffiliatePayout,
      approveAffiliatePayout,
      navigateTo,
      openProductDetail,
      showToast,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      reorderItems,
      placeOrder,
      addProductReview,
      saveProduct,
      deleteProduct,
      updateOrderStatus,
      saveHeroBanner,
      saveCoupon,
      deleteCoupon,
      saveArticle,
      deleteArticle,
      updateStoreSettings,
      resetDemoData,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextType {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
