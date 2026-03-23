'use server';

import { prisma } from '@srmall/database';
import { revalidatePath } from 'next/cache';

export async function getSiteConfig() {
  try {
    let config = await prisma.siteConfig.findUnique({
      where: { id: 'singleton' }
    });

    if (!config) {
      // Create default config if it doesn't exist
      config = await prisma.siteConfig.create({
        data: {
          id: 'singleton',
          heroTitle: "Experience the Future of Shopping.",
          heroSubtitle: "Discover world-class retail, dining, and workspace solutions at SR Mall — your digital concierge for everything mall-related.",
          heroBgUrl: "https://images.unsplash.com/photo-1519642918688-7e43b19245d8?auto=format&fit=crop&q=80&w=2000",
          heroOverlayDark: 40,
          primaryBtnText: "Explore Now",
          isMaintenance: false
        }
      });
    }

    return config;
  } catch (error) {
    console.error('Failed to fetch site config:', error);
    return null;
  }
}

export async function updateSiteConfig(data: {
  heroTitle?: string;
  heroSubtitle?: string;
  heroBgUrl?: string;
  heroOverlayDark?: number;
  primaryBtnText?: string;
  isMaintenance?: boolean;
}) {
  try {
    const config = await prisma.siteConfig.upsert({
      where: { id: 'singleton' },
      update: data,
      create: {
        id: 'singleton',
        heroTitle: data.heroTitle || "Experience the Future of Shopping.",
        heroSubtitle: data.heroSubtitle || "Description...",
        ...data
      }
    });

    revalidatePath('/public-view');
    revalidatePath('/admindashboard/site-config');
    return { success: true, config };
  } catch (error) {
    console.error('Failed to update site config:', error);
    return { success: false };
  }
}
