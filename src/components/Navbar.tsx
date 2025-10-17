import { ModeToggle } from "@/components/theme-toggle";
import Link from "next/link";

const Navbar = () => {
    return (
        <div className="dark:text-white flex h-20 py-4 justify-center border-b border-b-zinc-700">
            <header className="w-3/4 flex items-center h-full justify-between">
                <h1 className=" text-2xl">Pratice</h1>
                <div className="flex space-x-10">
                    <Link href="/" className="hover:text-zinc-400">Home</Link>
                    <Link href="/create-product" className="hover:text-zinc-400">Create Product</Link>
                    <Link href="/products" className="hover:text-zinc-400">Products</Link>
                    <ModeToggle />
                </div>
            </header>
        </div>
    )
}

export default Navbar;