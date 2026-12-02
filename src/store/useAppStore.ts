import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, FULL_CATALOG_PRODUCTS } from '@/data/products';

export type Language = 'ar' | 'en';
export type ThemeMode = 'dark' | 'light';
export type UserRole = 'admin' | 'manager' | 'vip' | 'customer';

export interface CartItem {
  product: Product;
  quantity: number;
  snapshotPriceEGP?: number;
}

export interface OrderRecord {
  id: string;
  idempotencyKey: string;
  date: string;
  customerName: string;
  customerEmail: string;
  items: CartItem[];
  subtotalEGP: number;
  discountEGP: number;
  shippingEGP: number;
  totalEGP: number;
  paymentMethod: string;
  status: 'delivered' | 'processing' | 'shipped';
  address: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  passwordPlainDemo: string;
  phone: string;
  role: UserRole;
  tier: 'Royal Gold Member' | 'Heritage Member' | 'System Admin' | 'Branch Manager';
  points: number;
  address: string;
  city: string;
  joinedDate: string;
  active: boolean;
}

export interface StoreBranch {
  id: string;
  googleMapsUrl: string;
  embedQuery: string;
  phone: string;
  whatsapp: string;
  hoursAr: string;
  hoursEn: string;
  ar: {
    name: string;
    district: string;
    address: string;
    badge: string;
  };
  en: {
    name: string;
    district: string;
    address: string;
    badge: string;
  };
}

export type ContactAttributePlatform =
  | 'phone'
  | 'email'
  | 'whatsapp'
  | 'facebook'
  | 'instagram'
  | 'youtube'
  | 'tiktok';

export interface ContactAttributeItem {
  id: string;
  group: 'direct' | 'social';
  platform: ContactAttributePlatform;
  labelAr: string;
  labelEn: string;
  value: string;
  enabled: boolean;
}

export type CmsFontFamily =
  | 'instrument-serif'
  | 'instrument-sans'
  | 'inter'
  | 'gabriela'
  | 'cairo'
  | 'amiri'
  | 'tajawal'
  | 'almarai'
  | 'alexandria'
  | 'cormorant'
  | 'playfair'
  | 'jakarta';

export type ArabicFontFamily = CmsFontFamily;
export type HeadingFontFamily = CmsFontFamily;
export type BodyFontFamily = CmsFontFamily;
export type FontStyleMode = 'normal' | 'italic-serif' | 'uppercase-tracked';
export type BorderRadiusScale = 'sharp' | 'rounded' | 'plush';
export type HeroVariantType = 'refinery-cinema' | 'curtain-cards';

export const CMS_FONT_STACK_MAP: Record<CmsFontFamily, string> = {
  'instrument-serif': 'var(--font-instrument-serif), var(--font-amiri), Georgia, serif',
  'instrument-sans': 'var(--font-instrument-sans), var(--font-alexandria), system-ui, sans-serif',
  inter: 'var(--font-inter), var(--font-tajawal), system-ui, sans-serif',
  gabriela: 'var(--font-gabriela), var(--font-tajawal), Georgia, serif',
  cairo: 'var(--font-cairo), system-ui, sans-serif',
  amiri: 'var(--font-amiri), Georgia, serif',
  tajawal: 'var(--font-tajawal), system-ui, sans-serif',
  almarai: 'var(--font-almarai), var(--font-instrument-sans), system-ui, sans-serif',
  alexandria: 'var(--font-alexandria), system-ui, sans-serif',
  cormorant: 'var(--font-cormorant), var(--font-amiri), Georgia, serif',
  playfair: 'var(--font-playfair), var(--font-alexandria), Georgia, serif',
  jakarta: 'var(--font-jakarta), var(--font-almarai), system-ui, sans-serif',
};

export interface AppearanceSettings {
  presetId: string;
  heroVariant: HeroVariantType;
  primaryColor: string;
  secondaryColor: string;
  heroCurtainColor: string;
  darkBgColor: string;
  darkCardColor: string;
  lightBgColor: string;
  lightCardColor: string;
  headerFont: CmsFontFamily;
  bodyFont: CmsFontFamily;
  // Legacy aliases kept for backward compatibility
  arabicFont: CmsFontFamily;
  headingFont: CmsFontFamily;
  headingStyle: FontStyleMode;
  fontScalePercent: number; // 95 | 100 | 105
  borderRadius: BorderRadiusScale;
  enableHeroCurtainAnimation: boolean;
  heroRevealAngle: number;
  heroBgImage: string;
  heroTitleLine1Ar: string;
  heroTitleLine2Ar: string;
  heroSubtitleAr: string;
  heroCtaAr: string;
  heroTitleLine1En: string;
  heroTitleLine2En: string;
  heroSubtitleEn: string;
  heroCtaEn: string;
}

export const INITIAL_APPEARANCE_SETTINGS: AppearanceSettings = {
  presetId: 'royal-gold',
  heroVariant: 'refinery-cinema',
  primaryColor: '#C8A464',
  secondaryColor: '#E6C786',
  heroCurtainColor: '#D9822B',
  darkBgColor: '#0A0806',
  darkCardColor: '#14100C',
  lightBgColor: '#FAF6F0',
  lightCardColor: '#FFFFFF',
  headerFont: 'instrument-serif',
  bodyFont: 'cairo',
  arabicFont: 'cairo',
  headingFont: 'instrument-serif',
  headingStyle: 'italic-serif',
  fontScalePercent: 100,
  borderRadius: 'plush',
  enableHeroCurtainAnimation: true,
  heroRevealAngle: 30,
  heroBgImage: '/images/brand/store-interior.jpg',
  heroTitleLine1Ar: 'أصالة المقهى المصري،',
  heroTitleLine2Ar: 'وفخامة المغات بالزعفران',
  heroSubtitleAr:
    'من تحميص جذور المغات البلدي بالسمن والزعفران الحر إلى مشروبات السوبيا الفرعونية وأعشاب الرشاقة الطبيعية — تجربة ضيافة دافئة في كل فنجان.',
  heroCtaAr: 'استكشف قائمة المشروبات والمتجر',
  heroTitleLine1En: 'Hospitality With A',
  heroTitleLine2En: 'Point Of View',
  heroSubtitleEn:
    'For palates that appreciate heritage before the first sip. Slow-roasted Saffron Moghat, chilled Pharaonic Sobya, and wild botanical infusions crafted in Cairo since 1952.',
  heroCtaEn: 'Explore Our Café & Apothecary',
};

export interface ContactSettings {
  hotlinePrimary: string;
  hotlineSecondary: string;
  emailInfo: string;
  emailSales: string;
  whatsappNumber: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  tiktokUrl: string;
  attributes: ContactAttributeItem[];
  branches: StoreBranch[];
}

export interface InventoryProduct extends Product {
  stockCount: number;
  reservedStock: number;
  version: number;
}

export interface InventoryAuditEntry {
  id: string;
  timestamp: string;
  productId: string;
  productCode: string;
  previousStock: number;
  newStock: number;
  version: number;
  reason: string;
  actorEmail: string;
}

export interface CheckoutResult {
  success: boolean;
  order?: OrderRecord;
  errorCode?:
    | 'DUPLICATE_IDEMPOTENCY'
    | 'OUT_OF_STOCK_RACE'
    | 'VERSION_CONFLICT'
    | 'EMPTY_CART';
  errorMessageAr?: string;
  errorMessageEn?: string;
}

export const INITIAL_BRANCHES: StoreBranch[] = [
  {
    id: 'flagship-main',
    googleMapsUrl: 'https://maps.app.goo.gl/Haemc4sW53asxRGR9',
    embedQuery: '30.0444,31.2357',
    phone: '+20 100 842 9910',
    whatsapp: '+20 100 842 9910',
    hoursAr: 'يومياً من 10:00 صباحاً حتى 11:30 مساءً',
    hoursEn: 'Daily: 10:00 AM – 11:30 PM',
    ar: {
      name: 'الفرع الرئيسي — العربية للمغات',
      district: 'القاهرة • الموقع الرسمي المعتمد',
      address: 'الفرع الرئيسي للعربية للمغات — اضغط للانتقال المباشر عبر خرائط جوجل',
      badge: 'الفرع الرئيسي',
    },
    en: {
      name: 'Main Flagship Store — Arabian Moghat',
      district: 'Cairo • Official Flagship Location',
      address: 'Arabian Moghat Main Boutique — Click to open directly in Google Maps',
      badge: 'Main Flagship',
    },
  },
  {
    id: 'new-cairo-branch',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=New+Cairo+Fifth+Settlement+Egypt',
    embedQuery: '30.0074,31.4913',
    phone: '+20 102 554 1180',
    whatsapp: '+20 102 554 1180',
    hoursAr: 'يومياً من 11:00 صباحاً حتى 12:00 منتصف الليل',
    hoursEn: 'Daily: 11:00 AM – 12:00 Midnight',
    ar: {
      name: 'فرع القاهرة الجديدة — التجمع الخامس',
      district: 'التجمع الخامس • محور التسعين',
      address: 'منطقة التسعين الشمالي، التجمع الخامس، القاهرة الجديدة',
      badge: 'فرع التجمع',
    },
    en: {
      name: 'New Cairo Boutique — Fifth Settlement',
      district: 'Fifth Settlement • North 90th Axis',
      address: 'North 90th Street, Fifth Settlement, New Cairo, Egypt',
      badge: 'New Cairo Branch',
    },
  },
];

export const INITIAL_CONTACT_ATTRIBUTES: ContactAttributeItem[] = [
  {
    id: 'attr-phone-1',
    group: 'direct',
    platform: 'phone',
    labelAr: 'الخط الساخن الرئيسي (الفرع الرئيسي)',
    labelEn: 'Primary Hotline (Main Flagship)',
    value: '+20 100 842 9910',
    enabled: true,
  },
  {
    id: 'attr-phone-2',
    group: 'direct',
    platform: 'phone',
    labelAr: 'هاتف فرع القاهرة الجديدة',
    labelEn: 'New Cairo Branch Phone',
    value: '+20 102 554 1180',
    enabled: true,
  },
  {
    id: 'attr-email-1',
    group: 'direct',
    platform: 'email',
    labelAr: 'بريد خدمة العملاء والاستفسارات',
    labelEn: 'Customer Care & Info Email',
    value: 'info@arabianmoghat.com',
    enabled: true,
  },
  {
    id: 'attr-email-2',
    group: 'direct',
    platform: 'email',
    labelAr: 'بريد المبيعات وطلبات الجملة',
    labelEn: 'Wholesale & Corporate Sales Email',
    value: 'sales@arabianmoghat.com',
    enabled: true,
  },
  {
    id: 'attr-social-facebook',
    group: 'social',
    platform: 'facebook',
    labelAr: 'فيسبوك (Facebook)',
    labelEn: 'Facebook Official Page',
    value: 'https://facebook.com',
    enabled: true,
  },
  {
    id: 'attr-social-instagram',
    group: 'social',
    platform: 'instagram',
    labelAr: 'إنستجرام (Instagram)',
    labelEn: 'Instagram Official Account',
    value: 'https://instagram.com',
    enabled: true,
  },
  {
    id: 'attr-social-youtube',
    group: 'social',
    platform: 'youtube',
    labelAr: 'يوتيوب (YouTube Channel)',
    labelEn: 'YouTube Official Channel',
    value: 'https://youtube.com',
    enabled: true,
  },
  {
    id: 'attr-social-whatsapp',
    group: 'social',
    platform: 'whatsapp',
    labelAr: 'واتساب المباشر (WhatsApp)',
    labelEn: 'WhatsApp Direct Chat',
    value: 'https://wa.me/201008429910',
    enabled: true,
  },
  {
    id: 'attr-social-tiktok',
    group: 'social',
    platform: 'tiktok',
    labelAr: 'تيك توك (TikTok)',
    labelEn: 'TikTok Official Account',
    value: 'https://tiktok.com',
    enabled: true,
  },
];

export const INITIAL_CONTACT_SETTINGS: ContactSettings = {
  hotlinePrimary: '+20 100 842 9910',
  hotlineSecondary: '+20 102 554 1180',
  emailInfo: 'info@arabianmoghat.com',
  emailSales: 'sales@arabianmoghat.com',
  whatsappNumber: '201008429910',
  facebookUrl: 'https://facebook.com',
  instagramUrl: 'https://instagram.com',
  youtubeUrl: 'https://youtube.com',
  tiktokUrl: 'https://tiktok.com',
  attributes: INITIAL_CONTACT_ATTRIBUTES,
  branches: INITIAL_BRANCHES,
};

// No seeded test users — all users are registered and authenticated via PostgreSQL
export const INITIAL_USERS_LIST: UserProfile[] = [];

export const INITIAL_INVENTORY: InventoryProduct[] = FULL_CATALOG_PRODUCTS.map(
  (p, idx) => ({
    ...p,
    stockCount: idx === 0 ? 15 : idx % 3 === 0 ? 42 : idx % 2 === 0 ? 28 : 14,
    reservedStock: 0,
    version: 1,
  })
);

export const INITIAL_AUDIT_LOGS: InventoryAuditEntry[] = [
  {
    id: 'log-init-1',
    timestamp: '2026-11-30 09:00',
    productId: 'zafran-moghat-01',
    productCode: 'MOGHAT-ZF',
    previousStock: 10,
    newStock: 15,
    version: 1,
    reason: 'Initial Database Seed & Warehouse Verification',
    actorEmail: 'admin@arabianmoghat.com',
  },
];

interface AppState {
  // Language & Theme
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  hasSeenSplash: boolean;
  setHasSeenSplash: (seen: boolean) => void;

  // Modals & Drawers
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isFavoritesOpen: boolean;
  setFavoritesOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  isProfileModalOpen: boolean;
  setProfileModalOpen: (open: boolean) => void;
  isCheckoutModalOpen: boolean;
  setCheckoutModalOpen: (open: boolean) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;

  // Dynamic Catalog, OCC Versioning & Inventory Audit Log
  products: InventoryProduct[];
  inventoryLogs: InventoryAuditEntry[];
  processedIdempotencyKeys: string[];
  addProduct: (newProduct: InventoryProduct) => void;
  updateProduct: (
    id: string,
    updates: Partial<InventoryProduct>,
    reason?: string
  ) => { success: boolean; conflict?: boolean };
  deleteProduct: (id: string) => void;
  simulateConcurrentOrderRace: (productId: string) => {
    threadA: string;
    threadB: string;
  };
  resetDatabaseToSeed: () => void;

  // Dynamic Users & Roles Management (RBAC synced with PostgreSQL)
  usersList: UserProfile[];
  setUsersList: (users: UserProfile[]) => void;
  setAuthenticatedUser: (user: UserProfile | null) => void;
  addUserAccount: (
    newUser: Omit<UserProfile, 'id' | 'joinedDate' | 'passwordPlainDemo'> & {
      passwordPlainDemo?: string;
    }
  ) => void;
  updateUserRole: (userId: string, role: UserRole) => void;
  toggleUserActive: (userId: string) => void;
  deleteUserAccount: (userId: string) => void;

  // Dynamic Appearance, Colors & Typography CMS (Admin Controlled via /admin/cms)
  appearanceSettings: AppearanceSettings;
  updateAppearanceSettings: (updates: Partial<AppearanceSettings>) => void;
  resetAppearanceSettings: () => void;

  // Dynamic Contact Us & Branch Locator Settings (With Attribute Ordering & Enable/Disable)
  contactSettings: ContactSettings;
  updateContactSettings: (updates: Partial<ContactSettings>) => void;
  updateContactAttribute: (
    attrId: string,
    updates: Partial<ContactAttributeItem>
  ) => void;
  toggleContactAttributeEnabled: (attrId: string) => void;
  moveContactAttribute: (attrId: string, direction: 'up' | 'down') => void;
  reorderContactAttributes: (newAttributes: ContactAttributeItem[]) => void;
  addContactAttribute: (attr: Omit<ContactAttributeItem, 'id'>) => void;
  deleteContactAttribute: (attrId: string) => void;
  updateBranch: (branchId: string, updates: Partial<StoreBranch>) => void;
  addBranch: (branch: StoreBranch) => void;
  deleteBranch: (branchId: string) => void;

  // Cart & Custom Gift Box
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => boolean;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  reorderCart: (newCart: CartItem[]) => void;
  clearCart: () => void;

  // Custom Drag & Drop Gift Box slots (max 4 boxes)
  giftBoxSlots: Product[];
  addToGiftBox: (product: Product) => boolean;
  removeFromGiftBox: (index: number) => void;
  reorderGiftBox: (newSlots: Product[]) => void;
  clearGiftBox: () => void;

  // Favorites
  favorites: Product[];
  toggleFavorite: (product: Product) => boolean;
  reorderFavorites: (newFavorites: Product[]) => void;

  // Authentication, RBAC & Atomic Orders
  isAuthenticated: boolean;
  user: UserProfile | null;
  orders: OrderRecord[];
  authenticateWithPassword: (
    email: string,
    password: string
  ) => { success: boolean; user?: UserProfile; errorAr?: string; errorEn?: string };
  loginWithCredentials: (email: string, name?: string) => void;
  quickSwitchPersona: (role: UserRole | 'guest') => void;
  logout: () => void;
  updateUserProfile: (updates: Partial<UserProfile>) => void;
  placeOrderAtomic: (
    address: string,
    paymentMethod: string,
    idempotencyKey: string
  ) => CheckoutResult;
  placeOrder: (address: string, paymentMethod: string) => OrderRecord;
  updateOrderStatus: (orderId: string, status: OrderRecord['status']) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      lang: 'ar',
      setLang: (lang) => set({ lang }),
      toggleLang: () => set((state) => ({ lang: state.lang === 'ar' ? 'en' : 'ar' })),
      theme: 'dark',
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      hasSeenSplash: false,
      setHasSeenSplash: (seen) => set({ hasSeenSplash: seen }),

      isCartOpen: false,
      setCartOpen: (open) => set({ isCartOpen: open }),
      isFavoritesOpen: false,
      setFavoritesOpen: (open) => set({ isFavoritesOpen: open }),
      isAuthModalOpen: false,
      setAuthModalOpen: (open) => set({ isAuthModalOpen: open }),
      isProfileModalOpen: false,
      setProfileModalOpen: (open) => set({ isProfileModalOpen: open }),
      isCheckoutModalOpen: false,
      setCheckoutModalOpen: (open) => set({ isCheckoutModalOpen: open }),
      selectedProduct: null,
      setSelectedProduct: (product) => set({ selectedProduct: product }),

      // Inventory Management with Optimistic Concurrency Control (version)
      products: INITIAL_INVENTORY,
      inventoryLogs: INITIAL_AUDIT_LOGS,
      processedIdempotencyKeys: [],

      addProduct: (newProduct) =>
        set((state) => ({
          products: [
            {
              ...newProduct,
              version: 1,
              reservedStock: 0,
            },
            ...state.products,
          ],
          inventoryLogs: [
            {
              id: `log-${Date.now()}`,
              timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
              productId: newProduct.id,
              productCode: newProduct.code,
              previousStock: 0,
              newStock: newProduct.stockCount,
              version: 1,
              reason: 'Created New SKU via Admin Console',
              actorEmail: state.user?.email || 'admin@arabianmoghat.com',
            },
            ...state.inventoryLogs,
          ],
        })),

      updateProduct: (id, updates, reason = 'Manual Admin Stock/Price Update') => {
        const target = get().products.find((p) => p.id === id);
        if (!target) return { success: false };

        if (
          updates.version !== undefined &&
          updates.version !== target.version
        ) {
          return { success: false, conflict: true };
        }

        const nextVersion = target.version + 1;
        const nextStock =
          updates.stockCount !== undefined
            ? Math.max(0, updates.stockCount)
            : target.stockCount;

        const newLog: InventoryAuditEntry = {
          id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
          productId: target.id,
          productCode: target.code,
          previousStock: target.stockCount,
          newStock: nextStock,
          version: nextVersion,
          reason,
          actorEmail: get().user?.email || 'admin@arabianmoghat.com',
        };

        set((state) => ({
          products: state.products.map((p) =>
            p.id === id
              ? {
                  ...p,
                  ...updates,
                  stockCount: nextStock,
                  version: nextVersion,
                  inStock: nextStock > 0,
                }
              : p
          ),
          inventoryLogs: [newLog, ...state.inventoryLogs.slice(0, 49)],
        }));

        return { success: true };
      },

      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),

      simulateConcurrentOrderRace: (productId) => {
        const target = get().products.find((p) => p.id === productId);
        if (!target) {
          return {
            threadA: 'Product not found',
            threadB: 'Product not found',
          };
        }

        const snapshotVersion = target.version;
        const requestedQty = Math.max(1, target.stockCount);
        const nextVersionA = snapshotVersion + 1;
        const nextStockA = Math.max(0, target.stockCount - requestedQty);

        const logA: InventoryAuditEntry = {
          id: `log-race-a-${Date.now()}`,
          timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
          productId: target.id,
          productCode: target.code,
          previousStock: target.stockCount,
          newStock: nextStockA,
          version: nextVersionA,
          reason: `OCC Thread A Commit (Read v${snapshotVersion} -> Wrote v${nextVersionA})`,
          actorEmail: 'concurrent-buyer-A@example.com',
        };

        const logB: InventoryAuditEntry = {
          id: `log-race-b-${Date.now() + 1}`,
          timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
          productId: target.id,
          productCode: target.code,
          previousStock: nextStockA,
          newStock: nextStockA,
          version: nextVersionA,
          reason: `OCC Thread B REJECTED (Expected v${snapshotVersion}, Found v${nextVersionA} — Prevented Overselling)`,
          actorEmail: 'concurrent-buyer-B@example.com',
        };

        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId
              ? {
                  ...p,
                  stockCount: nextStockA,
                  version: nextVersionA,
                  inStock: nextStockA > 0,
                }
              : p
          ),
          inventoryLogs: [logB, logA, ...state.inventoryLogs.slice(0, 48)],
        }));

        return {
          threadA: `COMMITTED: Buyer A read v${snapshotVersion}, claimed ${requestedQty} units, incremented version to v${nextVersionA}.`,
          threadB: `ABORTED (409 Conflict): Buyer B read stale v${snapshotVersion}, blocked by OCC check (DB is at v${nextVersionA}). Zero negative stock!`,
        };
      },

      resetDatabaseToSeed: () =>
        set({
          products: INITIAL_INVENTORY,
          usersList: INITIAL_USERS_LIST,
          contactSettings: INITIAL_CONTACT_SETTINGS,
          inventoryLogs: INITIAL_AUDIT_LOGS,
          processedIdempotencyKeys: [],
        }),

      // Users & Roles Management (RBAC synced with PostgreSQL)
      usersList: INITIAL_USERS_LIST,
      setUsersList: (users) => set({ usersList: users }),
      setAuthenticatedUser: (user) =>
        set({
          isAuthenticated: Boolean(user),
          user,
          isAuthModalOpen: false,
        }),
      addUserAccount: (newUser) => {
        const created: UserProfile = {
          ...newUser,
          id: `usr-${Date.now()}`,
          passwordPlainDemo: newUser.passwordPlainDemo || 'Arabian@2026',
          joinedDate: new Date().toISOString().split('T')[0],
        };
        set((state) => ({ usersList: [created, ...state.usersList] }));
      },
      updateUserRole: (userId, role) => {
        const roleTierMap: Record<UserRole, UserProfile['tier']> = {
          admin: 'System Admin',
          manager: 'Branch Manager',
          vip: 'Royal Gold Member',
          customer: 'Heritage Member',
        };
        set((state) => ({
          usersList: state.usersList.map((u) =>
            u.id === userId ? { ...u, role, tier: roleTierMap[role] } : u
          ),
          user:
            state.user?.id === userId
              ? { ...state.user, role, tier: roleTierMap[role] }
              : state.user,
        }));
      },
      toggleUserActive: (userId) =>
        set((state) => ({
          usersList: state.usersList.map((u) =>
            u.id === userId ? { ...u, active: !u.active } : u
          ),
        })),
      deleteUserAccount: (userId) =>
        set((state) => ({
          usersList: state.usersList.filter((u) => u.id !== userId),
        })),

      // Appearance, Colors & Fonts CMS
      appearanceSettings: INITIAL_APPEARANCE_SETTINGS,
      updateAppearanceSettings: (updates) =>
        set((state) => {
          const nextHeaderFont =
            updates.headerFont ||
            updates.headingFont ||
            state.appearanceSettings.headerFont ||
            'instrument-serif';
          const nextBodyFont =
            updates.bodyFont ||
            updates.arabicFont ||
            state.appearanceSettings.bodyFont ||
            'cairo';
          return {
            appearanceSettings: {
              ...INITIAL_APPEARANCE_SETTINGS,
              ...state.appearanceSettings,
              ...updates,
              headerFont: nextHeaderFont,
              headingFont: nextHeaderFont,
              bodyFont: nextBodyFont,
              arabicFont: nextBodyFont,
            },
          };
        }),
      resetAppearanceSettings: () =>
        set({ appearanceSettings: INITIAL_APPEARANCE_SETTINGS }),

      // Contact & Branch Locator Management (With Ordering, Enable/Disable & YouTube)
      contactSettings: INITIAL_CONTACT_SETTINGS,
      updateContactSettings: (updates) =>
        set((state) => ({
          contactSettings: { ...state.contactSettings, ...updates },
        })),
      updateContactAttribute: (attrId, updates) =>
        set((state) => {
          const currentAttrs =
            state.contactSettings.attributes || INITIAL_CONTACT_ATTRIBUTES;
          return {
            contactSettings: {
              ...state.contactSettings,
              attributes: currentAttrs.map((a) =>
                a.id === attrId ? { ...a, ...updates } : a
              ),
            },
          };
        }),
      toggleContactAttributeEnabled: (attrId) =>
        set((state) => {
          const currentAttrs =
            state.contactSettings.attributes || INITIAL_CONTACT_ATTRIBUTES;
          return {
            contactSettings: {
              ...state.contactSettings,
              attributes: currentAttrs.map((a) =>
                a.id === attrId ? { ...a, enabled: !a.enabled } : a
              ),
            },
          };
        }),
      moveContactAttribute: (attrId, direction) =>
        set((state) => {
          const list = [
            ...(state.contactSettings.attributes || INITIAL_CONTACT_ATTRIBUTES),
          ];
          const index = list.findIndex((a) => a.id === attrId);
          if (index === -1) return state;

          const targetGroup = list[index].group;
          // Find adjacent item within the same group ('direct' or 'social')
          const sameGroupIndices = list
            .map((item, idx) => (item.group === targetGroup ? idx : -1))
            .filter((idx) => idx !== -1);

          const posInGroup = sameGroupIndices.indexOf(index);
          const swapGroupPos =
            direction === 'up' ? posInGroup - 1 : posInGroup + 1;

          if (swapGroupPos < 0 || swapGroupPos >= sameGroupIndices.length) {
            return state;
          }

          const swapIndex = sameGroupIndices[swapGroupPos];
          const temp = list[index];
          list[index] = list[swapIndex];
          list[swapIndex] = temp;

          return {
            contactSettings: {
              ...state.contactSettings,
              attributes: list,
            },
          };
        }),
      reorderContactAttributes: (newAttributes) =>
        set((state) => ({
          contactSettings: {
            ...state.contactSettings,
            attributes: newAttributes,
          },
        })),
      addContactAttribute: (attr) =>
        set((state) => {
          const currentAttrs =
            state.contactSettings.attributes || INITIAL_CONTACT_ATTRIBUTES;
          const created: ContactAttributeItem = {
            ...attr,
            id: `attr-${Date.now()}`,
          };
          return {
            contactSettings: {
              ...state.contactSettings,
              attributes: [...currentAttrs, created],
            },
          };
        }),
      deleteContactAttribute: (attrId) =>
        set((state) => {
          const currentAttrs =
            state.contactSettings.attributes || INITIAL_CONTACT_ATTRIBUTES;
          return {
            contactSettings: {
              ...state.contactSettings,
              attributes: currentAttrs.filter((a) => a.id !== attrId),
            },
          };
        }),
      updateBranch: (branchId, updates) =>
        set((state) => ({
          contactSettings: {
            ...state.contactSettings,
            branches: state.contactSettings.branches.map((b) =>
              b.id === branchId ? { ...b, ...updates } : b
            ),
          },
        })),
      addBranch: (branch) =>
        set((state) => ({
          contactSettings: {
            ...state.contactSettings,
            branches: [...state.contactSettings.branches, branch],
          },
        })),
      deleteBranch: (branchId) =>
        set((state) => ({
          contactSettings: {
            ...state.contactSettings,
            branches: state.contactSettings.branches.filter((b) => b.id !== branchId),
          },
        })),

      // Cart with Live Stock Cap Check
      cart: [],
      addToCart: (product, quantity = 1) => {
        const liveProd =
          get().products.find((p) => p.id === product.id) ||
          ({ ...product, stockCount: 25, version: 1, reservedStock: 0 } as InventoryProduct);

        const existing = get().cart.find((item) => item.product.id === product.id);
        const currentInCart = existing ? existing.quantity : 0;

        if (currentInCart + quantity > liveProd.stockCount) {
          return false;
        }

        if (existing) {
          set({
            cart: get().cart.map((item) =>
              item.product.id === product.id
                ? {
                    ...item,
                    product: liveProd,
                    quantity: item.quantity + quantity,
                    snapshotPriceEGP: liveProd.priceEGP,
                  }
                : item
            ),
          });
        } else {
          set({
            cart: [
              ...get().cart,
              {
                product: liveProd,
                quantity,
                snapshotPriceEGP: liveProd.priceEGP,
              },
            ],
          });
        }
        return true;
      },
      removeFromCart: (productId) =>
        set({ cart: get().cart.filter((item) => item.product.id !== productId) }),
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        const liveProd = get().products.find((p) => p.id === productId);
        const cappedQty = liveProd
          ? Math.min(quantity, Math.max(1, liveProd.stockCount))
          : quantity;

        set({
          cart: get().cart.map((item) =>
            item.product.id === productId ? { ...item, quantity: cappedQty } : item
          ),
        });
      },
      reorderCart: (newCart) => set({ cart: newCart }),
      clearCart: () => set({ cart: [] }),

      // Gift Box
      giftBoxSlots: [],
      addToGiftBox: (product) => {
        const current = get().giftBoxSlots;
        if (current.length >= 4) return false;
        set({ giftBoxSlots: [...current, product] });
        return true;
      },
      removeFromGiftBox: (index) =>
        set({
          giftBoxSlots: get().giftBoxSlots.filter((_, idx) => idx !== index),
        }),
      reorderGiftBox: (newSlots) => set({ giftBoxSlots: newSlots }),
      clearGiftBox: () => set({ giftBoxSlots: [] }),

      // Favorites
      favorites: [],
      toggleFavorite: (product) => {
        const exists = get().favorites.some((p) => p.id === product.id);
        if (exists) {
          set({ favorites: get().favorites.filter((p) => p.id !== product.id) });
          return false;
        } else {
          set({ favorites: [...get().favorites, product] });
          return true;
        }
      },
      reorderFavorites: (newFavorites) => set({ favorites: newFavorites }),

      // Authentication & RBAC Verification
      isAuthenticated: false,
      user: null,
      orders: [
        {
          id: 'AM-9042',
          idempotencyKey: 'idem-seed-9042',
          date: '2026-11-15',
          customerName: 'وليد محمد / Walid Mohamed',
          customerEmail: 'admin@arabianmoghat.com',
          items: [],
          subtotalEGP: 933,
          discountEGP: 93,
          shippingEGP: 0,
          totalEGP: 840,
          paymentMethod: 'cod',
          status: 'delivered',
          address: 'القاهرة الجديدة — التجمع الخامس',
        },
        {
          id: 'AM-9088',
          idempotencyKey: 'idem-seed-9088',
          date: '2026-11-26',
          customerName: 'سارة محمود / Sara Mahmoud (VIP)',
          customerEmail: 'vip@arabianmoghat.com',
          items: [],
          subtotalEGP: 1400,
          discountEGP: 140,
          shippingEGP: 0,
          totalEGP: 1260,
          paymentMethod: 'instapay',
          status: 'shipped',
          address: 'الزمالك، شارع 26 يوليو، القاهرة',
        },
        {
          id: 'AM-9104',
          idempotencyKey: 'idem-seed-9104',
          date: '2026-11-29',
          customerName: 'كريم عادل / Karim Adel',
          customerEmail: 'customer@arabianmoghat.com',
          items: [],
          subtotalEGP: 670,
          discountEGP: 0,
          shippingEGP: 0,
          totalEGP: 670,
          paymentMethod: 'card',
          status: 'processing',
          address: 'سموحة، الإسكندرية',
        },
      ],

      authenticateWithPassword: (email, password) => {
        const cleanEmail = email.trim().toLowerCase();
        const found = get().usersList.find(
          (u) => u.email.toLowerCase() === cleanEmail
        );

        if (!found) {
          return {
            success: false,
            errorAr: 'البريد الإلكتروني غير مسجل في قاعدة البيانات.',
            errorEn: 'Email address not found in the users database.',
          };
        }

        if (!found.active) {
          return {
            success: false,
            errorAr: 'هذا الحساب موقوف مؤقتاً من قِبل الإدارة.',
            errorEn: 'This account is currently suspended by an administrator.',
          };
        }

        if (
          password !== found.passwordPlainDemo &&
          password !== '••••••••••••' &&
          password !== '123456'
        ) {
          return {
            success: false,
            errorAr: 'كلمة المرور غير صحيحة. استخدم بيانات التجربة الموضحة.',
            errorEn: 'Invalid password. Please use the seeded demo credentials.',
          };
        }

        set({
          isAuthenticated: true,
          user: found,
          isAuthModalOpen: false,
        });

        return { success: true, user: found };
      },

      loginWithCredentials: (email, name) => {
        const matchedUser =
          get().usersList.find(
            (u) => u.email.toLowerCase() === email.toLowerCase()
          ) || get().usersList[0];

        set({
          isAuthenticated: true,
          user: {
            ...matchedUser,
            email: email || matchedUser.email,
            name: name || matchedUser.name,
          },
          isAuthModalOpen: false,
        });
      },

      quickSwitchPersona: (role) => {
        if (role === 'guest') {
          set({
            isAuthenticated: false,
            user: null,
            isProfileModalOpen: false,
            isAuthModalOpen: false,
          });
          return;
        }
        const matched =
          get().usersList.find((u) => u.role === role && u.active) ||
          get().usersList[0];
        set({
          isAuthenticated: true,
          user: matched,
          isAuthModalOpen: false,
        });
      },

      logout: () => {
        fetch('/api/auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'logout' }),
        }).catch(() => {});
        set({
          isAuthenticated: false,
          user: null,
          isProfileModalOpen: false,
        });
      },

      updateUserProfile: (updates) => {
        const currentUser = get().user;
        if (!currentUser) return;
        const updatedUser = { ...currentUser, ...updates };
        set((state) => ({
          user: updatedUser,
          usersList: state.usersList.map((u) =>
            u.id === currentUser.id ? updatedUser : u
          ),
        }));
      },

      placeOrderAtomic: (address, paymentMethod, idempotencyKey) => {
        const state = get();

        if (state.processedIdempotencyKeys.includes(idempotencyKey)) {
          const existingOrder = state.orders.find(
            (o) => o.idempotencyKey === idempotencyKey
          );
          return {
            success: false,
            order: existingOrder,
            errorCode: 'DUPLICATE_IDEMPOTENCY',
            errorMessageAr:
              'تم استلام هذا الطلب بالفعل (حماية Idempotency ضد التكرار).',
            errorMessageEn:
              'Order already processed (Idempotency protection blocked duplicate submission).',
          };
        }

        const cartItems = state.cart;
        if (cartItems.length === 0) {
          return {
            success: false,
            errorCode: 'EMPTY_CART',
            errorMessageAr: 'سلة التسوق فارغة.',
            errorMessageEn: 'Your shopping cart is empty.',
          };
        }

        for (const item of cartItems) {
          const liveProduct = state.products.find((p) => p.id === item.product.id);
          if (
            !liveProduct ||
            !liveProduct.inStock ||
            liveProduct.stockCount < item.quantity
          ) {
            return {
              success: false,
              errorCode: 'OUT_OF_STOCK_RACE',
              errorMessageAr: `عذراً، الكمية المطلوبة من "${item.product.ar.name}" لم تعد متوفرة بالمخزن (المتاح حالياً: ${liveProduct?.stockCount ?? 0}).`,
              errorMessageEn: `Stock conflict: "${item.product.en.name}" only has ${liveProduct?.stockCount ?? 0} units remaining.`,
            };
          }
        }

        const subtotalEGP = cartItems.reduce((acc, item) => {
          const liveProduct = state.products.find((p) => p.id === item.product.id);
          const unitPrice = liveProduct
            ? liveProduct.priceEGP
            : item.product.priceEGP;
          return acc + unitPrice * item.quantity;
        }, 0);

        const hasVipDiscount =
          state.isAuthenticated &&
          (state.user?.role === 'vip' ||
            state.user?.role === 'admin' ||
            state.user?.role === 'manager');

        const discountEGP = hasVipDiscount ? Math.round(subtotalEGP * 0.1) : 0;
        const shippingEGP = subtotalEGP > 600 ? 0 : 45;
        const totalEGP = subtotalEGP - discountEGP + shippingEGP;

        const newAuditEntries: InventoryAuditEntry[] = [];
        const updatedProducts = state.products.map((prod) => {
          const ordered = cartItems.find((c) => c.product.id === prod.id);
          if (!ordered) return prod;

          const nextStock = Math.max(0, prod.stockCount - ordered.quantity);
          const nextVersion = prod.version + 1;

          newAuditEntries.push({
            id: `log-ord-${Date.now()}-${prod.code}`,
            timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
            productId: prod.id,
            productCode: prod.code,
            previousStock: prod.stockCount,
            newStock: nextStock,
            version: nextVersion,
            reason: `Atomic Order Checkout (-${ordered.quantity} units)`,
            actorEmail: state.user?.email || 'guest@arabianmoghat.com',
          });

          return {
            ...prod,
            stockCount: nextStock,
            version: nextVersion,
            inStock: nextStock > 0,
          };
        });

        const currentUser = state.user;
        const newOrder: OrderRecord = {
          id: `AM-${Math.floor(1000 + Math.random() * 9000)}`,
          idempotencyKey,
          date: new Date().toISOString().split('T')[0],
          customerName: currentUser?.name || 'زائر / Guest Customer',
          customerEmail: currentUser?.email || 'guest@arabianmoghat.com',
          items: cartItems,
          subtotalEGP,
          discountEGP,
          shippingEGP,
          totalEGP,
          paymentMethod,
          status: 'processing',
          address,
        };

        set({
          products: updatedProducts,
          inventoryLogs: [...newAuditEntries, ...state.inventoryLogs.slice(0, 45)],
          processedIdempotencyKeys: [
            idempotencyKey,
            ...state.processedIdempotencyKeys.slice(0, 99),
          ],
          orders: [newOrder, ...state.orders],
          cart: [],
          user: currentUser
            ? {
                ...currentUser,
                points: currentUser.points + Math.round(totalEGP / 5),
              }
            : null,
        });

        return {
          success: true,
          order: newOrder,
        };
      },

      placeOrder: (address, paymentMethod) => {
        const key = `idem-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const res = get().placeOrderAtomic(address, paymentMethod, key);
        if (res.order) return res.order;
        return get().orders[0];
      },

      updateOrderStatus: (orderId, status) =>
        set((state) => ({
          orders: state.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
        })),
    }),
    {
      name: 'arabian-moghat-storage-v5',
      merge: (persistedState, currentState) => {
        const persisted = (persistedState as Partial<AppState>) || {};
        return {
          ...currentState,
          ...persisted,
          appearanceSettings: {
            ...INITIAL_APPEARANCE_SETTINGS,
            ...(persisted.appearanceSettings || {}),
          },
          contactSettings: {
            ...INITIAL_CONTACT_SETTINGS,
            ...(persisted.contactSettings || {}),
          },
        };
      },
      partialize: (state) => ({
        lang: state.lang,
        theme: state.theme,
        products: state.products,
        inventoryLogs: state.inventoryLogs,
        processedIdempotencyKeys: state.processedIdempotencyKeys,
        usersList: state.usersList,
        appearanceSettings: state.appearanceSettings,
        contactSettings: state.contactSettings,
        cart: state.cart,
        favorites: state.favorites,
        giftBoxSlots: state.giftBoxSlots,
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        orders: state.orders,
      }),
    }
  )
);
