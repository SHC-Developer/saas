'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { useLanguage } from '@/context/LanguageContext';
import { LanguageToggle } from './LanguageToggle';

export function Header() {
  const { data: session } = useSession();
  const { t } = useLanguage();

  return (
    <header className="bg-white shadow">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            {t('common.appName')}
          </Link>

          <div className="flex gap-6 items-center">
            <Link href="/" className="text-gray-700 hover:text-blue-600">
              {t('common.home')}
            </Link>
            <Link href="/faq" className="text-gray-700 hover:text-blue-600">
              {t('common.faq')}
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600">
              {t('common.contact')}
            </Link>

            {session ? (
              <>
                <Link href="/mypage" className="text-gray-700 hover:text-blue-600">
                  {t('common.mypage')}
                </Link>
                {session.user?.role === 'admin' && (
                  <Link href="/admin" className="text-gray-700 hover:text-blue-600">
                    {t('common.admin')}
                  </Link>
                )}
                <button
                  onClick={() => signOut()}
                  className="text-gray-700 hover:text-blue-600"
                >
                  {t('common.logout')}
                </button>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="text-gray-700 hover:text-blue-600">
                  {t('common.login')}
                </Link>
                <Link
                  href="/auth/register"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  {t('common.register')}
                </Link>
              </>
            )}

            <LanguageToggle />
          </div>
        </div>
      </nav>
    </header>
  );
}
