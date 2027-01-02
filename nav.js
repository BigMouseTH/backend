// ============================================================
// Big Mouse — แถบเมนูซ้ายแบบ POS (ใช้ร่วมกันทุกหน้า)
// วางไว้ใต้ <aside id="sidebar" data-active="sales"></aside> ทันที
// จอใหญ่: แถบไอคอนแคบ 88px · มือถือ: เลื่อนออกมาจากซ้าย (ปุ่ม ☰)
// ============================================================
(function () {
  var el = document.getElementById('sidebar');
  if (!el) return;
  var page = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
  var active = el.getAttribute('data-active') || page;

  var I = {
    index:     '<path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>',
    pricing:   '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h2M14 11h2M8 15h2M14 15h2"/>',
    stock:     '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
    scan:      '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M4 12h16"/>',
    sales:     '<path d="M6 2l1.5 4h9L18 2"/><path d="M3 6h18l-1.6 12.2A2 2 0 0 1 17.4 20H6.6a2 2 0 0 1-2-1.8L3 6z"/><path d="M9 10a3 3 0 0 0 6 0"/>',
    purchases: '<path d="M4 4h16v16l-3-2-3 2-2-2-2 2-3-2-3 2z"/><path d="M8 9h8M8 13h5"/>',
    settings:  '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'
  };
  var items = [
    ['index', 'Preparation'], ['pricing', 'Pricing'], ['stock', 'Stock'], ['scan', 'Scan'],
    ['sales', 'Sales'], ['purchases', 'Purchases'], ['settings', 'Settings']
  ];
  var svg = function (k) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[k] + '</svg>';
  };

  el.className = 'pos-rail fixed top-0 left-0 h-screen w-[260px] md:w-[88px] z-40 flex flex-col bg-card-light border-r border-border-light ' +
                 'transition-transform transform -translate-x-full md:translate-x-0';
  el.innerHTML =
    '<div class="flex items-center justify-between md:justify-center px-4 md:px-0 pt-5 pb-4">' +
      '<a href="index.html" class="pos-rail-logo" title="Big Mouse Farm"><img src="apple-touch-icon.png" alt="Big Mouse Farm"></a>' +
      '<span class="md:hidden font-bold text-text-primary text-[15px] flex-1 ml-3">Big Mouse</span>' +
      '<button id="close-menu-btn" type="button" class="md:hidden text-text-muted p-1" aria-label="ปิดเมนู">' +
        '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>' +
      '</button>' +
    '</div>' +
    '<nav class="flex flex-col gap-1 px-3 md:px-2" aria-label="Main Navigation">' +
      items.map(function (it) {
        return '<a href="' + it[0] + '.html" class="pos-rail-item' + (it[0] === active ? ' is-active' : '') + '"' +
               (it[0] === active ? ' aria-current="page"' : '') + '>' + svg(it[0]) + '<span>' + it[1] + '</span></a>';
      }).join('') +
    '</nav>' +
    '<div id="bmf-switch-slot" class="mt-auto flex justify-center pb-6 pt-4"></div>';
})();

// ============================================================
// แถบบิลลอยด้านล่าง (มือถือ / iPad แนวตั้ง — จอกว้างไม่ถึง 1024px)
// เรียกจากหน้า: bmfBillBar('3 รายการ · 5 ตัว', '฿149', 'ดูบิล', hasItems)
// แตะแล้วเลื่อนไปที่แผงบิล · ซ่อนเองเมื่อแผงบิลอยู่บนจอแล้ว
// ============================================================
(function () {
  var bar, billInView = false, hasItems = false;
  function ensure() {
    if (bar) return bar;
    bar = document.createElement('button');
    bar.type = 'button';
    bar.className = 'pos-billbar';
    bar.setAttribute('aria-label', 'ไปที่บิล');
    bar.innerHTML = '<span class="pos-billbar-l"><span class="pos-billbar-t"></span><span class="pos-billbar-s"></span></span>' +
                    '<span class="pos-billbar-r"><span class="pos-billbar-amt"></span><span class="pos-billbar-cta"></span></span>';
    bar.addEventListener('click', function () {
      var bill = document.querySelector('.pos-bill');
      if (bill) bill.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    document.body.appendChild(bar);
    var bill = document.querySelector('.pos-bill');
    if (bill && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { billInView = es[0].isIntersecting; sync(); }, { threshold: 0.15 }).observe(bill);
    }
    return bar;
  }
  function sync() {
    if (!bar) return;
    var show = hasItems && !billInView;
    bar.classList.toggle('is-show', show);
    document.body.classList.toggle('has-billbar', hasItems);
  }
  window.bmfBillBar = function (title, amount, cta, items) {
    ensure();
    hasItems = !!items;
    bar.querySelector('.pos-billbar-t').textContent = cta && cta.title ? cta.title : 'บิล';
    bar.querySelector('.pos-billbar-s').textContent = title || '';
    bar.querySelector('.pos-billbar-amt').textContent = amount || '';
    bar.querySelector('.pos-billbar-cta').textContent = (cta && cta.label) || 'ดูบิล';
    sync();
  };
})();
