var catsList = ["ملابس اطفال","ڨرونيار","ڨماط","حقائب","جوارب واحذية","قفازات","قبعات","كاسكات","مستلزمات العناية","مستلزمات الاكل والارضاع","سوسات وعضاضات","عطور","فوطة استحمام","العاب","افرشة"];

// رقم واتساب المتجر - رقم مؤقت، بدله برقمك الحقيقي (بصيغة دولية بلا + وبلا أصفار زايدة، مثال جزائري: 2136xxxxxxxx)
var WHATSAPP_NUMBER = "213561568803";

var lastListPage = 'home';
var categoryBackTarget = 'home';
var checkoutBackTarget = 'home';
var pendingOrderMessage = null;
var currentProduct = null;
var selectedColorIndex = 0;
var selectedSize = null;
var currentQty = 1;

var cart = loadFromStorage('cart', []);
var favorites = loadFromStorage('favorites', []);

function loadFromStorage(key, fallback) {
    try {
        var v = localStorage.getItem(key);
        return v ? JSON.parse(v) : fallback;
    } catch(e) {
        return fallback;
    }
}
function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch(e) {}
}

function formatPrice(p) {
    return (p / 100).toFixed(2);
}

// ---------- عرض المنتجات ----------

function draw(list, id) {
    var box = document.getElementById(id);
    if(!box) return;
    if(list.length === 0) {
        box.innerHTML = '<div class="empty-state"><i class="fa-solid fa-box-open"></i><p>قريباً سيتم توفير منتجات!</p></div>';
        return;
    }
    var h = "";
    for(var i=0; i<list.length; i++) {
        var p = list[i];
        var img = p.colors && p.colors.length ? p.colors[0].img : p.img;
        var isFav = favorites.indexOf(p.id) > -1;
        h += '<div class="product-card" onclick="viewProduct('+p.id+')">';
        h += '<div class="product-img-wrap"><img src="'+img+'" class="product-img">';
        h += '<button class="card-fav-btn'+(isFav ? ' active' : '')+'" onclick="event.stopPropagation(); toggleFavorite('+p.id+')"><i class="fa-solid fa-heart"></i></button></div>';
        h += '<div class="product-info"><h3 class="product-title">'+p.name+'</h3>';
        if(p.oldPrice && p.oldPrice > p.price) {
            h += '<div class="product-price"><span class="old-price">'+formatPrice(p.oldPrice)+' دج</span>'+formatPrice(p.price)+' دج</div>';
        } else {
            h += '<div class="product-price">'+formatPrice(p.price)+' دج</div>';
        }
        h += '</div></div>';
    }
    box.innerHTML = h;
}

var PAGE_SIZE = 12;
var currentPage = 1;

function renderHscroll(list, boxId, sectionId) {
    var section = document.getElementById(sectionId);
    if(!list.length) {
        section.style.display = 'none';
        return;
    }
    section.style.display = 'block';
    draw(list, boxId);
}

function renderHomeSections() {
    var offers = prods.filter(function(p){ return p.oldPrice && p.oldPrice > p.price; });
    renderHscroll(offers, 'offers-products', 'offers-section');

    var best = prods.filter(function(p){ return p.bestSeller; });
    renderHscroll(best, 'bestsellers-products', 'bestsellers-section');

    var newArrivals = prods.slice().sort(function(a,b){ return b.id - a.id; }).slice(0, 10);
    renderHscroll(newArrivals, 'new-products', 'new-section');

    renderHomeGrid();
}

function renderHomeGrid() {
    var totalPages = Math.max(1, Math.ceil(prods.length / PAGE_SIZE));
    if(currentPage > totalPages) currentPage = totalPages;
    var start = (currentPage - 1) * PAGE_SIZE;
    var pageItems = prods.slice(start, start + PAGE_SIZE);
    draw(pageItems, 'home-products');
    renderPagination(totalPages);
}

function renderPagination(totalPages) {
    var box = document.getElementById('pagination');
    if(totalPages <= 1) { box.innerHTML = ''; return; }
    var h = '';
    for(var i = 1; i <= totalPages; i++) {
        h += '<button class="page-btn' + (i === currentPage ? ' active' : '') + '" onclick="goToPage(' + i + ')">' + i + '</button>';
    }
    box.innerHTML = h;
}

function goToPage(n) {
    currentPage = n;
    renderHomeGrid();
    var t = document.getElementById('products-title');
    if(t) t.scrollIntoView({behavior: 'smooth'});
}

function nav(p) {
    var pages = document.getElementsByClassName('page');
    for(var i=0; i<pages.length; i++) pages[i].classList.remove('active');
    var pg = document.getElementById(p + '-page');
    if(pg) pg.classList.add('active');

    var btns = document.getElementsByClassName('nav-item');
    for(var j=0; j<btns.length; j++) btns[j].classList.remove('active');
    var btn = document.getElementById('btn-' + p);
    if(btn) btn.classList.add('active');

    if(p === 'home' || p === 'favorites' || p === 'cart') {
        lastListPage = p;
    }

    if(p === 'favorites') renderFavorites();
    if(p === 'cart') renderCart();

    closeMenu();
    window.scrollTo(0, 0);
}

function cat(index) {
    var cName = catsList[index];

    if(cName === "ملابس اطفال") {
        nav('kids-sub');
        return;
    }

    document.getElementById('cat-title').innerText = cName;
    var f = [];
    for(var i=0; i<prods.length; i++) {
        if(prods[i].cat === cName) f.push(prods[i]);
    }
    draw(f, 'cat-products');
    lastListPage = 'category';
    categoryBackTarget = 'home';
    nav('category');
}

function kidsSubcat(sub) {
    var title = sub === 'أولاد' ? 'ملابس أولاد' : 'ملابس بنات';
    document.getElementById('cat-title').innerText = title;
    var f = [];
    for(var i=0; i<prods.length; i++) {
        if(prods[i].cat === "ملابس اطفال" && prods[i].subcat === sub) f.push(prods[i]);
    }
    draw(f, 'cat-products');
    lastListPage = 'category';
    categoryBackTarget = 'kids-sub';
    nav('category');
}

function categoryBack() {
    nav(categoryBackTarget);
}

function scrollDown() {
    nav('home');
    setTimeout(function(){
        var t = document.getElementById('products-title');
        if(t) t.scrollIntoView({behavior: 'smooth'});
    }, 100);
}

function openMenu() {
    document.getElementById('sidebar').style.right = '0';
    document.getElementById('overlay').style.display = 'block';
}
function closeMenu() {
    document.getElementById('sidebar').style.right = '-300px';
    document.getElementById('overlay').style.display = 'none';
}

function doSearch() {
    var v = document.getElementById('search-input').value.toLowerCase();
    var res = [];
    if(v !== '') {
        for(var i=0; i<prods.length; i++) {
            if(prods[i].name.toLowerCase().indexOf(v) > -1 || prods[i].cat.toLowerCase().indexOf(v) > -1) {
                res.push(prods[i]);
            }
        }
    }
    draw(res, 'search-results');
}

// ---------- صفحة تفاصيل المنتج ----------

