import { Suspense, useId, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useStoredFlag } from '../../hooks/useStoredFlag';
import { UserMenu } from './UserMenu';
import { ErrorBoundary } from '../../components/ErrorBoundary';
import { LoadingState } from '../../components/LoadingState';
import { BannerToggle } from './BannerToggle';
import { Breadcrumbs } from './Breadcrumbs';
import { HeroSlider } from './HeroSlider';
import { MainNav } from './MainNav';
import { PageCrash } from './PageCrash';
import { SideNav } from './SideNav';
import { SiteFooter } from './SiteFooter';

/**
 * Каркас сторінки: нерухома шапка (банер і меню), бічне меню, хлібні крихти та область вмісту.
 * Висота каркаса дорівнює `100dvh`, тому прокручується лише `<main>`, а не вікно.
 */
export function Layout() {
    const { pathname } = useLocation();
    const bannerId = useId();
    const contentRef = useRef<HTMLElement>(null);
    const [isBannerHidden, toggleBanner] = useStoredFlag('pet-protect.banner-hidden');

    // Оскільки прокручується область вмісту, а не вікно, браузер не скидає позицію прокручування
    // під час переходу між сторінками. Це виконується вручну.
    useLayoutEffect(() => {
        contentRef.current?.scrollTo({ top: 0 });
    }, [pathname]);

    return (
        <div className="layout">
            <header className="layout__header">
                {!isBannerHidden && <HeroSlider id={bannerId} />}
                <div className="layout__bar">
                    <MainNav />
                    <BannerToggle
                        bannerId={bannerId}
                        isHidden={isBannerHidden}
                        onToggle={toggleBanner}
                    />
                    <UserMenu />
                </div>
            </header>
            <div className="layout__body">
                <SideNav />
                <div className="layout__main">
                    <Breadcrumbs />
                    <main ref={contentRef} className="layout__content">
                        <div className="page layout__page">
                            {/* key={pathname}: перехід на іншу сторінку скидає стан помилки
                               ErrorBoundary. */}
                            <ErrorBoundary key={pathname} fallback={<PageCrash />}>
                                {/* Під час завантаження чанка сторінки шапка й меню залишаються на
                                   екрані. */}
                                <Suspense fallback={<LoadingState />}>
                                    <Outlet />
                                </Suspense>
                            </ErrorBoundary>
                        </div>
                        <SiteFooter />
                    </main>
                </div>
            </div>
        </div>
    );
}
