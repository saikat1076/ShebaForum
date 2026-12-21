
const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content">
      {/* Main Footer */}
      <div className="footer sm:footer-horizontal max-w-7xl mx-auto py-10 my-2">

        {/* Brand Section */}
        <aside className="max-w-sm">
          <a href="/" className="text-3xl font-extrabold tracking-tight">
            <span className="text-primary">Sheba</span>
            <span>Forum</span>
          </a>

          <p className="mt-3 leading-7 text-base-content/70">
            Your trusted community to ask questions, share knowledge,
            exchange ideas, and help each other grow.
          </p>

          <div className="flex gap-3 mt-5">
            <a href="#" aria-label="Facebook"
              className="btn btn-circle btn-sm btn-outline hover:btn-primary">
              <svg viewBox="0 0 24 24" className="w-4 fill-current">
                <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V4a22 22 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8z"/>
              </svg>
            </a>

            <a href="#" aria-label="YouTube"
              className="btn btn-circle btn-sm btn-outline hover:btn-primary">
              <svg viewBox="0 0 24 24" className="w-4 fill-current">
                <path d="M23 7a3 3 0 0 0-2-2C19 4.5 12 4.5 12 4.5S5 4.5 3 5a3 3 0 0 0-2 2 31 31 0 0 0-.5 5 31 31 0 0 0 .5 5 3 3 0 0 0 2 2c2 .5 9 .5 9 .5s7 0 9-.5a3 3 0 0 0 2-2 31 31 0 0 0 .5-5 31 31 0 0 0-.5-5ZM10 15.5v-7l6 3.5z"/>
              </svg>
            </a>

            <a href="#" aria-label="Twitter"
              className="btn btn-circle btn-sm btn-outline hover:btn-primary">
              <svg viewBox="0 0 24 24" className="w-4 fill-current">
                <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.4l7.3-8.4L1.9 2h6.5l4.5 6.8zm-1.1 18h1.7L7.3 3.9H5.5z"/>
              </svg>
            </a>
          </div>
        </aside>

        {/* Quick Links */}
        <nav>
          <h6 className="footer-title text-base-content">Quick Links</h6>
          <a href="/" className="link link-hover">Home</a>
          <a href="/questions" className="link link-hover">All Questions</a>
          <a href="/categories" className="link link-hover">Categories</a>
          <a href="/ask-question" className="link link-hover">Ask a Question</a>
        </nav>

        {/* Community */}
        <nav>
          <h6 className="footer-title text-base-content">Community</h6>
          <a href="/about" className="link link-hover">About Us</a>
          <a href="/members" className="link link-hover">Our Members</a>
          <a href="/guidelines" className="link link-hover">Community Guidelines</a>
          <a href="/contact" className="link link-hover">Contact Us</a>
        </nav>

        {/* Support */}
        <nav>
          <h6 className="footer-title text-base-content">Support</h6>
          <a href="/help" className="link link-hover">Help Center</a>
          <a href="/faq" className="link link-hover">FAQs</a>
          <a href="/privacy" className="link link-hover">Privacy Policy</a>
          <a href="/terms" className="link link-hover">Terms & Conditions</a>
        </nav>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-base-content/10">
        <div className="max-w-7xl mx-auto px-6 py-6 md:px-10
          justify-between items-center gap-3">

          <p className="text-sm text-base-content/60 text-center">
            © {new Date().getFullYear()} ShebaForum. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
