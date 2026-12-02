import { NextRequest, NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { prisma } from '@/lib/prisma';
import { UserRole } from '@prisma/client';
import {
  SESSION_COOKIE_NAME,
  getAdminPasskey,
  hashPassword,
  signSessionToken,
  verifySessionToken,
} from '@/lib/auth';

// Normalize phone number so "+20 100 842 9910" and "+201008429910" match consistently
function normalizePhone(raw: string): string {
  return raw.trim().replace(/[\s\-()]/g, '');
}

function mapPrismaUserToClient(u: {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  role: UserRole;
  tier: string;
  points: number;
  address: string | null;
  city: string | null;
  active: boolean;
  joinedDate: Date;
}) {
  const roleLower = u.role.toLowerCase() as 'admin' | 'manager' | 'vip' | 'customer';
  return {
    id: u.id,
    name: u.name,
    phone: u.phone,
    email: u.email || '',
    passwordPlainDemo: '',
    role: roleLower,
    tier: u.tier as
      | 'System Admin'
      | 'Branch Manager'
      | 'Royal Gold Member'
      | 'Heritage Member',
    points: u.points,
    address: u.address || '',
    city: u.city || '',
    joinedDate: u.joinedDate.toISOString().split('T')[0],
    active: u.active,
  };
}

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
    const session = verifySessionToken(token);
    if (!session) {
      return NextResponse.json({ authenticated: false, user: null });
    }

    const dbUser = await prisma.user.findUnique({
      where: { id: session.id },
    });

    if (!dbUser || !dbUser.active) {
      const res = NextResponse.json({ authenticated: false, user: null });
      res.cookies.delete(SESSION_COOKIE_NAME);
      return res;
    }

    return NextResponse.json({
      authenticated: true,
      user: mapPrismaUserToClient(dbUser),
    });
  } catch {
    return NextResponse.json({ authenticated: false, user: null });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      action = 'login',
      phone,
      email,
      password,
      name,
      address,
      city,
      adminPasskey,
      requireAdmin,
    } = body;

    // 1. LOGOUT
    if (action === 'logout') {
      const res = NextResponse.json({ status: 'logged_out', authenticated: false });
      res.cookies.delete(SESSION_COOKIE_NAME);
      return res;
    }

    if (!phone || !password) {
      return NextResponse.json(
        {
          error: 'MISSING_CREDENTIALS',
          messageAr: 'يرجى إدخال رقم الهاتف وكلمة المرور.',
          messageEn: 'Please provide both phone number and password.',
        },
        { status: 400 }
      );
    }

    const cleanPhone = normalizePhone(String(phone));
    const cleanEmail =
      email && String(email).trim().length > 0
        ? String(email).trim().toLowerCase()
        : null;

    // 2. CUSTOMER SIGNUP (Standard Shopper Registration — Checked by Phone Number)
    // Rule: Any other customer/non-admin registration with the same Phone Number is NOT permitted.
    if (action === 'customer-signup') {
      if (!name) {
        return NextResponse.json(
          {
            error: 'MISSING_FIELDS',
            messageAr: 'يرجى إدخال الاسم الكامل ورقم الهاتف.',
            messageEn: 'Please fill in your full name and phone number.',
          },
          { status: 400 }
        );
      }

      const existingPhoneRecords = await prisma.user.findMany({
        where: { phone: cleanPhone },
      });

      // If any record (Customer, VIP, Manager, or Admin) already exists with this phone, block customer registration
      if (existingPhoneRecords.length > 0) {
        return NextResponse.json(
          {
            error: 'PHONE_EXISTS',
            messageAr:
              'رقم الهاتف هذا مسجل بالفعل في قاعدة البيانات. لا يُسمح بتكرار التسجيل بنفس رقم الهاتف.',
            messageEn:
              'This phone number is already registered. Duplicate registration with the same phone number is not permitted.',
          },
          { status: 409 }
        );
      }

      const created = await prisma.user.create({
        data: {
          name: String(name).trim(),
          phone: cleanPhone,
          email: cleanEmail,
          passwordHash: hashPassword(String(password)),
          role: UserRole.CUSTOMER,
          tier: 'Heritage Member',
          points: 100,
          address: address ? String(address).trim() : '',
          city: city ? String(city).trim() : '',
          active: true,
          lastLoginAt: new Date(),
        },
      });

      const clientUser = mapPrismaUserToClient(created);
      const token = signSessionToken({
        id: clientUser.id,
        email: clientUser.email || clientUser.phone,
        name: clientUser.name,
        role: clientUser.role,
      });

      const res = NextResponse.json(
        {
          authenticated: true,
          user: clientUser,
        },
        { status: 201 }
      );

      res.cookies.set({
        name: SESSION_COOKIE_NAME,
        value: token,
        httpOnly: true,
        path: '/',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7,
      });

      return res;
    }

    // 3. ADMIN SIGNUP (Requires valid ADMIN_PASSKEY from .env)
    // Rule: If a user OTHER than admin exists in the database with the same Phone Number,
    // allow him/her to register as an admin as a NEW record!
    // However, if an ADMIN record already exists with that Phone Number, block duplicate admin registration.
    if (action === 'admin-signup') {
      const expectedPasskey = getAdminPasskey();

      if (!adminPasskey || String(adminPasskey).trim() !== expectedPasskey) {
        return NextResponse.json(
          {
            error: 'INVALID_ADMIN_PASSKEY',
            messageAr:
              'مفتاح تصريح الإدارة (ADMIN_PASSKEY) غير صحيح. لا يمكن إنشاء حساب مدير بدون المفتاح السري.',
            messageEn:
              'Invalid ADMIN_PASSKEY. You must provide the exact passkey configured in the server environment.',
          },
          { status: 403 }
        );
      }

      if (!name) {
        return NextResponse.json(
          {
            error: 'MISSING_FIELDS',
            messageAr: 'يرجى إدخال الاسم الكامل ورقم الهاتف وجميع بيانات المدير.',
            messageEn: 'Please complete all required administrator profile fields.',
          },
          { status: 400 }
        );
      }

      // Check existing records with the same phone number
      const existingWithPhone = await prisma.user.findMany({
        where: { phone: cleanPhone },
      });

      const alreadyHasAdminRecord = existingWithPhone.some(
        (u) => u.role === UserRole.ADMIN
      );

      if (alreadyHasAdminRecord) {
        return NextResponse.json(
          {
            error: 'ADMIN_PHONE_EXISTS',
            messageAr:
              'يوجد بالفعل حساب مدير نظام (Admin) مسجل بهذا الرقم. لا يُسمح بتكرار حساب المدير لنفس الرقم.',
            messageEn:
              'An Administrator account is already registered with this phone number.',
          },
          { status: 409 }
        );
      }

      // Permitted! Even if a non-admin user (CUSTOMER / VIP / MANAGER) exists with this phone,
      // we create a NEW record for their ADMIN account.
      const createdAdmin = await prisma.user.create({
        data: {
          name: String(name).trim(),
          phone: cleanPhone,
          email: cleanEmail,
          passwordHash: hashPassword(String(password)),
          role: UserRole.ADMIN,
          tier: 'System Admin',
          points: 1000,
          address: address ? String(address).trim() : '',
          city: city ? String(city).trim() : '',
          active: true,
          lastLoginAt: new Date(),
        },
      });

      const clientUser = mapPrismaUserToClient(createdAdmin);
      const token = signSessionToken({
        id: clientUser.id,
        email: clientUser.email || clientUser.phone,
        name: clientUser.name,
        role: clientUser.role,
      });

      const res = NextResponse.json(
        {
          authenticated: true,
          user: clientUser,
        },
        { status: 201 }
      );

      res.cookies.set({
        name: SESSION_COOKIE_NAME,
        value: token,
        httpOnly: true,
        path: '/',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7,
      });

      return res;
    }

    // 4. LOGIN BY PHONE NUMBER (Customer or Admin)
    // Because a phone number can have both a Customer record and an Admin record:
    // - On /auth/admin (requireAdmin: true), we look up the ADMIN/MANAGER record for that phone.
    // - On /auth (customer login), we prefer the CUSTOMER/VIP record (or fall back to any matching record whose password matches).
    const candidates = await prisma.user.findMany({
      where: { phone: cleanPhone },
    });

    if (candidates.length === 0) {
      return NextResponse.json(
        {
          authenticated: false,
          error: 'INVALID_CREDENTIALS',
          messageAr: 'رقم الهاتف أو كلمة المرور غير صحيحة.',
          messageEn: 'Invalid phone number or password.',
        },
        { status: 401 }
      );
    }

    const hashedInput = hashPassword(String(password));
    const legacySha256 = crypto
      .createHash('sha256')
      .update(String(password))
      .digest('hex');

    // Filter by role requirement if logging in via /auth/admin vs /auth
    const roleFiltered = requireAdmin
      ? candidates.filter(
          (u) => u.role === UserRole.ADMIN || u.role === UserRole.MANAGER
        )
      : [
          ...candidates.filter(
            (u) => u.role === UserRole.CUSTOMER || u.role === UserRole.VIP
          ),
          ...candidates.filter(
            (u) => u.role === UserRole.ADMIN || u.role === UserRole.MANAGER
          ),
        ];

    if (requireAdmin && roleFiltered.length === 0) {
      return NextResponse.json(
        {
          authenticated: false,
          error: 'UNAUTHORIZED_ROLE',
          messageAr: 'لا يوجد حساب مدير مسجل برقم الهاتف هذا.',
          messageEn: 'No Administrator account found for this phone number.',
        },
        { status: 403 }
      );
    }

    const found =
      roleFiltered.find(
        (u) =>
          u.passwordHash === hashedInput || u.passwordHash === legacySha256
      ) || null;

    if (!found) {
      return NextResponse.json(
        {
          authenticated: false,
          error: 'INVALID_CREDENTIALS',
          messageAr: 'رقم الهاتف أو كلمة المرور غير صحيحة.',
          messageEn: 'Invalid phone number or password.',
        },
        { status: 401 }
      );
    }

    if (!found.active) {
      return NextResponse.json(
        {
          authenticated: false,
          error: 'ACCOUNT_SUSPENDED',
          messageAr: 'هذا الحساب موقوف حالياً.',
          messageEn: 'This account is currently suspended.',
        },
        { status: 403 }
      );
    }

    await prisma.user.update({
      where: { id: found.id },
      data: { lastLoginAt: new Date() },
    });

    const clientUser = mapPrismaUserToClient(found);
    const token = signSessionToken({
      id: clientUser.id,
      email: clientUser.email || clientUser.phone,
      name: clientUser.name,
      role: clientUser.role,
    });

    const res = NextResponse.json({
      authenticated: true,
      user: clientUser,
    });

    res.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: token,
      httpOnly: true,
      path: '/',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch (err) {
    console.error('Auth API Error:', err);
    return NextResponse.json(
      {
        error: 'SERVER_ERROR',
        messageAr: 'حدث خطأ أثناء الاتصال بقاعدة البيانات.',
        messageEn: 'Database error occurred during authentication.',
      },
      { status: 500 }
    );
  }
}
