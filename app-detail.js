function viewProduct(id) {
    var p = null;
    for(var i=0; i<prods.length; i++) {
        if(prods[i].id === id) { p = prods[i]; break; }
    }
    if(!p) return;

    currentProduct = p;
    selectedColorIndex = 0;
    selectedSize = p.sizes && p.sizes.length ? p.sizes[0] : null;
    currentQty = 1;

    renderDetail();

    var pages = document.getElementsByClassName('page');
    for(var i=0; i<pages.length; i++) pages[i].classList.remove('active');
    document.getElementById('detail-page').classList.add('active');
    window.scrollTo(0, 0);
}

function renderDetail() {
    var p = currentProduct;
    if(!p) return;

    document.getElementById('detail-title').innerText = p.name;
    document.getElementById('detail-price').innerText = formatPrice(p.price) + ' دج';
    var matBox = document.getElementById('detail-material');
    if(p.material) {
        matBox.innerText = p.material;
        matBox.style.display = 'inline-block';
    } else {
        matBox.style.display = 'none';
    }
    document.getElementById('detail-img').src = p.colors[selectedColorIndex].img;

    var favBtn = document.getElementById('detail-fav-btn');
    if(favorites.indexOf(p.id) > -1) favBtn.classList.add('active');
    else favBtn.classList.remove('active');

    var colorsBlock = document.getElementById('colors-block');
    if(p.colors.length > 1) {
        colorsBlock.style.display = 'block';
        var ch = '';
        for(var i=0; i<p.colors.length; i++) {
            var sel = i === selectedColorIndex ? ' selected' : '';
            ch += '<div class="color-item'+sel+'" onclick="selectColor('+i+')"><img class="color-thumb" src="'+p.colors[i].img+'"><span>'+p.colors[i].name+'</span></div>';
        }
        document.getElementById('detail-colors').innerHTML = ch;
    } else {
        colorsBlock.style.display = 'none';
    }

    var sh = '';
    for(var s=0; s<p.sizes.length; s++) {
        var selS = p.sizes[s] === selectedSize ? ' selected' : '';
        sh += '<div class="size-item'+selS+'" onclick="selectSize(\''+p.sizes[s]+'\')">'+p.sizes[s]+'</div>';
    }
    document.getElementById('detail-sizes').innerHTML = sh;

    document.getElementById('qty-value').innerText = currentQty;
}

function selectColor(i) {
    selectedColorIndex = i;
    renderDetail();
}

function selectSize(s) {
    selectedSize = s;
    renderDetail();
}

function changeQty(delta) {
    currentQty = currentQty + delta;
    if(currentQty < 1) currentQty = 1;
    document.getElementById('qty-value').innerText = currentQty;
}

function goBackFromDetail() {
    var pages = document.getElementsByClassName('page');
    for(var i=0; i<pages.length; i++) pages[i].classList.remove('active');
    var pg = document.getElementById(lastListPage + '-page');
    if(pg) pg.classList.add('active');
    if(lastListPage === 'favorites') renderFavorites();
    if(lastListPage === 'cart') renderCart();
    window.scrollTo(0, 0);
}

// ---------- تكبير الصورة ----------

function openLightbox() {
    var p = currentProduct;
    if(!p) return;
    document.getElementById('lightbox-img').src = p.colors[selectedColorIndex].img;
    document.getElementById('lightbox').classList.add('active');
}
function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
}

