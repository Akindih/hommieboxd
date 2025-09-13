'use client';
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';

type NavLink = {
    href: string;
    label: string;
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};


export function Navbar() {
    const pathname = usePathname();
    const { data: session, status } = useSession();

    const OGlinks: NavLink[] = [
        { href: '/shows', label: 'Shows' },
        { href: '/lists', label: 'Lists' },
    ];

    const authLinks: NavLink[] = session ? [
        {
            href: '/account',
            label: session.user?.username || session.user?.email?.split('@')[0] || 'Account'
        },
        {
            href: '#',
            label: 'Sign out',
            onClick: (e) => {
                e.preventDefault();
                signOut({callbackUrl: '/'});
            }
        }
    ]   : [
        { href: '/auth/login', label: 'Sign in' },
    ];
    
    const links = [...OGlinks, ...authLinks];

        return (
            <nav className='bg-white text-white p-4 border-gray-300 border-2'>
                <div className='gap-10 pl-30 flex items-center'>
                    <Link href="/" className="text-2xl font-bold font-mono text-black pl-25">
                        Hommie
                    </Link>

                    <div className="space-x-4 text-black font-mono">
                        {links.map((link, index) => (
                            <Link
                                key={`${link.href}-${index}`}
                                href={link.href}
                                onClick={link.onClick}
                                className={`hover:text-gray-400 ${
                                    pathname === link.href ? 'text-black font-bold' : ''
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="absolute right-4 top-4 w-full max-w-sm min-w-[220px] ml-auto">
                    <div className="relative flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"
                             className="absolute w-5 h-5 top-2.5 left-2.5 text-slate-600">
                            <path fillRule="evenodd"
                                  d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z"
                                  clipRule="evenodd"/>
                        </svg>

                        <input
                            className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md pl-10 pr-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow font-mono"
                            placeholder="Search runways..."
                        />

                        <button
                            className="rounded-md font-mono bg-black py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-gray-800 focus:shadow-none active:bg-gray-800 hover:bg-gray-800 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2"
                            type="button"
                        >
                            Search
                        </button>
                    </div>
                </div>
            </nav>
        );
}
