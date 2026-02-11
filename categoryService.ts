import { prisma } from './db';
import type { Category } from '@/types/index';

export async function getCategoryTree(): Promise<Category[]> {
  const categories = await prisma.category.findMany({
    where: { level: 1 }, // Only get top-level categories
    include: {
      subcategories: {
        include: {
          subcategories: true,
        },
      },
    },
  });

  return categories;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const category = await prisma.category.findUnique({
    where: { slug },
    include: {
      subcategories: {
        include: {
          subcategories: true,
        },
      },
    },
  });

  return category;
}

export async function getSubcategoriesByParent(parentId: string): Promise<Category[]> {
  const categories = await prisma.category.findMany({
    where: { parentId },
    include: {
      subcategories: true,
    },
  });

  return categories;
}

export async function createCategory(data: {
  parentId?: string;
  level: number;
  nameKo: string;
  nameEn?: string;
  slug: string;
  descriptionKo?: string;
  descriptionEn?: string;
  tags?: string[];
}): Promise<Category> {
  const category = await prisma.category.create({
    data,
  });

  return category;
}

export async function updateCategory(
  id: string,
  data: Partial<{
    nameKo: string;
    nameEn?: string;
    descriptionKo?: string;
    descriptionEn?: string;
    tags?: string[];
  }>
): Promise<Category> {
  const category = await prisma.category.update({
    where: { id },
    data,
  });

  return category;
}

export async function deleteCategory(id: string): Promise<void> {
  await prisma.category.delete({
    where: { id },
  });
}
