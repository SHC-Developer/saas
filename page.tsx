'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function Home() {
  const { t } = useLanguage();

  const categories = [
    { slug: 'pet-food', name: t('category.petFood'), color: 'bg-red-100' },
    { slug: 'pet-supplies', name: t('category.petSupplies'), color: 'bg-blue-100' },
    { slug: 'pet-services', name: t('category.petServices'), color: 'bg-green-100' },
    { slug: 'pet-lifestyle', name: t('category.petLifestyle'), color: 'bg-yellow-100' },
    { slug: 'pet-entertainment', name: t('category.petEntertainment'), color: 'bg-purple-100' },
    { slug: 'pet-funeral', name: t('category.petFuneral'), color: 'bg-gray-100' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">{t('common.appName')}</h1>
        <p className="text-xl text-gray-600 mb-8">
          반려동물의 생애 전주기를 함께하는 통합 플랫폼
        </p>
        <input
          type="text"
          placeholder="검색어를 입력하세요"
          className="w-full max-w-2xl px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </section>

      {/* Category Cards */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">카테고리</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className={`${category.color} p-6 rounded-lg hover:shadow-lg transition-shadow`}
            >
              <h3 className="text-xl font-bold">{category.name}</h3>
              <p className="text-gray-600 mt-2">자세히 보기</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 p-8 rounded-lg mb-12">
        <h2 className="text-2xl font-bold mb-6">주요 기능</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-bold mb-2">개인화된 추천</h3>
            <p className="text-gray-600">
              반려동물 정보에 기반한 맞춤형 추천을 받으세요
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-2">원스톱 서비스</h3>
            <p className="text-gray-600">
              모든 반려동물 관련 서비스를 한 곳에서 찾으세요
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-2">커뮤니티</h3>
            <p className="text-gray-600">
              다른 반려동물 보호자들과 경험을 공유하세요
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
