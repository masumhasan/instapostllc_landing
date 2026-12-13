import Link from "next/link";
import QuickCall from "./home/QuickCall";
import Image from "next/image";
import logo from "../assets/instapost-logo.svg";
import { FooterSocialLinks } from "./FooterSocialLinks";

const footerLinks = {
  products: [
    { label: "Pricing", href: "#" },
    { label: "Features", href: "/features" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export function MainFooter() {
  return (
    <div>
      <QuickCall></QuickCall>

      <footer className="bg-[#1a1a1a] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Side - Logo and Description */}
            <div>
              
              <Link href="/" className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 mb-4">
                <Image src={logo} alt="Logo" width={160} height={40} />
              </Link>
              <p className="text-sm text-gray-400 mb-6 max-w-md">
               InstaSignTracker Helps Real Estate Sign Companies Manage
                Installations, Service Calls, Inventory, And Installers From One
                Platform.
              </p>
              <FooterSocialLinks />
            </div>

            {/* Right Side - Links */}
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold mb-4 text-white">Products</h3>
                <ul className="space-y-3">
                  {footerLinks.products.map((link, index) => (
                    <li key={`${link.label}-${index}`}>
                      <Link
                        href={link.href}
                        className="text-sm text-gray-400 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-4 text-white">Company</h3>
                <ul className="space-y-3">
                  {footerLinks.company.map((link, index) => (
                    <li key={`${link.label}-${index}`}>
                      <Link
                        href={link.href}
                        className="text-sm text-gray-400 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              All rights Reserved To InstaSignTracker
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                Privacy policy
              </Link>
              <Link
                href="/terms"
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                Terms and Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
