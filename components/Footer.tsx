import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-dark-700 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              VGHUB
            </h3>
            <p className="text-gray-400 text-sm">
              Your ultimate destination for games and apps. Discover, play, and enjoy.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Store</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/store" className="hover:text-white transition-colors">
                  Browse Games
                </Link>
              </li>
              <li>
                <Link href="/store?category=free" className="hover:text-white transition-colors">
                  Free Games
                </Link>
              </li>
              <li>
                <Link href="/store?category=on-sale" className="hover:text-white transition-colors">
                  On Sale
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/help" className="hover:text-white transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund" className="hover:text-white transition-colors">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-dark-700 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} VGHUB. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

