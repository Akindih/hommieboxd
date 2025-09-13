'use client'

import { useSession } from 'next-auth/react';

export default function Home() {
    const { data: session, status } = useSession();
  return (
    <section className="relative min-h-screen flex-1 overflow-hidden">
      <div
        aria-hidden="true"
        className="
          absolute inset-0 -z-10 pointer-events-none
          bg-fixed bg-no-repeat bg-right bg-contain
          opacity-60
          bg-[url('/dancer.jpg')]
        "
      />

        <div className="relative mx-auto w-full max-w-7xl px-6 md:px-10">
            <h1 className="text-6xl sm:text-7xl md:text-8xl pt-30 lg:text-9xl font-extrabold tracking-tight leading-[0.9]">
                {session
                    ? `Welcome ${session.user.username ?? session.user.name ?? "User"}`
                    : "Welcome to Hommie"}
            </h1>
            <p className="mt-4 text-lg sm:text-xl font-mono text-black0">
                Your fashion show archive.
            </p>
            <ul className="mt-2 list-inside font-mono text-black">
                <li>Track</li>
                <li>Review</li>
                <li>Discover</li>
                <li>Learn</li>
            </ul>
            <hr className="flex my-12 h-px w-1/2 border-t-0 bg-transparent bg-gradient-to-r from-transparent via-neutral-800 to-transparent opacity-75 dark:via-neutral-800"/>
            <p className="text-lg sm:text-xl font-mono text-black">
                Featured shows
            </p>
        </div>
    </section>
  );
}