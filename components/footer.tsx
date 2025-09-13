export function Footer() {
    return (
        <footer className="bg-white shadow-sm p-5 dark:bg-white border-2 border-gray-300">
            <div className="w-full mx-auto max-w-screen-xl md:flex md:items-center md:justify-between">
            <span className="text-sm text-gray-500 dark:text-gray-400 font-mono ">
                <a href="https://github.com/heywoody/summerproject" className="hover:underline text-black">Hommie</a>. All rights reserved.
            </span>
                <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-black font-mono sm:mt-0">
                    <li>
                        <a href="#" className="hover:underline me-4 md:me-6">About</a>
                    </li>
                    <li>
                        <a href="#" className="hover:underline me-4 md:me-6">Contact</a>
                    </li>
                    <li>
                        <a href="#" className="hover:underline me-4 md:me-6">Privacy Policy</a>
                    </li>
                </ul>
            </div>
        </footer>
    )
}