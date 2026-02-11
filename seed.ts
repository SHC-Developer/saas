import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // 펫푸드 대분류
  const petFood = await prisma.category.create({
    data: {
      level: 1,
      nameKo: '펫푸드',
      nameEn: 'Pet Food',
      slug: 'pet-food',
      descriptionKo: '반려동물 먹거리 관련 상품',
      descriptionEn: 'Pet food and nutrition products',
      tags: ['food', 'diet', 'nutrition'],
    },
  });

  // 펫푸드 중분류
  const mainFood = await prisma.category.create({
    data: {
      parentId: petFood.id,
      level: 2,
      nameKo: '주식 사료',
      nameEn: 'Main Food',
      slug: 'main-food',
      tags: ['dry', 'wet', 'functional'],
    },
  });

  // 펫푸드 소분류
  await prisma.category.createMany({
    data: [
      {
        parentId: mainFood.id,
        level: 3,
        nameKo: '건식 사료',
        nameEn: 'Dry Food',
        slug: 'dry-food',
        tags: ['kibble', 'dry'],
      },
      {
        parentId: mainFood.id,
        level: 3,
        nameKo: '습식 사료',
        nameEn: 'Wet Food',
        slug: 'wet-food',
        tags: ['canned', 'wet'],
      },
      {
        parentId: mainFood.id,
        level: 3,
        nameKo: '기능성 사료',
        nameEn: 'Functional Food',
        slug: 'functional-food',
        tags: ['hypoallergenic', 'weight-management', 'senior'],
      },
    ],
  });

  // 간식 중분류
  const treats = await prisma.category.create({
    data: {
      parentId: petFood.id,
      level: 2,
      nameKo: '간식',
      nameEn: 'Treats',
      slug: 'treats',
      tags: ['snacks', 'training'],
    },
  });

  await prisma.category.createMany({
    data: [
      {
        parentId: treats.id,
        level: 3,
        nameKo: '육포/육포',
        nameEn: 'Jerky',
        slug: 'jerky',
        tags: ['meat', 'protein'],
      },
      {
        parentId: treats.id,
        level: 3,
        nameKo: '비스킷',
        nameEn: 'Biscuits',
        slug: 'biscuits',
        tags: ['dental', 'crunchy'],
      },
    ],
  });

  // 펫용품 대분류
  const petSupplies = await prisma.category.create({
    data: {
      level: 1,
      nameKo: '펫용품',
      nameEn: 'Pet Supplies',
      slug: 'pet-supplies',
      descriptionKo: '반려동물 용품 및 악세서리',
      descriptionEn: 'Pet accessories and supplies',
      tags: ['supplies', 'accessories', 'gear'],
    },
  });

  // 펫용품 중분류
  const toys = await prisma.category.create({
    data: {
      parentId: petSupplies.id,
      level: 2,
      nameKo: '장난감',
      nameEn: 'Toys',
      slug: 'toys',
      tags: ['play', 'interactive', 'chew'],
    },
  });

  await prisma.category.createMany({
    data: [
      {
        parentId: toys.id,
        level: 3,
        nameKo: '인터랙티브 장난감',
        nameEn: 'Interactive Toys',
        slug: 'interactive-toys',
        tags: ['puzzle', 'mental-stimulation'],
      },
      {
        parentId: toys.id,
        level: 3,
        nameKo: '씹는 장난감',
        nameEn: 'Chew Toys',
        slug: 'chew-toys',
        tags: ['durable', 'dental'],
      },
    ],
  });

  // 펫 서비스 대분류
  const petServices = await prisma.category.create({
    data: {
      level: 1,
      nameKo: '펫 서비스',
      nameEn: 'Pet Services',
      slug: 'pet-services',
      descriptionKo: '반려동물 관련 서비스',
      descriptionEn: 'Professional pet services',
      tags: ['services', 'professional', 'care'],
    },
  });

  // 펫 서비스 중분류
  const grooming = await prisma.category.create({
    data: {
      parentId: petServices.id,
      level: 2,
      nameKo: '미용 서비스',
      nameEn: 'Grooming Services',
      slug: 'grooming-services',
      tags: ['grooming', 'bathing', 'styling'],
    },
  });

  await prisma.category.createMany({
    data: [
      {
        parentId: grooming.id,
        level: 3,
        nameKo: '목욕 및 드라이',
        nameEn: 'Bath & Dry',
        slug: 'bath-dry',
        tags: ['bathing', 'cleaning'],
      },
      {
        parentId: grooming.id,
        level: 3,
        nameKo: '손톱 깎기',
        nameEn: 'Nail Trimming',
        slug: 'nail-trimming',
        tags: ['grooming', 'maintenance'],
      },
    ],
  });

  // 의료 서비스 중분류
  const medical = await prisma.category.create({
    data: {
      parentId: petServices.id,
      level: 2,
      nameKo: '의료 서비스',
      nameEn: 'Medical Services',
      slug: 'medical-services',
      tags: ['veterinary', 'health', 'care'],
    },
  });

  await prisma.category.createMany({
    data: [
      {
        parentId: medical.id,
        level: 3,
        nameKo: '정기 검진',
        nameEn: 'Regular Checkup',
        slug: 'regular-checkup',
        tags: ['veterinary', 'preventive'],
      },
      {
        parentId: medical.id,
        level: 3,
        nameKo: '예방 접종',
        nameEn: 'Vaccination',
        slug: 'vaccination',
        tags: ['preventive', 'health'],
      },
    ],
  });

  // 펫 라이프스타일 대분류
  const petLifestyle = await prisma.category.create({
    data: {
      level: 1,
      nameKo: '펫 라이프스타일',
      nameEn: 'Pet Lifestyle',
      slug: 'pet-lifestyle',
      descriptionKo: '반려동물과의 생활 관련 상품',
      descriptionEn: 'Lifestyle products for pet owners',
      tags: ['lifestyle', 'living', 'experience'],
    },
  });

  // 펫 라이프스타일 중분류
  const housing = await prisma.category.create({
    data: {
      parentId: petLifestyle.id,
      level: 2,
      nameKo: '하우징',
      nameEn: 'Housing',
      slug: 'housing',
      tags: ['bed', 'crate', 'shelter'],
    },
  });

  await prisma.category.createMany({
    data: [
      {
        parentId: housing.id,
        level: 3,
        nameKo: '침대 및 쿠션',
        nameEn: 'Beds & Cushions',
        slug: 'beds-cushions',
        tags: ['comfort', 'rest'],
      },
      {
        parentId: housing.id,
        level: 3,
        nameKo: '케이지 및 크레이트',
        nameEn: 'Cages & Crates',
        slug: 'cages-crates',
        tags: ['training', 'safety'],
      },
    ],
  });

  // 펫 엔터테인먼트 대분류
  const petEntertainment = await prisma.category.create({
    data: {
      level: 1,
      nameKo: '펫 엔터테인먼트',
      nameEn: 'Pet Entertainment',
      slug: 'pet-entertainment',
      descriptionKo: '반려동물 엔터테인먼트 서비스',
      descriptionEn: 'Entertainment and activities for pets',
      tags: ['entertainment', 'activity', 'fun'],
    },
  });

  // 펫 엔터테인먼트 중분류
  const daycare = await prisma.category.create({
    data: {
      parentId: petEntertainment.id,
      level: 2,
      nameKo: '데이케어',
      nameEn: 'Daycare',
      slug: 'daycare',
      tags: ['care', 'socialization', 'play'],
    },
  });

  await prisma.category.createMany({
    data: [
      {
        parentId: daycare.id,
        level: 3,
        nameKo: '반일 데이케어',
        nameEn: 'Half Day Daycare',
        slug: 'half-day-daycare',
        tags: ['daycare', 'socialization'],
      },
      {
        parentId: daycare.id,
        level: 3,
        nameKo: '전일 데이케어',
        nameEn: 'Full Day Daycare',
        slug: 'full-day-daycare',
        tags: ['daycare', 'care'],
      },
    ],
  });

  // 펫 장례 대분류
  const petFuneral = await prisma.category.create({
    data: {
      level: 1,
      nameKo: '펫 장례',
      nameEn: 'Pet Funeral',
      slug: 'pet-funeral',
      descriptionKo: '반려동물 장례 및 추도 서비스',
      descriptionEn: 'Pet funeral and memorial services',
      tags: ['funeral', 'memorial', 'cremation'],
    },
  });

  // 펫 장례 중분류
  const cremation = await prisma.category.create({
    data: {
      parentId: petFuneral.id,
      level: 2,
      nameKo: '화장 서비스',
      nameEn: 'Cremation Services',
      slug: 'cremation-services',
      tags: ['cremation', 'funeral'],
    },
  });

  await prisma.category.createMany({
    data: [
      {
        parentId: cremation.id,
        level: 3,
        nameKo: '개별 화장',
        nameEn: 'Individual Cremation',
        slug: 'individual-cremation',
        tags: ['cremation', 'individual'],
      },
      {
        parentId: cremation.id,
        level: 3,
        nameKo: '합동 화장',
        nameEn: 'Group Cremation',
        slug: 'group-cremation',
        tags: ['cremation', 'group'],
      },
    ],
  });

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
