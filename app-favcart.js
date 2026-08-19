// ---------- المفضلة ----------

function toggleFavorite(id) {
    var idx = favorites.indexOf(id);
    if(idx > -1) favorites.splice(idx, 1);
    else favorites.push(id);
    saveToStorage('favorites', favorites);

    // تحديث كل بطاقات المنتجات الظاهرة حالياً
    renderHomeSections();
    var catBox = document.getElementById('cat-products');
    if(catBox && catBox.innerHTML) {
        var cName = document.getElementById('cat-title').innerText;
        var f = prods.filter(function(pr){ return pr.cat === cName; });
        draw(f, 'cat-products');
    }
    if(document.getElementById('favorites-page').classList.contains('active')) renderFavorites();
}

function toggleFavoriteDetail() {
    if(!currentProduct) return;
    toggleFavorite(currentProduct.id);
    var favBtn = document.getElementById('detail-fav-btn');
    if(favorites.indexOf(currentProduct.id) > -1) favBtn.classList.add('active');
    else favBtn.classList.remove('active');
}

function renderFavorites() {
    var list = prods.filter(function(p){ return favorites.indexOf(p.id) > -1; });
    draw(list, 'favorites-products');
}

// ---------- السلة ----------

function addToCart() {
    var p = currentProduct;
    if(!p) return;
    if(!selectedSize) {
        alert('الرجاء اختيار المقاس أولاً');
        return;
    }

    var colorName = p.colors.length > 1 ? p.colors[selectedColorIndex].name : '';
    var img = p.colors[selectedColorIndex].img;
    var key = p.id + '-' + colorName + '-' + selectedSize;

    var existing = null;
    for(var i=0; i<cart.length; i++) {
        if(cart[i].key === key) { existing = cart[i]; break; }
    }

    if(existing) {
        existing.qty += currentQty;
    } else {
        cart.push({
            key: key,
            id: p.id,
            name: p.name,
            price: p.price,
            img: img,
            color: colorName,
            size: selectedSize,
            qty: currentQty
        });
    }

    saveToStorage('cart', cart);
    alert('تمت إضافة المنتج إلى السلة');
}

function renderCart() {
    var box = document.getElementById('cart-list');
    var summaryBox = document.getElementById('cart-summary');

    if(cart.length === 0) {
        box.innerHTML = '<div class="empty-state"><i class="fa-solid fa-bag-shopping"></i><p>السلة فارغة</p></div>';
        summaryBox.innerHTML = '';
        return;
    }

    var h = '';
    var total = 0;
    for(var i=0; i<cart.length; i++) {
        var it = cart[i];
        total += it.price * it.qty;
        var meta = [];
        if(it.color) meta.push('اللون: ' + it.color);
        meta.push('المقاس: ' + it.size);

        h += '<div class="cart-item">';
        h += '<img class="cart-item-img" src="'+it.img+'">';
        h += '<div class="cart-item-info">';
        h += '<div class="cart-item-name">'+it.name+'</div>';
        h += '<div class="cart-item-meta">'+meta.join(' - ')+'</div>';
        h += '<div class="cart-item-price">'+formatPrice(it.price)+' دج</div>';
        h += '</div>';
        h += '<div class="cart-item-actions">';
        h += '<button class="cart-remove-btn" onclick="removeFromCart('+i+')"><i class="fa-solid fa-trash"></i></button>';
        h += '<div class="cart-qty-row">';
        h += '<button class="cart-qty-btn" onclick="changeCartQty('+i+',-1)">−</button>';
        h += '<div class="cart-qty-value">'+it.qty+'</div>';
        h += '<button class="cart-qty-btn" onclick="changeCartQty('+i+',1)">+</button>';
        h += '</div></div></div>';
    }
    box.innerHTML = h;

    var sh = '<div class="cart-total-row"><span>الإجمالي</span><span>'+formatPrice(total)+' دج</span></div>';
    sh += '<button class="checkout-btn" onclick="checkoutCart()"><i class="fa-brands fa-whatsapp"></i> إتمام الطلب عبر واتساب</button>';
    summaryBox.innerHTML = sh;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveToStorage('cart', cart);
    renderCart();
}

function changeCartQty(index, delta) {
    cart[index].qty += delta;
    if(cart[index].qty < 1) cart[index].qty = 1;
    saveToStorage('cart', cart);
    renderCart();
}

function checkoutCart() {
    if(cart.length === 0) return;

    var msg = 'مرحباً، أريد طلب المنتجات التالية:\n\n';
    var total = 0;
    for(var i=0; i<cart.length; i++) {
        var it = cart[i];
        total += it.price * it.qty;
        msg += '📦 ' + it.name + '\n';
        if(it.color) msg += '🎨 اللون: ' + it.color + '\n';
        msg += '📏 المقاس: ' + it.size + '\n';
        msg += '🔢 الكمية: ' + it.qty + '\n';
        msg += '💰 السعر: ' + formatPrice(it.price) + ' دج للقطعة\n\n';
    }
    msg += '——————————\n';
    msg += '💵 الإجمالي الكلي: ' + formatPrice(total) + ' دج';

    var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
    window.open(url, '_blank');
}

// ---------- طلب مباشر من صفحة المنتج ----------

function sendOrder() {
    var p = currentProduct;
    if(!p) return;

    if(!selectedSize) {
        alert('الرجاء اختيار المقاس أولاً');
        return;
    }

    var colorText = p.colors.length > 1 ? p.colors[selectedColorIndex].name : '';
    var msg = 'مرحباً، أريد طلب المنتج التالي:\n';
    msg += '📦 ' + p.name + '\n';
    if(colorText) msg += '🎨 اللون: ' + colorText + '\n';
    msg += '📏 المقاس: ' + selectedSize + '\n';
    msg += '🔢 الكمية: ' + currentQty + '\n';
    msg += '💰 السعر: ' + formatPrice(p.price) + ' دج للقطعة';

    var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
    window.open(url, '_blank');
}

renderHomeSections();
