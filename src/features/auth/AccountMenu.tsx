import type { User } from '@supabase/supabase-js';
import { useMutation } from '@tanstack/react-query';
import { useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDismiss } from '../../hooks/useDismiss';
import { signOut } from './authRepository';

/**
 * Меню користувача: аватар (на широких екранах ще й ім'я) відкриває панель з даними акаунта,
 * посиланням «My requests» і кнопкою «Sign out». Так у шапці один компактний елемент
 * замість рядка кнопок, який на вузьких екранах доводилося переносити.
 *
 * Це патерн «disclosure» (кнопка з `aria-expanded`), а не `role="menu"`: він не вимагає
 * окремої навігації стрілками, і все працює звичайним Tab.
 */
export function AccountMenu({ user }: { user: User }) {
    const panelId = useId();
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);
    const signOutMutation = useMutation({ mutationFn: signOut });

    useDismiss(containerRef, isOpen, (reason) => {
        setIsOpen(false);
        if (reason === 'escape') {
            toggleRef.current?.focus();
        }
    });

    const name: string = user.user_metadata.full_name ?? user.email ?? 'Account';
    const avatarUrl: string | undefined = user.user_metadata.avatar_url;

    return (
        <div className="account-menu" ref={containerRef}>
            <button
                ref={toggleRef}
                type="button"
                className="account-menu__toggle"
                aria-expanded={isOpen}
                aria-controls={isOpen ? panelId : undefined}
                title={name}
                onClick={() => setIsOpen((open) => !open)}
            >
                {avatarUrl ? (
                    <img
                        className="account-menu__avatar"
                        src={avatarUrl}
                        alt=""
                        width={36}
                        height={36}
                        referrerPolicy="no-referrer"
                    />
                ) : (
                    // Без аватарки показуємо першу літеру імені.
                    <span className="account-menu__avatar account-menu__avatar--initial" aria-hidden="true">
                        {name.trim().charAt(0).toUpperCase()}
                    </span>
                )}
                {/* На телефонах ім'я візуально приховане, але лишається назвою кнопки для скрінрідера. */}
                <span className="account-menu__name">{name}</span>
                <span className="account-menu__caret" aria-hidden="true">
                    ▾
                </span>
            </button>

            {isOpen && (
                <div id={panelId} className="account-menu__panel">
                    <div className="account-menu__who">
                        <strong>{name}</strong>
                        {user.email && user.email !== name && <span>{user.email}</span>}
                    </div>
                    <Link
                        to="/account/requests"
                        className="account-menu__item"
                        onClick={() => setIsOpen(false)}
                    >
                        My requests
                    </Link>
                    <button
                        type="button"
                        className="account-menu__item"
                        disabled={signOutMutation.isPending}
                        onClick={() => signOutMutation.mutate()}
                    >
                        {signOutMutation.isPending ? 'Signing out...' : 'Sign out'}
                    </button>
                    {signOutMutation.isError && (
                        <p className="account-menu__error" role="alert">
                            Could not sign out. Please try again.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}
