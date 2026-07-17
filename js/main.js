// Maisonry static site — shared behaviors

// ---- Shared header/footer injection ----
const header = `
<header class="site-header">
  <div class="container nav">
    <a href="index.html" class="logo">Maisonry<span class="dot">.</span></a>
    <nav class="nav-links" id="navLinks">
      <a href="shop.html">Cabinets</a>
      <a href="shop.html">Vanities</a>
      <a href="shop.html">Islands</a>
      <a href="index.html#journal">Journal</a>
      <a href="quote.html">Free Design</a>
    </nav>
    <div class="nav-actions">
      <button class="icon-btn" aria-label="Search">⌕</button>
      <button class="icon-btn" aria-label="Account">♁</button>
      <a href="cart.html" class="icon-btn cart-badge" aria-label="Cart">
        ⛬<span id="cartCount">2</span>
      </a>
      <a href="quote.html" class="btn btn-primary" style="margin-left:.5rem">
        Free 3D Quote <span class="chev">→</span>
      </a>
    </div>
  </div>
</header>`;

const footer = `
<footer>
  <div class="container cols">
    <div>
      <div class="logo" style="color:#fff;font-size:2rem">Maisonry<span style="color:var(--copper)">.</span></div>
      <p style="opacity:.7;margin-top:1rem;max-width:32ch">
        Premium custom cabinets, crafted with precision. Free 3D kitchen design,
        transparent pricing and expert installation.
      </p>
      <div class="social">
        <a href="#" aria-label="Instagram">◎</a>
        <a href="#" aria-label="Facebook">f</a>
        <a href="#" aria-label="YouTube">▶</a>
      </div>
    </div>
    <div>
      <h5>Shop</h5>
      <ul>
        <li><a class="copper-underline" href="shop.html">Kitchen Cabinets</a></li>
        <li><a class="copper-underline" href="shop.html">Bathroom Vanities</a></li>
        <li><a class="copper-underline" href="shop.html">Islands</a></li>
        <li><a class="copper-underline" href="shop.html">Hardware</a></li>
      </ul>
    </div>
    <div>
      <h5>Service</h5>
      <ul>
        <li><a class="copper-underline" href="quote.html">Free 3D Design</a></li>
        <li><a class="copper-underline" href="#">Financing</a></li>
        <li><a class="copper-underline" href="#">Installation</a></li>
        <li><a class="copper-underline" href="#">Warranty</a></li>
      </ul>
    </div>
    <div>
      <h5>Company</h5>
      <ul>
        <li><a class="copper-underline" href="#">About</a></li>
        <li><a class="copper-underline" href="#">Showrooms</a></li>
        <li><a class="copper-underline" href="#">Trade Program</a></li>
        <li><a class="copper-underline" href="#">Contact</a></li>
      </ul>
    </div>
  </div>
  <div class="container bottom">
    <span>© <span id="year"></span> Maisonry Cabinetry. All rights reserved.</span>
    <span style="display:flex;gap:1.5rem">
      <a class="copper-underline" href="#">Privacy</a>
      <a class="copper-underline" href="#">Terms</a>
      <a class="copper-underline" href="#">Accessibility</a>
    </span>
  </div>
</footer>`;

document.addEventListener("DOMContentLoaded", () => {
  const h = document.getElementById("site-header");
  const f = document.getElementById("site-footer");
  if (h) h.outerHTML = header;
  if (f) f.outerHTML = footer;
  const y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  // Before/After slider
  document.querySelectorAll(".ba").forEach(ba => {
    const after = ba.querySelector(".after");
    const handle = ba.querySelector(".handle");
    let dragging = false;
    const setPos = (x) => {
      const rect = ba.getBoundingClientRect();
      let p = ((x - rect.left) / rect.width) * 100;
      p = Math.max(0, Math.min(100, p));
      after.style.clipPath = `inset(0 0 0 ${p}%)`;
      handle.style.left = `${p}%`;
    };
    const start = () => dragging = true;
    const end = () => dragging = false;
    const move = (x) => dragging && setPos(x);
    handle.addEventListener("mousedown", start);
    window.addEventListener("mouseup", end);
    window.addEventListener("mousemove", (e) => move(e.clientX));
    handle.addEventListener("touchstart", start);
    window.addEventListener("touchend", end);
    window.addEventListener("touchmove", (e) => move(e.touches[0].clientX));
  });

  // Simple accordion (native <details> works, no code needed)

  // Product page: thumbnail swap, swatches, qty
  const mainImg = document.getElementById("mainImg");
  if (mainImg) {
    document.querySelectorAll(".thumbs img").forEach(t => {
      t.addEventListener("click", () => {
        document.querySelectorAll(".thumbs img").forEach(x => x.classList.remove("active"));
        t.classList.add("active");
        mainImg.src = t.dataset.full || t.src;
      });
    });
    document.querySelectorAll(".swatch").forEach(s => {
      s.addEventListener("click", () => {
        s.parentElement.querySelectorAll(".swatch").forEach(x => x.classList.remove("active"));
        s.classList.add("active");
      });
    });
    const qtyVal = document.getElementById("qtyVal");
    document.getElementById("qtyMinus")?.addEventListener("click", () => {
      qtyVal.textContent = Math.max(1, parseInt(qtyVal.textContent) - 1);
    });
    document.getElementById("qtyPlus")?.addEventListener("click", () => {
      qtyVal.textContent = parseInt(qtyVal.textContent) + 1;
    });
  }

  // Quote wizard
  const wiz = document.getElementById("wiz");
  if (wiz) {
    const steps = wiz.querySelectorAll(".wiz-step");
    const progs = wiz.querySelectorAll(".progress .step");
    let i = 0;
    const render = () => {
      steps.forEach((s, k) => s.style.display = k === i ? "block" : "none");
      progs.forEach((p, k) => {
        p.classList.toggle("active", k === i);
        p.classList.toggle("done", k < i);
      });
      wiz.querySelector("#wizBack").disabled = i === 0;
      wiz.querySelector("#wizNext").textContent = i === steps.length - 1 ? "Submit request" : "Continue →";
    };
    wiz.querySelector("#wizNext").addEventListener("click", () => {
      if (i === steps.length - 1) {
        wiz.innerHTML = `<div class="center" style="padding:4rem 0">
          <div style="width:80px;height:80px;margin:0 auto;background:rgba(198,122,61,.15);color:var(--copper);border-radius:999px;display:grid;place-items:center;font-size:2.5rem">✓</div>
          <h2 style="margin-top:2rem;font-size:2.5rem">You're all set.</h2>
          <p class="muted mt-4">A Maisonry designer will reach out within 24 hours to schedule your session.</p>
        </div>`;
        return;
      }
      i++; render();
    });
    wiz.querySelector("#wizBack").addEventListener("click", () => { if (i > 0) { i--; render(); } });
    wiz.querySelectorAll(".chip-select button").forEach(b => {
      b.addEventListener("click", () => {
        b.parentElement.querySelectorAll("button").forEach(x => x.classList.remove("active"));
        b.classList.add("active");
      });
    });
    render();
  }

  // Cart quantity
  document.querySelectorAll("[data-cart-qty]").forEach(row => {
    const val = row.querySelector(".qty span");
    row.querySelector(".qty button:first-child").addEventListener("click", () => {
      val.textContent = Math.max(1, parseInt(val.textContent) - 1); updateCart();
    });
    row.querySelector(".qty button:last-child").addEventListener("click", () => {
      val.textContent = parseInt(val.textContent) + 1; updateCart();
    });
  });
  function updateCart() {
    let sub = 0;
    document.querySelectorAll("[data-cart-qty]").forEach(row => {
      const price = parseFloat(row.dataset.price);
      const qty = parseInt(row.querySelector(".qty span").textContent);
      row.querySelector(".line-total").textContent = "$" + (price * qty).toLocaleString();
      sub += price * qty;
    });
    const el = document.getElementById("subtotal");
    if (el) {
      el.textContent = "$" + sub.toLocaleString();
      const ship = 250, tax = sub * 0.08;
      document.getElementById("tax").textContent = "$" + tax.toFixed(0);
      document.getElementById("total").textContent = "$" + (sub + ship + tax).toLocaleString(undefined, {maximumFractionDigits:0});
    }
  }
  updateCart();

  // Checkout payment toggle
  document.querySelectorAll("[data-pay]").forEach(r => {
    r.addEventListener("click", () => {
      document.querySelectorAll("[data-pay]").forEach(x => x.classList.remove("active"));
      r.classList.add("active");
    });
  });
});
