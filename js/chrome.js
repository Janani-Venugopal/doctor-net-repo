/**
 * DoctorNet India — Shared Multi-Page Header, Urgent Ribbon, Footer & Modals
 * Renders consistent navigation, active page indicator, contact links, and accessible modals.
 */

(function () {
  "use strict";

  const activePage = document.body.dataset.page || "home";
  const isRibbonDismissed = (() => {
    try {
      return sessionStorage.getItem("dn_ribbon_dismissed") === "1";
    } catch {
      return false;
    }
  })();

  const navItems = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "about", label: "About Us", href: "about.html" },
    { id: "work", label: "Our Work", href: "work.html" },
    { id: "impact", label: "Impact", href: "impact.html" },
    { id: "appeals", label: "Appeals & Donate", href: "appeals.html" },
    { id: "contact", label: "Contact", href: "contact.html" }
  ];

  const headerSlot = document.getElementById("siteChromeHeader");
  if (headerSlot) {
    headerSlot.innerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>

      <div class="urgent-ribbon" id="urgentRibbon" role="region" aria-label="Urgent medical appeals" ${isRibbonDismissed ? "hidden" : ""}>
        <div class="container urgent-ribbon__inner">
          <p class="urgent-ribbon__text" id="urgentRibbonText">
            <span class="pulse-dot" aria-hidden="true"></span>
            <strong>Urgent Leukemia Appeals:</strong>
            Support young patients Ms. Jisha (19) &amp; Miss. Mowshika (14)
          </p>
          <div class="urgent-ribbon__actions">
            <a href="appeals.html" class="urgent-ribbon__link">Read Cases &amp; Help &rarr;</a>
            <button type="button" class="urgent-ribbon__close" id="closeRibbon" aria-label="Dismiss announcement">&times;</button>
          </div>
        </div>
      </div>

      <header class="site-header" id="siteHeader">
        <div class="container header-inner">
          <a href="index.html" class="brand" aria-label="DoctorNet India home">
            <span class="brand__emblem" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="42" height="42" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="28" stroke="#1E5B7A" stroke-width="2.2" stroke-dasharray="5 3.5" />
                <circle cx="32" cy="32" r="23.5" fill="#FAF8F4" />
                <path d="M32 45.5C32 45.5 18.5 36.8 18.5 26.8C18.5 22.3 22 19 26.2 19C28.8 19 31 20.4 32 22.4C33 20.4 35.2 19 37.8 19C42 19 45.5 22.3 45.5 26.8C45.5 36.8 32 45.5 32 45.5Z" fill="#C9551E" fill-opacity="0.16" stroke="#C9551E" stroke-width="2.2" stroke-linejoin="round" />
                <path d="M23.5 31.5C26.5 34.5 29.8 36 32 37.5C34.2 36 37.5 34.5 40.5 31.5" stroke="#173623" stroke-width="2" stroke-linecap="round" />
                <path d="M28.5 28.5L32 32L35.5 28.5" stroke="#C9551E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
            <span class="brand__text">
              <span class="brand__name">DoctorNet India</span>
              <span class="brand__meta">Est. 2017 · Coimbatore</span>
            </span>
          </a>

          <nav class="site-nav" id="siteNav" aria-label="Primary navigation">
            ${navItems
              .map(
                (item) =>
                  `<a href="${item.href}" class="nav-link ${item.id === activePage ? "is-active" : ""}" ${
                    item.id === activePage ? 'aria-current="page"' : ""
                  }>${item.label}</a>`
              )
              .join("")}
          </nav>

          <div class="header-actions">
            <a href="appeals.html#donate" class="btn btn--primary btn--sm">Donate</a>
            <button type="button" class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="mobileDrawer" aria-label="Open menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>

        <div class="mobile-drawer" id="mobileDrawer" hidden>
          <div class="container mobile-drawer__inner">
            ${navItems
              .map(
                (item) =>
                  `<a href="${item.href}" class="mobile-link ${item.id === activePage ? "is-active" : ""}">${item.label}</a>`
              )
              .join("")}
            <a href="update.html" class="mobile-link">Volunteer Update Studio</a>
          </div>
        </div>
      </header>
    `;
  }

  const footerSlot = document.getElementById("siteChromeFooter");
  if (footerSlot) {
    footerSlot.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <div class="footer-brand__title">DoctorNet India</div>
              <p class="footer-brand__desc">
                Making healthcare accessible to socio-economically disadvantaged communities across Tamil Nadu and Kerala through empathy, integrity, and equity since 2017.
              </p>
            </div>

            <div class="footer-col">
              <h4>Pages</h4>
              <a href="index.html">Home</a>
              <a href="about.html">About Us &amp; Volunteers</a>
              <a href="work.html">Our Work &amp; 25+ Districts</a>
              <a href="impact.html">Impact, Newsletters &amp; Press</a>
              <a href="appeals.html">Urgent Appeals &amp; Donate</a>
              <a href="contact.html">Contact &amp; Collaborate</a>
            </div>

            <div class="footer-col">
              <h4>Direct Contact</h4>
              <a href="mailto:doctornet.india@gmail.com">doctornet.india@gmail.com</a>
              <a href="tel:+919944622570">Call: +91 99446 22570</a>
              <a href="https://wa.me/919442639490" target="_blank" rel="noopener">WhatsApp: +91 94426 39490</a>
              <a href="https://wa.me/919500979989" target="_blank" rel="noopener">Appeals Desk: +91 95009 79989</a>
            </div>

            <div class="footer-col">
              <h4>Follow &amp; Sync</h4>
              <a href="https://facebook.com/doctornetindia" target="_blank" rel="noopener">Facebook ↗</a>
              <a href="https://instagram.com/doctornet.india" target="_blank" rel="noopener">Instagram ↗</a>
              <a href="https://www.youtube.com/channel/UCMUAHBXJzbcsSlPsnlylhRQ/videos" target="_blank" rel="noopener">YouTube Channel ↗</a>
              <a href="update.html">Volunteer Update Studio &rarr;</a>
            </div>
          </div>

          <div class="footer-bottom">
            <p>&copy; DoctorNet India &middot; Founded 2017 &middot; Coimbatore, Tamil Nadu</p>
            <p>100% Volunteer-Run &middot; Zero Paid Staff &middot; Google Sheets &amp; AppSheet Sync Ready</p>
          </div>
        </div>
      </footer>

      <div class="modal-backdrop" id="videoModal" hidden role="dialog" aria-modal="true" aria-labelledby="videoModalTitle">
        <div class="modal-box modal-box--video">
          <div class="modal-head">
            <h3 id="videoModalTitle">Video</h3>
            <button type="button" class="modal-close" data-close-modal aria-label="Close video">&times;</button>
          </div>
          <div class="video-frame-wrap" id="videoFrameWrap"></div>
        </div>
      </div>

      <div class="modal-backdrop" id="formModal" hidden role="dialog" aria-modal="true" aria-labelledby="formModalTitle">
        <div class="modal-box modal-box--form">
          <div class="modal-head">
            <div>
              <h3 id="formModalTitle">Official Form</h3>
              <a href="#" id="formDirectLink" target="_blank" rel="noopener" class="modal-ext-link">Open in new tab ↗</a>
            </div>
            <button type="button" class="modal-close" data-close-modal aria-label="Close form">&times;</button>
          </div>
          <div class="form-frame-wrap" id="formFrameWrap"></div>
        </div>
      </div>

      <div class="toast" id="toast" role="status" aria-live="polite" hidden></div>
    `;
  }
})();
