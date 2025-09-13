import type { Metadata } from 'next';
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Providers from './providers';
import './globals.css';

export const metadata: Metadata = {
    title: 'Hommie',
    description: 'Fashion show paradise',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className="min-h-screen flex flex-col">
                <Providers>
                    <Navbar />
                    <main className="flex-1">
                        {children}
                    </main>
                    <Footer />
                </Providers>
            </body>
        </html>
    );
}