import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { UserRole } from '@prisma/client';
import { hashPassword } from '@/lib/auth';

function normalizePhone(raw: string): string {
  return raw.trim().replace(/[\s\-()]/g, '');
}

function mapPrismaUser(u: {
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
  return {
    id: u.id,
    name: u.name,
    phone: u.phone,
    email: u.email || '',
    passwordPlainDemo: '',
    role: u.role.toLowerCase() as 'admin' | 'manager' | 'vip' | 'customer',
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

export async function GET() {
  try {
    const dbUsers = await prisma.user.findMany({
      orderBy: { joinedDate: 'desc' },
    });
    const users = dbUsers.map(mapPrismaUser);
    return NextResponse.json({
      status: 'ok',
      count: users.length,
      users,
    });
  } catch (err) {
    console.error('GET /api/users error:', err);
    return NextResponse.json({ status: 'ok', count: 0, users: [] });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, password, role = 'customer', address, city } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { error: 'Full name and phone number are required' },
        { status: 400 }
      );
    }

    const cleanPhone = normalizePhone(String(phone));
    const cleanEmail =
      email && String(email).trim().length > 0
        ? String(email).trim().toLowerCase()
        : null;

    const roleUpper = String(role).toUpperCase() as keyof typeof UserRole;
    const prismaRole = UserRole[roleUpper] || UserRole.CUSTOMER;

    const existingRecords = await prisma.user.findMany({
      where: { phone: cleanPhone },
    });

    if (prismaRole === UserRole.ADMIN) {
      // Allow creating an Admin record if only a non-admin record exists for this phone
      const hasAdmin = existingRecords.some((u) => u.role === UserRole.ADMIN);
      if (hasAdmin) {
        return NextResponse.json(
          { error: 'An Admin record with this phone number already exists' },
          { status: 409 }
        );
      }
    } else {
      // Any other registration with the same phone number is not permitted
      if (existingRecords.length > 0) {
        return NextResponse.json(
          {
            error:
              'Phone number already exists. Duplicate registration is only permitted when upgrading a non-admin phone to a new Admin record.',
          },
          { status: 409 }
        );
      }
    }

    const tierMap: Record<UserRole, string> = {
      ADMIN: 'System Admin',
      MANAGER: 'Branch Manager',
      VIP: 'Royal Gold Member',
      CUSTOMER: 'Heritage Member',
    };

    const created = await prisma.user.create({
      data: {
        name: String(name).trim(),
        phone: cleanPhone,
        email: cleanEmail,
        passwordHash: hashPassword(String(password || 'Arabian@2026')),
        role: prismaRole,
        tier: tierMap[prismaRole],
        points: prismaRole === UserRole.VIP ? 1000 : 200,
        address: address ? String(address) : '',
        city: city ? String(city) : '',
        active: true,
      },
    });

    return NextResponse.json(
      { status: 'created', user: mapPrismaUser(created) },
      { status: 201 }
    );
  } catch (err) {
    console.error('POST /api/users error:', err);
    return NextResponse.json({ error: 'Invalid user payload' }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, role, active } = body;
    if (!id) {
      return NextResponse.json({ error: 'User id is required' }, { status: 400 });
    }

    const dataToUpdate: {
      role?: UserRole;
      tier?: string;
      active?: boolean;
    } = {};

    if (role) {
      const roleUpper = String(role).toUpperCase() as keyof typeof UserRole;
      const prismaRole = UserRole[roleUpper] || UserRole.CUSTOMER;
      const tierMap: Record<UserRole, string> = {
        ADMIN: 'System Admin',
        MANAGER: 'Branch Manager',
        VIP: 'Royal Gold Member',
        CUSTOMER: 'Heritage Member',
      };
      dataToUpdate.role = prismaRole;
      dataToUpdate.tier = tierMap[prismaRole];
    }

    if (typeof active === 'boolean') {
      dataToUpdate.active = active;
    }

    const updated = await prisma.user.update({
      where: { id },
      data: dataToUpdate,
    });

    return NextResponse.json({
      status: 'updated',
      user: mapPrismaUser(updated),
    });
  } catch (err) {
    console.error('PATCH /api/users error:', err);
    return NextResponse.json({ error: 'Failed to update user' }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Missing id parameter' }, { status: 400 });
    }
    await prisma.user.delete({ where: { id } });
    return NextResponse.json({ status: 'deleted' });
  } catch {
    return NextResponse.json({ status: 'not_found' }, { status: 404 });
  }
}
