'use server';

import { prisma } from '@srmall/database';
import { revalidatePath } from 'next/cache';

// ─── ADMIN: MALL-WIDE ADS (HERO CAROUSEL) ───────────────────────────────────

export async function createMallAd(data: {
  title: string;
  description?: string;
  imageUrl: string;
  linkUrl: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  startDate: Date;
  endDate: Date;
  adminId: string;
}) {
  try {
    const ad = await prisma.mallAd.create({
      data: {
        ...data,
        isGlobal: true,
      }
    });

    revalidatePath('/admindashboard/ad-scheduler');
    revalidatePath('/public-view');
    return { success: true, ad };
  } catch (error) {
    console.error('[CREATE_MALL_AD_ERROR]:', error);
    return { success: false, error: 'Failed' };
  }
}

export async function getActiveMallAds() {
  try {
    const now = new Date();
    return await prisma.mallAd.findMany({
      where: {
        startDate: { lte: now },
        endDate: { gte: now },
        isGlobal: true,
      },
      orderBy: [
        { priority: 'asc' }, // In Prisma strings, we'd ideally map this or use numbers, but let's assume UI handles sort or we use @default order
        { startDate: 'desc' }
      ]
    });
  } catch (error) {
    console.error('[GET_ACTIVE_MALL_ADS_ERROR]:', error);
    return [];
  }
}

// ─── TENANT: SHOP-SPECIFIC PROMOS (APPROVAL PIPELINE) ─────────────────────

export async function createTenantPromo(data: {
  tenantId: string;
  title: string;
  description?: string;
  promoImage: string;
  category: string;
  startDate: Date;
  endDate: Date;
}) {
  try {
    const promo = await prisma.tenantPromo.create({
      data: {
        ...data,
        status: 'PENDING'
      }
    });

    revalidatePath('/tenantdashboard/ad-promo-manager');
    revalidatePath('/admindashboard/ad-scheduler');
    return { success: true, promo };
  } catch (error) {
    console.error('[CREATE_PROMO_ERROR]:', error);
    return { success: false, error: 'Failed' };
  }
}

export async function updatePromoStatus(promoId: string, status: 'APPROVED' | 'REJECTED') {
  try {
    await prisma.tenantPromo.update({
      where: { id: promoId },
      data: { status }
    });

    revalidatePath('/admindashboard/ad-scheduler');
    revalidatePath('/tenantdashboard/ad-promo-manager');
    revalidatePath('/public-view');
    return { success: true };
  } catch (error) {
    console.error('[UPDATE_PROMO_STATUS_ERROR]:', error);
    return { success: false };
  }
}

export async function getPendingPromos() {
  try {
    return await prisma.tenantPromo.findMany({
      where: { status: 'PENDING' },
      include: { tenant: true },
      orderBy: { createdAt: 'desc' }
    });
  } catch (error) {
    return [];
  }
}

export async function getActivePromos(category?: string) {
  try {
    const now = new Date();
    return await prisma.tenantPromo.findMany({
      where: {
        status: 'APPROVED',
        startDate: { lte: now },
        endDate: { gte: now },
        category: category || undefined,
      },
      orderBy: { startDate: 'desc' }
    });
  } catch (error) {
    return [];
  }
}

export async function deletePromo(id: string) {
  try {
    await prisma.tenantPromo.delete({ where: { id } });
    revalidatePath('/tenantdashboard/ad-promo-manager');
    return { success: true };
  } catch (error) {
     return { success: false };
  }
}

export async function getPromosByTenant(tenantId: string) {
  try {
    return await prisma.tenantPromo.findMany({
      where: { tenantId },
      orderBy: { createdAt: 'desc' }
    });
  } catch (error) {
    return [];
  }
}

