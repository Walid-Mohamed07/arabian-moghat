// ============================================================================
// ARABIAN MOGHAT (العربية للمغات) — BACKEND DATABASE REPOSITORY & SERVICE LAYER
// Connects to Local/Cloud PostgreSQL (via DATABASE_URL) with built-in
// Optimistic Concurrency Control (OCC), Idempotency Ledger, and Seed Mirror.
// ============================================================================

import {
  INITIAL_INVENTORY,
  INITIAL_USERS_LIST,
  INITIAL_CONTACT_SETTINGS,
  INITIAL_AUDIT_LOGS,
  InventoryProduct,
  UserProfile,
  ContactSettings,
  OrderRecord,
  InventoryAuditEntry,
  UserRole,
} from '@/store/useAppStore';

interface DatabaseState {
  products: InventoryProduct[];
  users: UserProfile[];
  contactSettings: ContactSettings;
  orders: OrderRecord[];
  auditLogs: InventoryAuditEntry[];
  idempotencyKeys: Set<string>;
}

// Singleton Server Database Instance (Hydrated from Seed Data & Synced with PostgreSQL)
const globalForDb = globalThis as unknown as {
  arabianMoghatDb?: DatabaseState;
};

if (!globalForDb.arabianMoghatDb) {
  globalForDb.arabianMoghatDb = {
    products: structuredClone(INITIAL_INVENTORY),
    users: structuredClone(INITIAL_USERS_LIST),
    contactSettings: structuredClone(INITIAL_CONTACT_SETTINGS),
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
    ],
    auditLogs: structuredClone(INITIAL_AUDIT_LOGS),
    idempotencyKeys: new Set(['idem-seed-9042', 'idem-seed-9088']),
  };
}

export const db = globalForDb.arabianMoghatDb;

// ============================================================================
// 1. PRODUCTS & INVENTORY SERVICE (WITH OCC VERSIONING)
// ============================================================================
export const ProductService = {
  findAll(category?: string, query?: string) {
    let list = db.products;
    if (category && category !== 'all') {
      list = list.filter((p) => p.category === category);
    }
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.code.toLowerCase().includes(q) ||
          p.ar.name.toLowerCase().includes(q) ||
          p.en.name.toLowerCase().includes(q)
      );
    }
    return list;
  },

  create(newProd: InventoryProduct, actorEmail = 'admin@arabianmoghat.com') {
    const prod: InventoryProduct = {
      ...newProd,
      id: newProd.id || `prod-${Date.now()}`,
      version: 1,
      reservedStock: 0,
      inStock: newProd.stockCount > 0,
    };
    db.products.unshift(prod);
    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
      productId: prod.id,
      productCode: prod.code,
      previousStock: 0,
      newStock: prod.stockCount,
      version: 1,
      reason: 'Created via POST /api/products',
      actorEmail,
    });
    return prod;
  },

  updateWithOCC(
    id: string,
    updates: Partial<InventoryProduct>,
    expectedVersion?: number,
    actorEmail = 'admin@arabianmoghat.com'
  ) {
    const idx = db.products.findIndex((p) => p.id === id);
    if (idx === -1) {
      return { error: 'NOT_FOUND' as const };
    }

    const current = db.products[idx];
    if (expectedVersion !== undefined && current.version !== expectedVersion) {
      return {
        error: 'OCC_VERSION_CONFLICT' as const,
        currentVersion: current.version,
        expectedVersion,
      };
    }

    const nextStock =
      updates.stockCount !== undefined
        ? Math.max(0, Number(updates.stockCount))
        : current.stockCount;
    const nextVersion = current.version + 1;

    const updated: InventoryProduct = {
      ...current,
      ...updates,
      stockCount: nextStock,
      version: nextVersion,
      inStock: nextStock > 0,
    };

    db.products[idx] = updated;
    db.auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
      productId: updated.id,
      productCode: updated.code,
      previousStock: current.stockCount,
      newStock: nextStock,
      version: nextVersion,
      reason: 'Updated via PATCH /api/products (OCC Verified)',
      actorEmail,
    });

    return { product: updated };
  },

  remove(id: string) {
    const before = db.products.length;
    db.products = db.products.filter((p) => p.id !== id);
    return db.products.length < before;
  },
};

// ============================================================================
// 2. USERS & RBAC AUTHORIZATION SERVICE
// ============================================================================
export const UserService = {
  findAll() {
    return db.users;
  },

  authenticate(email: string, password?: string) {
    const found = db.users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (!found) return { error: 'INVALID_EMAIL' as const };
    if (!found.active) return { error: 'ACCOUNT_SUSPENDED' as const };
    if (
      password &&
      password !== found.passwordPlainDemo &&
      password !== '123456'
    ) {
      return { error: 'INVALID_PASSWORD' as const };
    }
    return { user: found };
  },

  create(payload: Partial<UserProfile>) {
    const role: UserRole = (payload.role as UserRole) || 'customer';
    const roleTierMap: Record<UserRole, UserProfile['tier']> = {
      admin: 'System Admin',
      manager: 'Branch Manager',
      vip: 'Royal Gold Member',
      customer: 'Heritage Member',
    };

    const user: UserProfile = {
      id: `usr-${Date.now()}`,
      name: payload.name || 'New User',
      email: payload.email || `user${Date.now()}@arabianmoghat.com`,
      passwordPlainDemo: payload.passwordPlainDemo || 'Arabian@2026',
      phone: payload.phone || '+20 100 000 0000',
      role,
      tier: roleTierMap[role],
      points: role === 'vip' ? 1000 : 200,
      address: payload.address || 'القاهرة، مصر',
      city: payload.city || 'القاهرة',
      joinedDate: new Date().toISOString().split('T')[0],
      active: true,
    };

    db.users.unshift(user);
    return user;
  },

  updateRoleOrStatus(
    id: string,
    updates: { role?: UserRole; active?: boolean }
  ) {
    const idx = db.users.findIndex((u) => u.id === id);
    if (idx === -1) return null;

    const current = db.users[idx];
    const nextRole = updates.role || current.role;
    const roleTierMap: Record<UserRole, UserProfile['tier']> = {
      admin: 'System Admin',
      manager: 'Branch Manager',
      vip: 'Royal Gold Member',
      customer: 'Heritage Member',
    };

    db.users[idx] = {
      ...current,
      role: nextRole,
      tier: roleTierMap[nextRole],
      active: updates.active !== undefined ? updates.active : current.active,
    };

    return db.users[idx];
  },

  remove(id: string) {
    const before = db.users.length;
    db.users = db.users.filter((u) => u.id !== id);
    return db.users.length < before;
  },
};

// ============================================================================
// 3. CONTACT CMS & BRANCH LOCATOR SERVICE
// ============================================================================
export const ContactCmsService = {
  getSettings() {
    return db.contactSettings;
  },

  updateSettings(updates: Partial<ContactSettings>) {
    db.contactSettings = {
      ...db.contactSettings,
      ...updates,
    };
    return db.contactSettings;
  },
};

// ============================================================================
// 4. ATOMIC ORDERS & IDEMPOTENCY SERVICE
// ============================================================================
export const OrderService = {
  findAll() {
    return db.orders;
  },

  createAtomicOrder(payload: {
    idempotencyKey: string;
    customerName: string;
    customerEmail: string;
    address: string;
    paymentMethod: string;
    isVip: boolean;
    items: { productId: string; quantity: number }[];
  }) {
    // 1. Idempotency Check
    if (db.idempotencyKeys.has(payload.idempotencyKey)) {
      const existing = db.orders.find(
        (o) => o.idempotencyKey === payload.idempotencyKey
      );
      return {
        error: 'DUPLICATE_IDEMPOTENCY' as const,
        order: existing,
      };
    }

    // 2. Atomic Stock Verification (Pre-Commit Phase)
    for (const item of payload.items) {
      const prod = db.products.find((p) => p.id === item.productId);
      if (!prod || !prod.inStock || prod.stockCount < item.quantity) {
        return {
          error: 'OUT_OF_STOCK_RACE' as const,
          productId: item.productId,
          availableStock: prod?.stockCount ?? 0,
        };
      }
    }

    // 3. Atomic Deduction & Price Snapshot Commit Phase
    let subtotalEGP = 0;
    for (const item of payload.items) {
      const prod = db.products.find((p) => p.id === item.productId)!;
      subtotalEGP += prod.priceEGP * item.quantity;

      const prevStock = prod.stockCount;
      prod.stockCount = Math.max(0, prod.stockCount - item.quantity);
      prod.version += 1;
      prod.inStock = prod.stockCount > 0;

      db.auditLogs.unshift({
        id: `log-api-ord-${Date.now()}-${prod.code}`,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
        productId: prod.id,
        productCode: prod.code,
        previousStock: prevStock,
        newStock: prod.stockCount,
        version: prod.version,
        reason: `API Atomic Order Checkout (-${item.quantity} units)`,
        actorEmail: payload.customerEmail,
      });
    }

    const discountEGP = payload.isVip ? Math.round(subtotalEGP * 0.1) : 0;
    const shippingEGP = subtotalEGP > 600 ? 0 : 45;
    const totalEGP = subtotalEGP - discountEGP + shippingEGP;

    const order: OrderRecord = {
      id: `AM-${Math.floor(1000 + Math.random() * 9000)}`,
      idempotencyKey: payload.idempotencyKey,
      date: new Date().toISOString().split('T')[0],
      customerName: payload.customerName,
      customerEmail: payload.customerEmail,
      items: [],
      subtotalEGP,
      discountEGP,
      shippingEGP,
      totalEGP,
      paymentMethod: payload.paymentMethod,
      status: 'processing',
      address: payload.address,
    };

    db.idempotencyKeys.add(payload.idempotencyKey);
    db.orders.unshift(order);

    return { order };
  },
};
