export function Footer() {
  return (
    <footer className="bg-[#131921] text-white mt-10">
      <div className="bg-[#232f3e] py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-bold mb-3 text-sm">About ElectroCompare</h4>
            <ul className="space-y-1 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">How It Works</a></li>
              <li><a href="#" className="hover:text-white">Affiliate Disclosure</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-sm">Categories</h4>
            <ul className="space-y-1 text-sm text-gray-400">
              <li><a href="/category/mobiles" className="hover:text-white">Mobiles</a></li>
              <li><a href="/category/laptops" className="hover:text-white">Laptops</a></li>
              <li><a href="/category/watches" className="hover:text-white">Smartwatches</a></li>
              <li><a href="/category/tablets" className="hover:text-white">Tablets</a></li>
              <li><a href="/category/accessories" className="hover:text-white">Accessories</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-sm">Tools</h4>
            <ul className="space-y-1 text-sm text-gray-400">
              <li><a href="/compare" className="hover:text-white">Compare Products</a></li>
              <li><a href="/search?q=best" className="hover:text-white">Best Deals</a></li>
              <li><a href="/admin" className="hover:text-white">Admin Panel</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-sm">Affiliate Partners</h4>
            <ul className="space-y-1 text-sm text-gray-400">
              <li><span className="text-[#FF9900]">Amazon</span> Associates</li>
              <li><span className="text-[#E62E04]">AliExpress</span> Affiliate</li>
            </ul>
            <p className="text-xs text-gray-500 mt-3">
              As an Amazon Associate and AliExpress affiliate, we earn commissions from qualifying purchases.
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#131921] py-4 text-center text-xs text-gray-500">
        <p>2025 ElectroCompare. All product names, logos, and brands are property of their respective owners.</p>
        <p className="mt-1">Prices and availability are subject to change. Affiliate disclosure: we may earn commission on purchases.</p>
      </div>
    </footer>
  );
}
