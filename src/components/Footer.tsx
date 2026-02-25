export default function Footer() {
  return (
    <footer id="contact" className="bg-stone-950 text-stone-400 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="font-display text-white text-2xl font-bold">
                La Maison
              </span>
              <span className="text-amber-500">✦</span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed max-w-xs">
              An intimate fine-dining experience in the heart of the city,
              dedicated to culinary artistry and warm hospitality.
            </p>
            <div className="flex gap-4 mt-6">
              {["Instagram", "Facebook", "Twitter"].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="text-stone-500 hover:text-amber-400 text-sm transition-colors"
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wide uppercase text-sm">
              Hours
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between gap-4">
                <span>Monday</span>
                <span className="text-stone-500">Closed</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Tue – Thu</span>
                <span>5:30 PM – 9:30 PM</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Fri – Sat</span>
                <span>5:30 PM – 10:30 PM</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Sunday</span>
                <span>5:00 PM – 9:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wide uppercase text-sm">
              Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <span className="block text-stone-500 text-xs uppercase tracking-wider mb-1">
                  Address
                </span>
                <span>42 Rue de la Paix, New York, NY 10001</span>
              </li>
              <li>
                <span className="block text-stone-500 text-xs uppercase tracking-wider mb-1">
                  Reservations
                </span>
                <a
                  href="tel:+15551234567"
                  className="hover:text-amber-400 transition-colors"
                >
                  +1 (555) 123-4567
                </a>
              </li>
              <li>
                <span className="block text-stone-500 text-xs uppercase tracking-wider mb-1">
                  Email
                </span>
                <a
                  href="mailto:hello@lamaison.com"
                  className="hover:text-amber-400 transition-colors"
                >
                  hello@lamaison.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-600">
          <p>© {new Date().getFullYear()} La Maison Restaurant. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-stone-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-stone-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-stone-400 transition-colors">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
