'use server';

import { prisma } from '@srmall/database';
import { DigitalStorefront } from '@/types/storefront';
import { revalidatePath } from 'next/cache';
import bcrypt from 'bcryptjs';

/**
 * Updates or creates a tenant's digital storefront profile.
 * Ensure the userId is valid and linked to a user with the TENANT role.
 */
export async function updateStorefrontAction(userId: string, profile: Partial<DigitalStorefront>) {
  try {
    // Ensure the user exists (needed for fresh SQLite DB)
    await prisma.user.upsert({
      where: { id: userId },
      update: {},
      create: {
        id: userId,
        email: `tenant-${userId}@mock.com`,
        name: 'Demo Tenant',
        password: 'mock_password',
        role: 'TENANT'
      }
    });

    const tenant = await prisma.tenant.upsert({
      where: { userId },
      update: {
        shopName: profile.shop_name,
        unitId: profile.unit_id,
        isOpen: profile.is_open,
        description: profile.description,
        logoUrl: profile.logo_url,
        galleryUrls: profile.gallery_urls ? JSON.stringify(profile.gallery_urls) : undefined,
        products: profile.products ? JSON.stringify(profile.products) : undefined,
      },
      create: {
        userId,
        shopName: profile.shop_name || 'Untitled Shop',
        unitId: profile.unit_id || 'PENDING',
        isOpen: profile.is_open ?? true,
        description: profile.description || '',
        logoUrl: profile.logo_url,
        galleryUrls: profile.gallery_urls ? JSON.stringify(profile.gallery_urls) : '[]',
        products: profile.products ? JSON.stringify(profile.products) : '[]',
      },
    });

    revalidatePath('/tenantdashboard/digital-storefront');
    revalidatePath('/');

    return {
      success: true,
      data: {
        id: tenant.id,
        shop_name: tenant.shopName,
        unit_id: tenant.unitId,
        is_open: tenant.isOpen,
        description: tenant.description,
        logo_url: tenant.logoUrl,
        gallery_urls: tenant.galleryUrls ? JSON.parse(tenant.galleryUrls) : [],
        products: tenant.products ? JSON.parse(tenant.products) : [],
      } as DigitalStorefront
    };
  } catch (error: any) {
    console.error('[UPDATE_STOREFRONT_ERROR]:', error);
    return { success: false, error: error.message || 'Failed to update storefront profile' };
  }
}

export async function getStorefrontAction(userId: string) {
  try {
    const tenant = await prisma.tenant.findUnique({
      where: { userId },
    });

    if (!tenant) return { success: false, error: 'No storefront found' };

    return {
      success: true,
      data: {
        id: tenant.id,
        shop_name: tenant.shopName,
        unit_id: tenant.unitId,
        is_open: tenant.isOpen,
        description: tenant.description,
        logo_url: tenant.logoUrl,
        gallery_urls: tenant.galleryUrls ? JSON.parse(tenant.galleryUrls) : [],
        products: tenant.products ? JSON.parse(tenant.products) : [],
      } as DigitalStorefront
    };
  } catch (error: any) {
    console.error('[GET_STOREFRONT_ERROR]:', error);
    return { success: false, error: error.message || 'Failed to fetch storefront' };
  }
}

export async function getAllStorefrontsAction() {
  try {
    const tenants = await prisma.tenant.findMany({
      where: { status: 'ACTIVE' },
      orderBy: { shopName: 'asc' },
    });

    return {
      success: true,
      data: tenants.map((t: any) => ({
        id: t.id,
        shop_name: t.shopName,
        unit_id: t.unitId,
        is_open: t.isOpen,
        description: t.description,
        logo_url: t.logoUrl,
        gallery_urls: t.galleryUrls ? JSON.parse(t.galleryUrls) : [],
        products: t.products ? JSON.parse(t.products) : [],
      } as DigitalStorefront))
    };
  } catch (error: any) {
    console.error('[GET_ALL_STOREFRONTS_ERROR]:', error);
    return { success: false, error: error.message || 'Failed to fetch directory' };
  }
}

/**
 * Fetch a specific shop profile by its primary database ID.
 */
export async function getStorefrontByIdAction(id: string) {
  try {
    const tenant = await prisma.tenant.findUnique({
      where: { id },
    });

    if (!tenant) return { success: false, error: 'Shop not found' };

    return {
      success: true,
      data: {
        id: tenant.id,
        shop_name: tenant.shopName,
        unit_id: tenant.unitId,
        is_open: tenant.isOpen,
        description: tenant.description,
        logo_url: tenant.logoUrl,
        gallery_urls: tenant.galleryUrls ? JSON.parse(tenant.galleryUrls) : [],
        products: tenant.products ? JSON.parse(tenant.products) : [],
      } as DigitalStorefront
    };
  } catch (error: any) {
    console.error('[GET_STOREFRONT_BY_ID_ERROR]:', error);
    return { success: false, error: error.message || 'Failed to fetch shop details' };
  }
}
/**
 * Registers a new tenant from the Admin Dashboard.
 * Creates a User account + Tenant profile in a single workflow.
 */
export async function registerTenantAction(data: {
  email: string;
  password: string;
  shopName: string;
  category: string;
  unitId: string;
  rentCost: number;
}) {
  try {
    // 1. Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (existingUser) {
      return { success: false, error: 'User already exists with this email address.' };
    }

    // 2. Hash the temporary password before saving
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // 3. Create the User & Tenant in a transaction
    const result = await prisma.$transaction(async (tx) => {
      const newUser = await tx.user.create({
        data: {
          email: data.email,
          password: hashedPassword, // Store securely
          name: data.shopName,
          role: 'TENANT',
        },
      });

      const newTenant = await tx.tenant.create({
        data: {
          userId: newUser.id,
          shopName: data.shopName,
          unitId: data.unitId,
          description: `Premier ${data.category} provider at SR Mall.`,
          galleryUrls: '[]',
        },
      });

      return { user: newUser, tenant: newTenant };
    });

    revalidatePath('/');
    revalidatePath('/admindashboard/tenant-monitoring');

    return {
      success: true,
      data: {
        userId: result.user.id,
        tenantId: result.tenant.id,
        shopName: result.tenant.shopName,
      }
    };
  } catch (error: any) {
    console.error('[REGISTER_TENANT_ERROR]:', error);
    return { success: false, error: error.message || 'Failed to register new tenant' };
  }
}
