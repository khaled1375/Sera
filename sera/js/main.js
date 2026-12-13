/* ===== SERA – main.js ===== */

/* ---------- 1) Translations ---------- */
const I18N = {
  ar: {
    nav_home: "الرئيسية", nav_shop: "المتجر", nav_story: "قصتنا", nav_payment: "الدفع", nav_contact: "تواصل معنا",
    hero_tag: "كولكشن الشتاء ٢٠٢٦", hero_title: "ارتدي سيرتك",
    hero_text: "هوديز بخامات فاخرة وتصميم ستريت وير مصري. راحة تدوم، وستايل يتكلم عنك.",
    hero_btn: "تسوق الآن",
    f_ship: "شحن لكل المحافظات", f_quality: "خامة قطن ١٠٠٪", f_return: "استبدال خلال ١٤ يوم", f_secure: "دفع آمن",
    shop_title: "أحدث الهوديز",
    flt_all: "الكل", flt_over: "أوفرسايز", flt_zip: "سوستة", flt_classic: "كلاسيك",
    story_title: "قصتنا",
    story_text: "سيرة مش مجرد هودي، سيرة حكاية. بدأنا بفكرة بسيطة: ملابس مصرية بجودة عالمية، بتتصمم بحب وبتتفصل بإتقان. كل قطعة بتحمل جزء من سيرتك.",
    story_1: "تصميمات حصرية", story_2: "خامات مريحة ومتينة", story_3: "صنع في مصر",
    pay_title: "طرق الدفع",
    pay_voda: "فودافون كاش", pay_voda_txt: "حوّل المبلغ على رقم المتجر وأرسل صورة التحويل.",
    pay_insta: "إنستا باي", pay_insta_txt: "حوّل فورًا عبر عنوان الدفع الخاص بالمتجر.",
    pay_cod: "الدفع عند الاستلام", pay_cod_txt: "ادفع للمندوب لما الطلب يوصلك.",
    foot_text: "براند هوديز مصري للي بيحب الستايل والراحة.", foot_contact: "تواصل معنا",
    foot_city: "القاهرة، مصر", foot_follow: "تابعنا", foot_rights: "جميع الحقوق محفوظة",
    cart_title: "سلة التسوق", subtotal: "المجموع", shipping: "الشحن", total: "الإجمالي", checkout: "إتمام الطلب",
    co_title: "بيانات الطلب", co_name: "الاسم بالكامل", co_phone: "رقم الموبايل", co_city: "المحافظة",
    co_address: "العنوان بالتفصيل", co_method: "طريقة الدفع", co_confirm: "تأكيد الطلب",
    demo_note: "* هذا تصميم أولي للعرض فقط، لا يتم إرسال أو تحصيل أي مبالغ.",
    ok_title: "تم استلام طلبك!", ok_num: "رقم الطلب:", ok_text: "هنتواصل معاك قريب لتأكيد الطلب.", ok_close: "تمام",
    // dynamic
    add: "أضف للسلة", added: "تمت الإضافة للسلة", size: "المقاس", new: "جديد", sale: "خصم",
    empty: "السلة فاضية", free: "مجاني", currency: "ج.م",
    inst_vodafone: "حوّل المبلغ الإجمالي على رقم فودافون كاش: 010XXXXXXXX ثم ابعت صورة التحويل على واتساب لتأكيد الطلب.",
    inst_instapay: "حوّل المبلغ الإجمالي على عنوان إنستا باي: sera@instapay ثم ابعت صورة التحويل على واتساب لتأكيد الطلب.",
    inst_cod: "هتدفع المبلغ كاش للمندوب عند استلام الطلب.",
    fill_all: "من فضلك املأ كل البيانات بشكل صحيح"
  },
  en: {
    nav_home: "Home", nav_shop: "Shop", nav_story: "Our Story", nav_payment: "Payment", nav_contact: "Contact",
    hero_tag: "Winter Collection 2026", hero_title: "Wear Your Story",
    hero_text: "Premium hoodies with an Egyptian streetwear soul. Comfort that lasts, style that speaks.",
    hero_btn: "Shop Now",
    f_ship: "Delivery across Egypt", f_quality: "100% Cotton", f_return: "14-day exchange", f_secure: "Secure payment",
    shop_title: "Latest Hoodies",
    flt_all: "All", flt_over: "Oversized", flt_zip: "Zip-up", flt_classic: "Classic",
    story_title: "Our Story",
    story_text: "SERA is not just a hoodie, it's a story. We started with a simple idea: Egyptian clothing with world-class quality, designed with love and crafted with care. Every piece carries a part of your story.",
    story_1: "Exclusive designs", story_2: "Comfortable, durable fabrics", story_3: "Made in Egypt",
    pay_title: "Payment Methods",
    pay_voda: "Vodafone Cash", pay_voda_txt: "Transfer the amount to the store number and send the receipt.",
    pay_insta: "InstaPay", pay_insta_txt: "Transfer instantly using the store's payment address.",
    pay_cod: "Cash on Delivery", pay_cod_txt: "Pay the courier when your order arrives.",
    foot_text: "An Egyptian hoodie brand for those who love style and comfort.", foot_contact: "Contact Us",
    foot_city: "Cairo, Egypt", foot_follow: "Follow Us", foot_rights: "All rights reserved",
    cart_title: "Shopping Cart", subtotal: "Subtotal", shipping: "Shipping", total: "Total", checkout: "Checkout",
    co_title: "Order Details", co_name: "Full name", co_phone: "Mobile number", co_city: "Governorate",
    co_address: "Full address", co_method: "Payment method", co_confirm: "Confirm Order",
    demo_note: "* This is a design prototype only. No payments are sent or collected.",
    ok_title: "Order received!", ok_num: "Order number:", ok_text: "We'll contact you soon to confirm your order.", ok_close: "Done",
    add: "Add to cart", added: "Added to cart", size: "Size", new: "New", sale: "Sale",
    empty: "Your cart is empty", free: "Free", currency: "EGP",
    inst_vodafone: "Transfer the total to Vodafone Cash number: 010XXXXXXXX, then send the receipt on WhatsApp to confirm your order.",
    inst_instapay: "Transfer the total to InstaPay address: sera@instapay, then send the receipt on WhatsApp to confirm your order.",
    inst_cod: "You will pay cash to the courier when your order is delivered.",
    fill_all: "Please fill in all fields correctly"
  }
};

/* ---------- 2) Products (put your photos in img/ with these names) ---------- */
const PRODUCTS = [
  { id: 1, img: "img/hoodie-1.jpg", color: "#1b1b1b", cat: "oversized", price: 899,  old: 1099, badge: "sale",
    name: { ar: "هودي أوفرسايز أسود", en: "Oversized Black Hoodie" } },
  { id: 2, img: "img/hoodie-2.jpg", color: "#c8b79a", cat: "classic",   price: 799,  old: null, badge: "new",
    name: { ar: "هودي كلاسيك بيج", en: "Classic Beige Hoodie" } },
  { id: 3, img: "img/hoodie-3.jpg", color: "#3b4a3a", cat: "zip",       price: 949,  old: null, badge: null,
    name: { ar: "هودي سوستة زيتي", en: "Olive Zip-up Hoodie" } },
  { id: 4, img: "img/hoodie-4.jpg", color: "#7a1f2b", cat: "oversized", price: 929,  old: 1049, badge: "sale",
    name: { ar: "هودي أوفرسايز عنابي", en: "Oversized Burgundy Hoodie" } },
  { id: 5, img: "img/hoodie-5.jpg", color: "#8a8d93", cat: "classic",   price: 749,  old: null, badge: null,
    name: { ar: "هودي كلاسيك رمادي", en: "Classic Grey Hoodie" } },
  { id: 6, img: "img/hoodie-6.jpg", color: "#1f2f4a", cat: "zip",       price: 979,  old: null, badge: "new",
    name: { ar: "هودي سوستة كحلي", en: "Navy Zip-up Hoodie" } }
];

const SHIPPING_FEE = 60;
const FREE_SHIPPING_OVER = 1500;

/* ---------- 3) State ---------- */
let lang = localStorage.getItem("sera_lang") || "ar";
let cart = JSON.parse(localStorage.getItem("sera_cart") || "[]");
let currentFilter = "all";

const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const t = (k) => I18N[lang][k] || k;
const fmt = (n) => n.toLocaleString(lang === "ar" ? "ar-EG" : "en-US") + " " + t("currency");

/* ---------- 4) Placeholder image (used when your photo is missing) ---------- */
function placeholder(color) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'>
    <rect width='400' height='500' fill='#222'/>
    <g fill='${color}' stroke='#ffffff22' stroke-width='3'>
      <path d='M130 120 L60 190 L90 400 L130 390 L130 120Z'/>
      <path d='M270 120 L340 190 L310 400 L270 390 L270 120Z'/>
      <rect x='130' y='150' width='140' height='290' rx='14'/>
      <path d='M150 100 Q200 40 250 100 L250 160 Q200 190 150 160Z'/>
    </g>
    <path d='M170 215 H230 V275 H170Z' fill='#00000033'/>
    <text x='200' y='470' text-anchor='middle' fill='#c8a46a' font-family='Arial' font-size='28' letter-spacing='8'>SERA</text>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}
function safeImg(imgEl, color) {
  imgEl.onerror = () => { imgEl.onerror = null; imgEl.src = placeholder(color); };
}

/* ---------- 5) Language ---------- */
function applyLang() {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  // swap Bootstrap RTL <-> LTR stylesheet
  $("#bootstrap-css").href = lang === "ar"
    ? "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css"
    : "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";

  $$("[data-i18n]").forEach(el => (el.textContent = t(el.dataset.i18n)));
  $("#langBtn").textContent = lang === "ar" ? "EN" : "عربي";
  document.title = lang === "ar" ? "SERA | سيرة" : "SERA | Hoodies";

  // offcanvas side follows direction
  $("#cartCanvas").classList.toggle("offcanvas-start", lang === "ar");
  $("#cartCanvas").classList.toggle("offcanvas-end", lang !== "ar");

  renderProducts();
  renderCart();
  updateInstructions();
}

$("#langBtn").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  localStorage.setItem("sera_lang", lang);
  applyLang();
});

/* ---------- 6) Products ---------- */
function renderProducts() {
  const grid = $("#productGrid");
  grid.innerHTML = "";
  PRODUCTS.filter(p => currentFilter === "all" || p.cat === currentFilter).forEach(p => {
    const col = document.createElement("div");
    col.className = "col-6 col-md-4 col-lg-4";
    col.innerHTML = `
      <div class="product-card">
        <div class="product-img-wrap">
          ${p.badge ? `<span class="product-badge">${t(p.badge)}</span>` : ""}
          <img src="${p.img}" alt="${p.name[lang]}" loading="lazy">
        </div>
        <div class="product-body">
          <h6 class="product-name">${p.name[lang]}</h6>
          <div class="product-price mb-2">${fmt(p.price)}${p.old ? `<del>${fmt(p.old)}</del>` : ""}</div>
          <select class="form-select form-select-sm size-select mb-2" aria-label="${t("size")}">
            ${["S", "M", "L", "XL"].map(s => `<option value="${s}" ${s === "M" ? "selected" : ""}>${t("size")}: ${s}</option>`).join("")}
          </select>
          <button class="btn btn-sera btn-sm w-100 add-btn" data-id="${p.id}">
            <i class="bi bi-bag-plus"></i> ${t("add")}
          </button>
        </div>
      </div>`;
    safeImg($("img", col), p.color);
    grid.appendChild(col);
  });
}

$("#filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-filter");
  if (!btn) return;
  $$(".btn-filter").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentFilter = btn.dataset.filter;
  renderProducts();
});

$("#productGrid").addEventListener("click", (e) => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  const size = $(".size-select", btn.closest(".product-body")).value;
  addToCart(Number(btn.dataset.id), size);
});

/* ---------- 7) Cart ---------- */
function saveCart() { localStorage.setItem("sera_cart", JSON.stringify(cart)); }

function addToCart(id, size) {
  const found = cart.find(i => i.id === id && i.size === size);
  if (found) found.qty++; else cart.push({ id, size, qty: 1 });
  saveCart();
  renderCart();
  $("#toastMsg").textContent = t("added");
  bootstrap.Toast.getOrCreateInstance($("#addToast"), { delay: 1800 }).show();
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  saveCart();
  renderCart();
}

function calcTotals() {
  const subtotal = cart.reduce((sum, i) => sum + PRODUCTS.find(p => p.id === i.id).price * i.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;
  return { subtotal, shipping, total: subtotal + shipping };
}

function renderCart() {
  const box = $("#cartItems");
  const count = cart.reduce((n, i) => n + i.qty, 0);
  $("#cartCount").textContent = count;

  if (!cart.length) {
    box.innerHTML = `<p class="text-center text-secondary mt-5">${t("empty")}</p>`;
  } else {
    box.innerHTML = "";
    cart.forEach((item, idx) => {
      const p = PRODUCTS.find(x => x.id === item.id);
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <img src="${p.img}" alt="">
        <div class="flex-grow-1">
          <div class="fw-bold">${p.name[lang]}</div>
          <small class="text-secondary">${t("size")}: ${item.size}</small>
          <div class="d-flex align-items-center justify-content-between mt-2">
            <div class="d-flex align-items-center gap-2">
              <button class="qty-btn" data-idx="${idx}" data-d="-1">−</button>
              <span>${item.qty}</span>
              <button class="qty-btn" data-idx="${idx}" data-d="1">+</button>
            </div>
            <span class="fw-bold">${fmt(p.price * item.qty)}</span>
          </div>
        </div>`;
      safeImg($("img", row), p.color);
      box.appendChild(row);
    });
  }

  const { subtotal, shipping, total } = calcTotals();
  $("#subtotal").textContent = fmt(subtotal);
  $("#shipping").textContent = shipping === 0 ? t("free") : fmt(shipping);
  $("#total").textContent = fmt(total);
  $("#checkoutBtn").disabled = cart.length === 0;
}

$("#cartItems").addEventListener("click", (e) => {
  const b = e.target.closest(".qty-btn");
  if (b) changeQty(Number(b.dataset.idx), Number(b.dataset.d));
});

/* ---------- 8) Checkout ---------- */
const checkoutModal = new bootstrap.Modal($("#checkoutModal"));

$("#checkoutBtn").addEventListener("click", () => {
  bootstrap.Offcanvas.getOrCreateInstance($("#cartCanvas")).hide();
  $("#checkoutForm").classList.remove("d-none");
  $("#orderSuccess").classList.add("d-none");
  checkoutModal.show();
});

function updateInstructions() {
  const method = $('input[name="payMethod"]:checked').value;
  $("#payInstructions").textContent = t("inst_" + method);
}
$$('input[name="payMethod"]').forEach(r => r.addEventListener("change", updateInstructions));

$("#checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const phoneOk = /^01[0-9]{9}$/.test($("#coPhone").value.trim());
  const filled = ["#coName", "#coCity", "#coAddress"].every(s => $(s).value.trim().length > 1);
  if (!phoneOk || !filled) { alert(t("fill_all")); return; }

  const orderNo = "SR-" + Math.floor(100000 + Math.random() * 900000);
  $("#orderNo").textContent = orderNo;
  $("#checkoutForm").classList.add("d-none");
  $("#orderSuccess").classList.remove("d-none");

  cart = [];
  saveCart();
  renderCart();
  e.target.reset();
  updateInstructions();
});

/* ---------- 9) Images with fallback (hero & story) ---------- */
safeImg($("#heroImg"), "#c8a46a");
safeImg($("#storyImg"), "#1b1b1b");

/* ---------- Init ---------- */
applyLang();
