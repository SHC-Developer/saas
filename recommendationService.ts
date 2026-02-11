import { prisma } from './db';
import type { Pet, RecommendationResult } from '@/types/index';

// Rule-based recommendation engine
export async function getRuleBasedRecommendations(
  pet: Pet,
  selectedCategorySlugs?: string[]
): Promise<RecommendationResult[]> {
  const recommendations: RecommendationResult[] = [];

  // Example rules based on pet profile
  const rules: Array<{
    condition: (pet: Pet) => boolean;
    categorySlugs: string[];
  }> = [
    {
      condition: (p) => p.age && p.age > 7,
      categorySlugs: ['senior-care', 'joint-supplements', 'senior-grooming'],
    },
    {
      condition: (p) => p.allergies && p.allergies.length > 0,
      categorySlugs: ['hypoallergenic-food', 'skin-supplements', 'dermatology-services'],
    },
    {
      condition: (p) => p.diseases && p.diseases.includes('슬개골'),
      categorySlugs: ['ramp-stairs', 'joint-supplements', 'rehabilitation-services'],
    },
    {
      condition: (p) => p.weight && p.weight > 30,
      categorySlugs: ['weight-management-food', 'exercise-toys', 'fitness-services'],
    },
    {
      condition: (p) => p.activityLevel === 'high',
      categorySlugs: ['interactive-toys', 'exercise-services', 'outdoor-gear'],
    },
  ];

  // Apply matching rules
  for (const rule of rules) {
    if (rule.condition(pet)) {
      // Fetch categories matching the slugs
      const categories = await prisma.category.findMany({
        where: {
          slug: {
            in: rule.categorySlugs,
          },
        },
      });

      for (const category of categories) {
        recommendations.push({
          id: category.id,
          title: category.nameKo,
          description: category.descriptionKo || '',
          category: category.slug,
        });
      }
    }
  }

  return recommendations;
}

// Cross-category recommendations (items frequently viewed together)
export async function getCrossCategoryRecommendations(
  selectedCategorySlugs: string[]
): Promise<RecommendationResult[]> {
  const crossCategoryMap: Record<string, string[]> = {
    'medical-care': ['supplements', 'health-products', 'grooming-services'],
    'grooming-services': ['grooming-products', 'health-products'],
    'boarding-services': ['toys', 'treats', 'health-products'],
    'training-services': ['training-treats', 'interactive-toys', 'behavioral-products'],
  };

  const recommendations: RecommendationResult[] = [];

  for (const slug of selectedCategorySlugs) {
    const relatedSlugs = crossCategoryMap[slug] || [];

    const categories = await prisma.category.findMany({
      where: {
        slug: {
          in: relatedSlugs,
        },
      },
    });

    for (const category of categories) {
      recommendations.push({
        id: category.id,
        title: category.nameKo,
        description: category.descriptionKo || '',
        category: category.slug,
      });
    }
  }

  return recommendations;
}

// Placeholder for AI/ML-based recommendations (future enhancement)
export async function getAIBasedRecommendations(
  userId: string,
  context?: {
    recentlyViewed?: string[];
    favorites?: string[];
    purchaseHistory?: string[];
  }
): Promise<RecommendationResult[]> {
  // TODO: Implement AI/ML recommendation engine
  // This could integrate with external ML services or use collaborative filtering
  // For now, return empty array as placeholder
  return [];
}

// Combine multiple recommendation strategies
export async function getCombinedRecommendations(
  pet: Pet,
  userId: string,
  selectedCategorySlugs?: string[],
  useAI: boolean = false
): Promise<RecommendationResult[]> {
  const allRecommendations: RecommendationResult[] = [];

  // Get rule-based recommendations
  const ruleBasedRecs = await getRuleBasedRecommendations(pet, selectedCategorySlugs);
  allRecommendations.push(...ruleBasedRecs);

  // Get cross-category recommendations
  if (selectedCategorySlugs && selectedCategorySlugs.length > 0) {
    const crossCategoryRecs = await getCrossCategoryRecommendations(selectedCategorySlugs);
    allRecommendations.push(...crossCategoryRecs);
  }

  // Get AI-based recommendations if enabled
  if (useAI) {
    const aiRecs = await getAIBasedRecommendations(userId);
    allRecommendations.push(...aiRecs);
  }

  // Remove duplicates based on category ID
  const uniqueRecommendations = Array.from(
    new Map(allRecommendations.map((item) => [item.id, item])).values()
  );

  return uniqueRecommendations;
}
