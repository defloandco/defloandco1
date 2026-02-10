import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <div className="nav-container">
        <Link href="/" className="nav-logo">
          DeFlo & Co
        </Link>
        <button
          className="hamburger"
          id="hamburger"
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <ul className="nav-menu" id="navMenu">
          <li>
            <Link href="/our-team" className="nav-link">
              The Studio
            </Link>
          </li>
          <li className="nav-dropdown">
            <a href="#" className="nav-link nav-dropdown-toggle">
              Projects
            </a>
            <ul className="nav-submenu">
              <li>
                <Link href="/project/toy-factory-loft" className="nav-sublink">
                  Toy Factory Loft
                </Link>
              </li>
              <li>
                <Link href="/project/chateau-marmont" className="nav-sublink">
                  Chateau Marmont
                </Link>
              </li>
              <li>
                <Link href="/project/sunset-park" className="nav-sublink">
                  Sunset Park Residence
                </Link>
              </li>
              <li>
                <Link href="/project/craftsman-bungalow" className="nav-sublink">
                  Craftsman Bungalow
                </Link>
              </li>
              <li>
                <Link href="/project/venice-beach-house" className="nav-sublink">
                  Venice Beach House
                </Link>
              </li>
            </ul>
          </li>
          <li>
            <Link href="/blog" className="nav-link">
              Blog
            </Link>
          </li>
          <li>
            <Link href="/contact" className="nav-link">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
