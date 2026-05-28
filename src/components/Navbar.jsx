function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top navbar-blur">
      <div className="container">
        <a
          className="navbar-brand fw-black d-flex align-items-center gap-2"
          href="#top"
          aria-label="Open Wheel Trophy Home"
        >
          <span className="brand-mark">97</span>
          <span className="fw-bold">Open Wheel Trophy</span>
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
