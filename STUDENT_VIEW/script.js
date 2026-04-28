/**
 script.js — GCECC Student Product Catalog
 Gordon College Employees Consumers Cooperative
 */

/*PRODUCT DATA
   All prices and stock are stored here.
   When you connect to a database later, replace this with
   a fetch() call to your backend API.*/
var CATALOG = {

  /*PE UNIFORM*/
  pe: {
    pants: [
      { size: 'XS', price: '₱650.00', stock: 45 },
      { size: 'S', price: '₱650.00', stock: 45 },
      { size: 'M', price: '₱650.00', stock: 45 },
      { size: 'L', price: '₱650.00', stock: 45 },
      { size: 'XL',             price: '₱650.00', stock: 38 },
      { size: '2XL',            price: '₱650.00', stock: 22 },
      { size: '3XL',            price: '₱650.00', stock: 14 },
      { size: '4XL',            price: '₱650.00', stock: 8  },
      { size: '5XL',            price: '₱650.00', stock: 4  },
    ],
    shirt: [
      { size: 'XS', price: '₱650.00', stock: 50 },
      { size: 'S', price: '₱650.00', stock: 50 },
      { size: 'M', price: '₱650.00', stock: 50 },
      { size: 'L', price: '₱650.00', stock: 50 },
      { size: 'XL',             price: '₱650.00', stock: 40 },
      { size: '2XL',            price: '₱650.00', stock: 20 },
      { size: '3XL',            price: '₱650.00', stock: 12 },
      { size: '4XL',            price: '₱650.00', stock: 6  },
      { size: '5XL',            price: '₱650.00', stock: 3  },
    ],
  },

  /* NSTP SHIRTS*/
  nstp: [
    { size: 'XS', price: '₱180.00', stock: 55 },
    { size: 'S', price: '₱180.00', stock: 55 },
    { size: 'M', price: '₱180.00', stock: 55 },
    { size: 'L', price: '₱180.00', stock: 55 },

    { size: 'XL',             price: '₱650.00', stock: 30 },
    { size: '2XL',            price: '₱650.00', stock: 18 },
    { size: '3XL',            price: '₱650.00', stock: 12 },
    { size: '4XL',            price: '₱650.00', stock: 6  },
    { size: '5XL',            price: '₱280.00', stock: 3  },
  ],

  /*SCHOOL UNIFORM*/
  uniform: [
    { size: 'XS',          price: '₱800.00',   stock: 25 },
    { size: 'S',          price: '₱800.00',   stock: 25 },
    { size: 'M',          price: '₱800.00',   stock: 25 },
    { size: 'L',          price: '₱800.00',   stock: 25 },
    { size: 'XL',         price: '₱900.00',   stock: 30 },

    { size: '2XL',           price: '₱960.00',   stock: 14 },
    { size: '3XL',           price: '₱960.00',   stock: 14 },
    { size: '4XL',           price: '₱1,020.00', stock: 7  },
    { size: '5XL',           price: '₱1,020.00', stock: 7  },
  ],

  /* BOOKS — grouped by college department */
  books: {
    chtm: [
      { title: 'Fundamentals in Lodging Operation',          price: '₱475.00', stock: 10 },
      { title: 'Knowledge Skills Attitude in Tour Guiding',  price: '₱425.00', stock: 8  },
      { title: 'Micro Perspective in Tourism & Hospitality', price: '₱550.00', stock: 6  },
      { title: 'Food and Beverage Service Procedures',       price: '₱550.00', stock: 9  },
      { title: 'Commercial Baking and Entrepreneurship',     price: '₱575.00', stock: 4  },
      { title: 'Kitchen Essentials and Basic Food',          price: '₱800.00', stock: 5  },
    ],
    ccs: [
     /* { title: 'Fundamentals of Programming',    price: '₱320.00', stock: 12 },
      { title: 'Data Structures and Algorithms', price: '₱350.00', stock: 8  },
      { title: 'Web Development Essentials',     price: '₱300.00', stock: 10 },
      { title: 'Database Management Systems',    price: '₱340.00', stock: 7  },*/
    ],
    cba: [
      /*{ title: 'Accounting Principles',     price: '₱300.00', stock: 11 },
      { title: 'Business Law and Taxation', price: '₱290.00', stock: 6  },
      { title: 'Entrepreneurship',          price: '₱260.00', stock: 9  },
      { title: 'Principles of Management',  price: '₱280.00', stock: 8  },*/
    ],
    ceas: [
      /*{ title: 'Purposive Communication',         price: '₱250.00', stock: 20 },
      { title: 'Mathematics in the Modern World', price: '₱280.00', stock: 18 },
      { title: 'Science Technology and Society',  price: '₱240.00', stock: 15 },
      { title: 'Readings in Philippine History',  price: '₱220.00', stock: 5  },*/
    ],
    cahs: [
      /*{ title: 'Understanding the Self',           price: '₱230.00', stock: 14 },
      { title: 'Child and Adolescent Development', price: '₱270.00', stock: 9  },
      { title: 'Ethics (Good Governance)',          price: '₱210.00', stock: 11 },*/
    ],
  },

  /* ID LACES — official programs from gordoncollege.edu.ph */
  laces: {
    cahs: {
      label: 'CAHS', full: 'College of Allied Health Studies',
      color: '#ef4444', textColor: '#fff', price: '₱25.00',
      programs: [
        { code: 'BSN', full: 'Bachelor of Science in Nursing',   stock: 40 },
        { code: 'BSM', full: 'Bachelor of Science in Midwifery', stock: 18 },
      ],
    },
    cba: {
      label: 'CBA', full: 'College of Business and Accountancy',
      color: '#ca8a04', textColor: '#fff', price: '₱25.00',
      programs: [
        { code: 'BSA',      full: 'BS Accountancy',                          stock: 30 },
        { code: 'BSBA-FM',  full: 'BSBA Major in Financial Management',      stock: 28 },
        { code: 'BSBA-HRM', full: 'BSBA Major in Human Resource Management', stock: 25 },
        { code: 'BSBA-MM',  full: 'BSBA Major in Marketing Management',      stock: 22 },
        { code: 'BSCA',     full: 'BS Customs Administration',               stock: 15 },
      ],
    },
    ccs: {
      label: 'CCS', full: 'College of Computer Studies',
      color: '#f97316', textColor: '#fff', price: '₱180.00',
      programs: [
        { code: 'BSCS',  full: 'BS Computer Science',                     stock: 35 },
        { code: 'BSEMC', full: 'BS Entertainment & Multimedia Computing',  stock: 20 },
        { code: 'BSIT',  full: 'BS Information Technology',                stock: 40 },
      ],
    },
    ceas: {
      label: 'CEAS', full: 'College of Education, Arts, and Sciences',
      color: '#3b82f6', textColor: '#fff', price: '₱180.00',
      programs: [
        { code: 'BAC',       full: 'BA in Communication',                        stock: 20 },
        { code: 'BECE',      full: 'Bachelor of Early Childhood Education',       stock: 18 },
        { code: 'BCAE',      full: 'Bachelor of Culture and Arts Education',      stock: 12 },
        { code: 'BPE',       full: 'Bachelor of Physical Education',              stock: 15 },
        { code: 'BEED',      full: 'Bachelor of Elementary Education (Gen. Ed.)', stock: 30 },
        { code: 'BSED-Eng',  full: 'BSEd Major in English',                       stock: 22 },
        { code: 'BSED-Fil',  full: 'BSEd Major in Filipino',                      stock: 18 },
        { code: 'BSED-Math', full: 'BSEd Major in Mathematics',                   stock: 20 },
        { code: 'BSED-SS',   full: 'BSEd Major in Social Studies',                stock: 16 },
        { code: 'BSED-Sci',  full: 'BSEd Major in Science',                       stock: 19 },
        { code: 'TCP',       full: 'Teacher Certificate Program',                 stock: 10 },
      ],
    },
    chtm: {
      label: 'CHTM', full: 'College of Hospitality and Tourism Management',
      color: '#ec4899', textColor: '#fff', price: '₱180.00',
      programs: [
        { code: 'BSHM', full: 'BS Hospitality Management', stock: 28 },
        { code: 'BSTM', full: 'BS Tourism Management',     stock: 22 },
      ],
    },
  },
};


/*FLAT SEARCH LIST
   Combines all catalog items into one array for the search bar*/
var ALL_ITEMS = [];

(function buildSearchList() {

  CATALOG.pe.pants.forEach(function(r) {
    ALL_ITEMS.push({
      name: 'PE Jogging Pants — ' + r.size,
      emoji: '', category: 'PE Uniforms',
      price: r.price, stock: r.stock,
      searchText: 'pe jogging pants ' + r.size,
    });
  });

  CATALOG.pe.shirt.forEach(function(r) {
    ALL_ITEMS.push({
      name: 'PE T-Shirt — ' + r.size,
      emoji: '', category: 'PE Uniforms',
      price: r.price, stock: r.stock,
      searchText: 'pe tshirt shirt ' + r.size,
    });
  });

  CATALOG.nstp.forEach(function(r) {
    ALL_ITEMS.push({
      name: 'NSTP Shirt — ' + r.size,
      emoji: '', category: 'NSTP Shirts',
      price: r.price, stock: r.stock,
      searchText: 'nstp shirt ' + r.size,
    });
  });

  CATALOG.uniform.forEach(function(r) {
    ALL_ITEMS.push({
      name: 'School Uniform — ' + r.size,
      emoji: '', category: 'School Uniform',
      price: r.price, stock: r.stock,
      searchText: 'school uniform ' + r.size,
    });
  });

  Object.keys(CATALOG.books).forEach(function(dept) {
    CATALOG.books[dept].forEach(function(b) {
      ALL_ITEMS.push({
        name: b.title,
        emoji: '', category: 'Books (' + dept.toUpperCase() + ')',
        price: b.price, stock: b.stock,
        searchText: b.title + ' book ' + dept,
      });
    });
  });

  Object.keys(CATALOG.laces).forEach(function(key) {
    var dept = CATALOG.laces[key];
    dept.programs.forEach(function(p) {
      ALL_ITEMS.push({
        name: 'ID Lace — ' + p.code,
        emoji: '', category: 'ID Laces (' + dept.label + ')',
        price: dept.price, stock: p.stock,
        searchText: p.code + ' ' + p.full + ' id lace ' + dept.label,
      });
    });
  });

})();


/*
   3. STOCK BADGE

   > 5   = green  In Stock
   1-5   = yellow Low Stock
   0     = gray   Out of Stock
   */
function getStockBadge(stock) {
  if (stock > 5) {
    return '<span class="badge badge-instock">'
      + '<span class="material-symbols-rounded">check_circle</span>'
      + 'In Stock (' + stock + ')'
      + '</span>';
  }
  if (stock > 0) {
    return '<span class="badge badge-lowstock">'
      + '<span class="material-symbols-rounded">warning</span>'
      + 'Low Stock (' + stock + ')'
      + '</span>';
  }
  return '<span class="badge badge-outstock">'
    + '<span class="material-symbols-rounded">cancel</span>'
    + 'Out of Stock'
    + '</span>';
}


/*SIDEBAR TOGGLE — mobile hamburger menu*/
var sidebar      = document.getElementById('sidebar');
var overlay      = document.getElementById('sidebar-overlay');
var hamburgerBtn = document.getElementById('hamburger-btn');

function openSidebar() {
  sidebar.classList.add('open');
  overlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
  document.body.style.overflow = '';
}

if (hamburgerBtn) hamburgerBtn.addEventListener('click', openSidebar);
if (overlay)      overlay.addEventListener('click', closeSidebar);


/*NAVIGATION
   Shows/hides content sections and updates the top bar title*/
var PAGE_TITLES = {
  'home-section':    'All Products',
  'pe-section':      'PE Uniforms',
  'nstp-section':    'NSTP Shirts',
  'uniform-section': 'School Uniform',
  'books-section':   'Books',
  'laces-section':   'ID Laces',
};

function navigateTo(sectionId) {

  /* Hide all sections */
  document.querySelectorAll('.content-section').forEach(function(s) {
    s.classList.remove('active');
  });

  /*Show the target section*/
  var target = document.getElementById(sectionId);
  if (target) target.classList.add('active');

  /* Update the top bar page title */
  var titleEl = document.getElementById('page-title');
  if (titleEl) {
    titleEl.innerHTML = '<span>' + (PAGE_TITLES[sectionId] || 'Catalog') + '</span>';
  }

  /* Highlight the active sidebar link */
  document.querySelectorAll('.nav-link').forEach(function(l) {
    l.classList.remove('active');
  });
  var activeLink = document.querySelector('.nav-link[data-target="' + sectionId + '"]');
  if (activeLink) activeLink.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (window.innerWidth < 768) closeSidebar();
}

/* Wire up all nav links and section-tag buttons */
document.querySelectorAll('[data-target]').forEach(function(btn) {
  btn.addEventListener('click', function(e) {
    e.preventDefault();
    navigateTo(this.getAttribute('data-target'));
  });
});


/*LIVE SEARCH
   Shows result cards instantly as the user types
   Only available on the home / all-products page*/
var searchInput = document.getElementById('main-search-input');

if (searchInput) {
  searchInput.addEventListener('input', function() {
    var query     = this.value.trim().toLowerCase();
    var resultsEl = document.getElementById('search-results');
    if (!resultsEl) return;

    /* Hide results when search bar is empty */
    if (!query) {
      resultsEl.style.display = 'none';
      return;
    }

    /*Filter matching item*/
    var results = ALL_ITEMS.filter(function(item) {
      return item.searchText.toLowerCase().includes(query)
          || item.name.toLowerCase().includes(query)
          || item.category.toLowerCase().includes(query);
    });

    resultsEl.style.display = 'block';

    if (!results.length) {
      resultsEl.innerHTML =
        '<div class="no-results">'
        + '<span class="material-symbols-rounded">search_off</span>'
        + 'No results for "<strong>' + query + '</strong>"'
        + '</div>';
      return;
    }

    /* Build instant result cards */
    var cards = results.map(function(item) {
      return '<div class="result-card">'
        + '<div class="result-emoji">' + item.emoji + '</div>'
        + '<div class="result-info">'
          + '<div class="result-name">' + item.name + '</div>'
          + '<div class="result-cat">' + item.category + '</div>'
          + getStockBadge(item.stock)
        + '</div>'
        + '<div class="result-price">' + item.price + '</div>'
        + '</div>';
    }).join('');

    resultsEl.innerHTML =
      '<div class="search-results-label">'
      + '<span class="material-symbols-rounded">search</span>'
      + results.length + ' result(s) for "<strong>' + query + '</strong>"'
      + '</div>'
      + '<div class="search-results-grid">' + cards + '</div>';
  });
}


/* TABLE BUILDER HELPER
   Builds a styled table-card and injects it into a container.

   containerId — ID of the HTML element to inject into
   headColor   — CSS gradient string for the colored header bar
   icon        — Material Symbols icon name
   title / sub — Text shown in the header bar
   columns     — Array of { label, key, cls }
                 key = string (property name) OR function(row)
   rows        — Array of data objects*/
function buildTableCard(containerId, headColor, icon, title, sub, columns, rows) {
  var el = document.getElementById(containerId);
  if (!el) return;

  var headerHtml =
    '<div class="table-card-header" style="background:' + headColor + ';">'
    + '<span class="material-symbols-rounded">' + icon + '</span>'
    + '<div>'
      + '<div class="table-card-header-title">' + title + '</div>'
      + (sub ? '<div class="table-card-header-sub">' + sub + '</div>' : '')
    + '</div>'
    + '</div>';

  var thHtml = columns.map(function(c) {
    return '<th>' + c.label + '</th>';
  }).join('');

  var tbodyHtml = rows.map(function(row) {
    var tdHtml = columns.map(function(c) {
      var value = (typeof c.key === 'function') ? c.key(row) : (row[c.key] || '');
      return '<td class="' + (c.cls || '') + '">' + value + '</td>';
    }).join('');
    return '<tr>' + tdHtml + '</tr>';
  }).join('');

  el.innerHTML =
    '<div class="table-card">'
    + headerHtml
    + '<div class="table-scroll">'
      + '<table class="data-table">'
        + '<thead><tr>' + thHtml + '</tr></thead>'
        + '<tbody>' + tbodyHtml + '</tbody>'
      + '</table>'
    + '</div>'
    + '</div>';
}


/* ============================================================
   8. RENDER: PE UNIFORMS
   Two separate tables — Jogging Pants and T-Shirt*/
function renderPE(containerId) {
  var el = document.getElementById(containerId);
  if (!el) return;

  function makeTable(data, itemLabel, headGrad) {
    var rows = data.map(function(r) {
      return '<tr>'
        + '<td class="size-col">' + r.size + '</td>'
        + '<td>' + itemLabel + '</td>'
        + '<td class="price-col">' + r.price + '</td>'
        + '<td>' + getStockBadge(r.stock) + '</td>'
        + '</tr>';
    }).join('');

    return '<div class="table-card" style="margin-bottom:16px;">'
      + '<div class="table-card-header" style="background:' + headGrad + ';">'
        + '<span class="material-symbols-rounded">sports</span>'
        + '<div>'
          + '<div class="table-card-header-title">' + itemLabel + '</div>'
          + '<div class="table-card-header-sub">PE Uniform · All Sizes</div>'
        + '</div>'
      + '</div>'
      + '<div class="table-scroll"><table class="data-table">'
        + '<thead><tr><th>Size</th><th>Item</th><th>Price</th><th>Stock</th></tr></thead>'
        + '<tbody>' + rows + '</tbody>'
      + '</table></div>'
      + '</div>';
  }

  el.innerHTML =
    makeTable(CATALOG.pe.pants, 'Jogging Pants', 'linear-gradient(135deg,#064e3b,#097969)')
    + makeTable(CATALOG.pe.shirt, 'T-Shirt', 'linear-gradient(135deg,#065f46,#10b981)');
}


/*RENDER: NSTP SHIRTS */
function renderNSTP(containerId) {
  buildTableCard(
    containerId,
    'linear-gradient(135deg,#1e3a8a,#3b82f6)',
    'checkroom',
    'NSTP Shirt — Price by Size',
    'National Service Training Program',
    [
      { label: 'Size',  key: 'size',  cls: 'size-col'  },
      { label: 'Price', key: 'price', cls: 'price-col' },
      { label: 'Stock', key: function(r) { return getStockBadge(r.stock); } },
    ],
    CATALOG.nstp
  );
}


/*RENDER: SCHOOL UNIFORM*/
function renderUniform(containerId) {
  buildTableCard(
    containerId,
    'linear-gradient(135deg,#78350f,#f59e0b)',
    'checkroom',
    'School Uniform — For Girls and Boys',
    'Price per size',
    [
      { label: 'Size',  key: 'size',  cls: 'size-col'  },
      { label: 'Price', key: 'price', cls: 'price-col' },
      { label: 'Stock', key: function(r) { return getStockBadge(r.stock); } },
    ],
    CATALOG.uniform
  );
}


/*DEPARTMENT TAB SYSTEM
   Generic tab builder shared by Books and ID Laces.
   Each tab group is fully independent — clicking tabs in one
   group never affects another group.

   tabsElId   — ID of the tab buttons container element
   renderElId — ID of the content container element
   depts      — Object of { key: { label, color, textColor } }
   renderFn   — function(deptKey, renderElId) draws the content
   tabClass   — Unique CSS class name for this tab group
   defaultKey — Which tab is shown first on load
   ============================================================ */
var deptRenderFns = {}; /* Stores each group's render function */

function buildDeptTabs(tabsElId, renderElId, depts, renderFn, tabClass, defaultKey) {
  var tabsEl = document.getElementById(tabsElId);
  if (!tabsEl) return;

  /* Register the render function for this group */
  deptRenderFns[tabClass] = renderFn;

  /* Build and inject tab buttons */
  tabsEl.innerHTML = Object.keys(depts).map(function(key) {
    var d = depts[key];
    return '<button'
      + ' class="dept-tab ' + tabClass + (key === defaultKey ? ' active' : '') + '"'
      + ' data-dept="' + key + '"'
      + ' data-tabs="' + tabsElId + '"'
      + ' style="--tab-color:' + d.color + ';--tab-text:' + d.textColor + ';"'
      + ' onclick="switchDeptTab(this,\'' + tabClass + '\',\'' + renderElId + '\')"'
      + '>'
      + d.label
      + '</button>';
  }).join('');

  /*Show the default tab content immediately*/
  renderFn(defaultKey, renderElId);
}

/*Called by onclick on every tab button */
function switchDeptTab(btn, tabClass, renderElId) {
  var key    = btn.getAttribute('data-dept');
  var tabsId = btn.getAttribute('data-tabs');

  /* Remove active from all tabs in this group only */
  document.getElementById(tabsId)
    .querySelectorAll('.' + tabClass)
    .forEach(function(t) { t.classList.remove('active'); });

  btn.classList.add('active');

  /* Call the registered render function */
  deptRenderFns[tabClass](key, renderElId);
}


/* RENDER: BOOKS
   Colored department banner + striped book price table */
var BOOK_DEPT_CONFIG = {
  chtm: { color: '#ec4899', full: 'Hospitality & Tourism Management' },
  ccs:  { color: '#f97316', full: 'Computer Studies'                  },
  cba:  { color: '#ca8a04', full: 'Business and Accountancy'          },
  ceas: { color: '#3b82f6', full: 'Education, Arts and Sciences'      },
  cahs: { color: '#ef4444', full: 'Allied Health Studies'             },
};

function renderBooksContent(dept, containerId) {
  var el = document.getElementById(containerId);
  if (!el) return;

  var cfg   = BOOK_DEPT_CONFIG[dept];
  var books = CATALOG.books[dept];

  var bannerHtml =
    '<div class="dept-banner" style="background:' + cfg.color + '18;border-color:' + cfg.color + '50;">'
    + '<div class="dept-banner-strip" style="background:' + cfg.color + ';"></div>'
    + '<div>'
      + '<div class="dept-banner-name" style="color:' + cfg.color + ';">'
        + dept.toUpperCase() + ' — ' + cfg.full
      + '</div>'
      + '<div class="dept-banner-sub">Department Book Price List</div>'
    + '</div>'
    + '</div>';

  var rows = books.map(function(b) {
    return '<tr>'
      + '<td style="font-weight:600;color:var(--text);">' + b.title + '</td>'
      + '<td class="price-col">' + b.price + '</td>'
      + '<td>' + getStockBadge(b.stock) + '</td>'
      + '</tr>';
  }).join('');

  el.innerHTML = bannerHtml
    + '<div class="table-card">'
      + '<div class="table-scroll"><table class="data-table">'
        + '<thead><tr><th>Book Title</th><th>Price</th><th>Stock</th></tr></thead>'
        + '<tbody>' + rows + '</tbody>'
      + '</table></div>'
    + '</div>';
}

function renderBooks(tabsElId, renderElId, tabClass) {
  var depts = {
    chtm: { label: 'CHTM', color: '#ec4899', textColor: '#fff' },
    ccs:  { label: 'CCS',  color: '#f97316', textColor: '#fff' },
    cba:  { label: 'CBA',  color: '#ca8a04', textColor: '#fff' },
    ceas: { label: 'CEAS', color: '#3b82f6', textColor: '#fff' },
    cahs: { label: 'CAHS', color: '#ef4444', textColor: '#fff' },
  };
  buildDeptTabs(tabsElId, renderElId, depts, renderBooksContent, tabClass, 'chtm');
}


/*RENDER: ID LACES
   Colored department banner + striped program price table */
function renderLacesContent(key, containerId) {
  var el   = document.getElementById(containerId);
  if (!el) return;

  var dept = CATALOG.laces[key];

  var bannerHtml =
    '<div class="dept-banner" style="background:' + dept.color + '18;border-color:' + dept.color + '50;">'
    + '<div class="dept-banner-strip" style="background:' + dept.color + ';"></div>'
    + '<div>'
      + '<div class="dept-banner-name" style="color:' + dept.color + ';">'
        + dept.label + ' — ' + dept.full
      + '</div>'
      + '<div class="dept-banner-price">Price: <strong>' + dept.price + '</strong> per lace</div>'
    + '</div>'
    + '</div>';

  var rows = dept.programs.map(function(p) {
    return '<tr>'
      + '<td style="font-weight:800;color:' + dept.color + ';">' + p.code + '</td>'
      + '<td style="color:var(--text);">' + p.full + '</td>'
      + '<td class="price-col">' + dept.price + '</td>'
      + '<td>' + getStockBadge(p.stock) + '</td>'
      + '</tr>';
  }).join('');

  el.innerHTML = bannerHtml
    + '<div class="table-card">'
      + '<div class="table-scroll"><table class="data-table">'
        + '<thead><tr>'
          + '<th>Program Code</th>'
          + '<th>Full Name</th>'
          + '<th>Price</th>'
          + '<th>Stock</th>'
        + '</tr></thead>'
        + '<tbody>' + rows + '</tbody>'
      + '</table></div>'
    + '</div>';
}

function renderLaces(tabsElId, renderElId, tabClass) {
  buildDeptTabs(
    tabsElId, renderElId,
    CATALOG.laces,
    renderLacesContent,
    tabClass,
    'cahs'
  );
}


/*HOME STATS — animated count-up numbers in the hero banner*/
function renderHomeStats() {
  var inStock  = ALL_ITEMS.filter(function(i) { return i.stock > 10; }).length;
  var lowStock = ALL_ITEMS.filter(function(i) { return i.stock > 0 && i.stock <= 10; }).length;

  var counts = {
    'stat-total':    ALL_ITEMS.length,
    'stat-instock':  inStock,
    'stat-lowstock': lowStock,
  };

  Object.keys(counts).forEach(function(id) {
    var el     = document.getElementById(id);
    if (!el) return;
    var target = counts[id];
    var count  = 0;
    var step   = Math.max(1, Math.ceil(target / 25));
    var timer  = setInterval(function() {
      count = Math.min(count + step, target);
      el.textContent = count;
      if (count >= target) clearInterval(timer);
    }, 30);
  });
}


/* BACK TO TOP BUTTON*/
var backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', function() {
  if (backToTopBtn) backToTopBtn.classList.toggle('visible', window.scrollY > 300);
});

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/*INIT — runs when the page has fully loaded*/
document.addEventListener('DOMContentLoaded', function() {

  /* Animate hero stat numbers */
  renderHomeStats();

  /* Render home page sections */
  renderPE('pe-grid-home');
  renderNSTP('nstp-home');
  renderUniform('uniform-home');
  renderBooks('book-tabs-home', 'books-render-home', 'btab-home');
  renderLaces('lace-tabs-home', 'laces-render-home', 'ltab-home');

  /* Render individual section pages */
  renderPE('pe-grid-sect');
  renderNSTP('nstp-sect');
  renderUniform('uniform-sect');
  renderBooks('book-tabs-sect', 'books-render-sect', 'btab-sect');
  renderLaces('lace-tabs-sect', 'laces-render-sect', 'ltab-sect');

  /* Start on the home / all products page */
  navigateTo('home-section');

  console.log('GCECC Student Catalog ready!');
});