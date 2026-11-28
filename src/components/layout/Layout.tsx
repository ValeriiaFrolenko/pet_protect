import { Suspense, useId, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useStoredFlag } from '../../hooks/useStoredFlag';
import { UserMenu } from '../../features/auth/UserMenu';
import { ErrorBoundary } from '../ErrorBoundary';
import { LoadingState } from '../LoadingState';
import { BannerToggle } from './BannerToggle';
import { Breadcrumbs } from './Breadcrumbs';
import { HeroSlider } from './HeroSlider';
import { MainNav } from './MainNav';
import { PageCrash } from './PageCrash';
import { SideNav } from './SideNav';
import { SiteFooter } from './SiteFooter';

/**
 * Каркас сторінки: нерухома шапка (банер + меню), ліве меню, хлібні крихти і блок контенту, що
 * прокручується окремо. Висота — `100dvh`, тому прокручується лише `<main>`, а не вікно.
 */
export function Layout() {
    const { pathname } = useLocation();
    const bannerId = useId();
    const contentRef = useRef<HTMLElement>(null);
    const [isBannerHidden, toggleBanner] = useStoredFlag('pet-protect.banner-hidden');

    // Прокручується блок контенту, а не вікно, тому браузер сам не скидає прокрутку
    // при переході на іншу сторінку. Робимо це вручну.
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
                            {/* key={pathname}: після помилки перехід на іншу сторінку скидає boundary. */}
                            <ErrorBoundary key={pathname} fallback={<PageCrash />}>
                                {/* Шапка і меню лишаються на місці, поки вантажиться чанк сторінки. */}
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
