"use client"

import Link from "next/link";

export default function Header () {
    return (
        <header className="bg-white shadow border-b">
            <div className="container mx-auto flex justfy-between items-center py-6">
                <div className="flex items-center gap-4">
                    <Link href='/' className="font-bold text-xl text-gray-700 hover:text-gray-900">
                        Escritório XYZ
                    </Link>

                    <nav className="hidden md:flex items-center gap-6 text-gray-700 hover:text-gray-900">
                        <Link href='/about'>About</Link>
                        <Link href='/services'>Services</Link>
                        <Link href='/blog'>Blog</Link>
                        <Link href='/contact'>Contact</Link>

                        <Link href="/contact" className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-md">
                            Fale Conosco
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    )
}