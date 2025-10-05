import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0b1220] text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-14 md:grid-cols-3">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Image src="/Frame 1000003676.png" alt="" width={100} height={35} />
          </div>
          <p className="text-white/70 text-sm">Space biology, made simple.</p>
        </div>

        <div>
          <h5 className="mb-3 font-semibold">Quick Links</h5>
          <ul className="space-y-2 text-white/80 text-sm">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/research">Research</Link></li>
            <li><Link href="/categories">Categories</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="mb-3 font-semibold">Get updates</h5>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="Email address"
              className="h-10 flex-1 rounded-md bg-white/10 px-3 text-sm text-white placeholder-white/60 outline-none ring-1 ring-white/20"
            />
            <button className="h-10 rounded-md bg-white px-4 text-sm font-semibold text-black">
              Subscribe
            </button>
          </form>
          <p className="mt-2 text-xs text-white/60">No spam. Unsubscribe anytime.</p>

          <div className="mt-4 flex gap-4 text-white/80 text-lg">
            <Link href="https://facebook.com" target="_blank" aria-label="Facebook" className="hover:text-blue-500">
              <FaFacebookF />
            </Link>
            <Link href="https://instagram.com" target="_blank" aria-label="Instagram" className="hover:text-pink-500">
              <FaInstagram />
            </Link>
            <Link href="https://x.com" target="_blank" aria-label="X" className="hover:text-gray-400">
              <FaXTwitter />
            </Link>
            <Link href="https://youtube.com" target="_blank" aria-label="YouTube" className="hover:text-red-500">
              <FaYoutube />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © 2025 - COSMOS. All rights reserved.
      </div>
    </footer>
  );
}
