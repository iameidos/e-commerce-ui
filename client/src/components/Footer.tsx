import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  return (
    <div className="mt-16 flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between md:gap-0 bg-gray-800 p-8 rounded-lg">
      <div className="flex flex-col gap-4 items-center md:items-start">
        <Link href="/" className="flex items-center">
          <Image src="/logo.png" alt="Logo Website" width={36} height={36} />
          <p className="hidden md:block text-md font-medium tracking-wider text-white">E-COMMERCE.</p>
        </Link>
        <p className="text-sm text-gray-400">Copyright 2025 TrendLama.</p>
        <p className="text-sm text-gray-400">All rights reserved.</p>
      </div>

      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">Links</p>
        <Link href="/" className="hover:underline text-xs">
          Homepage
        </Link>
        <Link href="/" className="hover:underline text-xs">
          Contact
        </Link>
        <Link href="/" className="hover:underline text-xs">
          Terms of Service
        </Link>
        <Link href="/" className="hover:underline text-xs">
          Privacy Policy
        </Link>
      </div>

      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">Links</p>
        <Link href="/" className="hover:underline text-xs">
          All Products
        </Link>
        <Link href="/" className="hover:underline text-xs">
          New Arrivals
        </Link>
        <Link href="/" className="hover:underline text-xs">
          Best Seller
        </Link>
        <Link href="/" className="hover:underline text-xs">
          Sale
        </Link>
      </div>

      <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
        <p className="text-sm text-amber-50">Links</p>
        <Link href="/" className="hover:underline text-xs">
          About
        </Link>
        <Link href="/" className="hover:underline text-xs">
          Contact
        </Link>
        <Link href="/" className="hover:underline text-xs">
          Blog
        </Link>
        <Link href="/" className="hover:underline text-xs">
          Affiliate Program
        </Link>
      </div>
    </div>
  );
};

export default Footer;
