import { NextResponse } from 'next/server';
import {
  INITIAL_INVENTORY,
  INITIAL_USERS_LIST,
  INITIAL_CONTACT_SETTINGS,
} from '@/store/useAppStore';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    architecture: {
      backend: 'Next.js App Router Built-in API Routes (Serverless)',
      database: 'PostgreSQL (Neon / Supabase Free Tier Ready)',
      environment: process.env.NEXT_PUBLIC_APP_ENV || 'development',
      gitOriginTarget: process.env.NEXT_PUBLIC_GIT_ORIGIN_TARGET || 'dev-testing-origin',
      estimatedMonthlyHostingCostUSD: 0,
    },
    counts: {
      totalProducts: INITIAL_INVENTORY.length,
      totalUsers: INITIAL_USERS_LIST.length,
      totalBranches: INITIAL_CONTACT_SETTINGS.branches.length,
    },
  });
}
