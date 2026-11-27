// Store cart state globally
let cart = {};
let orderType = 'dine-in';

const menuGrid = document.getElementById('menu-grid');
const cartItems = document.getElementById('cart-items');
const totalPriceEl = document.getElementById('total-price');
const payBtn = document.getElementById('pay-btn');

function renderMenu() {
    menuGrid.innerHTML = '';
    menuData.forEach(item => {
        const qty = cart[item.id] || 0;
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div style="flex:1">
                <h3>${item.name}</h3>
                <div class="price">₹${item.price}</div>
            </div>
            <div class="controls">
                <button onclick="updateCart(${item.id}, -1)">-</button>
                <span>${qty}</span>
                <button onclick="updateCart(${item.id}, 1)">+</button>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

function updateCart(id, change) {
    if (!cart[id]) cart[id] = 0;
    cart[id] += change;
    if (cart[id] <= 0) delete cart[id];
    renderMenu();
    renderCart();
}

function renderCart() {
    cartItems.innerHTML = '';
    let total = 0;
    const keys = Object.keys(cart);
    
    if (keys.length === 0) {
        cartItems.innerHTML = '<p style="color: #888; text-align: center; margin-top: 30px;">Your cart is empty. Add some delicious food! 😋</p>';
        payBtn.disabled = true;
        totalPriceEl.innerText = `₹0`;
        return;
    }

    keys.forEach(id => {
        const item = menuData.find(m => m.id == id);
        const qty = cart[id];
        const cost = qty * item.price;
        total += cost;
        
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <span class="cart-item-name">${qty}x ${item.name}</span>
            <span class="cart-item-price">₹${cost}</span>
        `;
        cartItems.appendChild(div);
    });
    
    totalPriceEl.innerText = `₹${total}`;
    payBtn.disabled = false;
    
    payBtn.onclick = () => {
        // Fill final amount in all places in checkout modal
        document.querySelectorAll('.final-amt').forEach(el => el.innerText = total);
        document.getElementById('checkout-modal').classList.remove('hidden');
    };
}

// CHECKOUT MODAL LOGIC (SWIGGY/ZOMATO STYLE)
const checkoutModal = document.getElementById('checkout-modal');
document.getElementById('close-checkout').onclick = () => {
    checkoutModal.classList.add('hidden');
};

const btnDineIn = document.getElementById('btn-dine-in');
const btnTakeaway = document.getElementById('btn-takeaway');
const tableNoContainer = document.getElementById('table-number-container');

if (btnDineIn && btnTakeaway) {
    btnDineIn.onclick = () => {
        orderType = 'dine-in';
        btnDineIn.style.background = '#fff0f0';
        btnDineIn.style.color = '#e23744';
        btnDineIn.style.border = '2px solid #e23744';
        btnTakeaway.style.background = '#fff';
        btnTakeaway.style.color = '#555';
        btnTakeaway.style.border = '2px solid #ddd';
        tableNoContainer.style.display = 'block';
    };
    btnTakeaway.onclick = () => {
        orderType = 'takeaway';
        btnTakeaway.style.background = '#fff0f0';
        btnTakeaway.style.color = '#e23744';
        btnTakeaway.style.border = '2px solid #e23744';
        btnDineIn.style.background = '#fff';
        btnDineIn.style.color = '#555';
        btnDineIn.style.border = '2px solid #ddd';
        tableNoContainer.style.display = 'none';
        document.getElementById('checkout-table-no').value = '';
    };
}


document.querySelectorAll('.pay-method-btn').forEach(btn => {
    btn.onclick = (e) => {
        document.querySelectorAll('.pay-method-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        document.querySelectorAll('.payment-section').forEach(s => s.classList.add('hidden'));
        document.getElementById(e.target.dataset.target).classList.remove('hidden');
    };
});

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.onclick = (e) => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        document.querySelectorAll('.tab-content').forEach(s => s.classList.remove('active'));
        document.getElementById('tab-' + e.target.dataset.type).classList.add('active');
    };
});

window.confirmOrder = function(type) {
    const tableNo = document.getElementById('checkout-table-no').value;
    if (orderType === 'dine-in' && !tableNo) {
        alert("Please enter a Table Number so the kitchen knows where to deliver your food!");
        return;
    }

    const userName = localStorage.getItem('srmUserName') || 'Guest';
    let totalAmt = document.getElementById('total-price').innerText.replace('₹','');
    
    const onSuccess = () => {
        cart = {};
        renderMenu();
        renderCart();
        checkoutModal.classList.add('hidden');
        startQueueProcess();
    };

    if (type === 'upi') {
        const upiId = "9329391093@upi";
        const note = (orderType === 'takeaway' ? "Takeaway" : "Table:" + tableNo) + "_Name:" + userName;
        const upiLink = "upi://pay?pa=" + upiId + "&pn=SRM%20Good%20Food%20Limited&tn=" + note + "&am=" + totalAmt + "&cu=INR";
        window.location.href = upiLink;
        setTimeout(() => {
            onSuccess();
        }, 1000);
    } else {
        onSuccess();
    }
}

let queueInterval;
function startQueueProcess() {
    const queueModal = document.getElementById('queue-modal');
    const queueNumberEl = document.getElementById('queue-number');
    const queueEtaEl = document.getElementById('queue-eta');
    const queueStatusEl = document.getElementById('queue-status-text');
    const btnCloseQueue = document.getElementById('btn-close-queue');
    const tableNo = document.getElementById('checkout-table-no').value;

    queueModal.classList.remove('hidden');
    if(btnCloseQueue) btnCloseQueue.classList.add('hidden');
    queueStatusEl.innerText = 'Order Preparing';
    
    // Start with 3 to 7 people ahead
    let peopleAhead = Math.floor(Math.random() * 5) + 3;
    queueNumberEl.innerText = peopleAhead;
    queueEtaEl.innerHTML = `Estimated Time: <span style="color:#1ba672;">${peopleAhead * 2 + 3} mins</span>`;

    if (queueInterval) clearInterval(queueInterval);

    queueInterval = setInterval(() => {
        peopleAhead--;
        if (peopleAhead > 0) {
            queueNumberEl.innerText = peopleAhead;
            queueEtaEl.innerHTML = `Estimated Time: <span style="color:#1ba672;">${peopleAhead * 2 + 3} mins</span>`;
        } else {
            clearInterval(queueInterval);
            queueNumberEl.innerText = '0';
            queueEtaEl.innerHTML = `Estimated Time: <span style="color:#e23744;">Ready!</span>`;
            if (orderType === 'dine-in') {
                queueStatusEl.innerText = `Delivering to Table ${tableNo} 🏃‍♂️`;
            } else {
                queueStatusEl.innerText = `Ready for Pickup! 🛍️`;
            }
            if(btnCloseQueue) btnCloseQueue.classList.remove('hidden');
        }
    }, 2500); // 2.5 seconds per person for demo
}

const queueCloseBtn = document.getElementById('btn-close-queue');
if (queueCloseBtn) {
    queueCloseBtn.addEventListener('click', () => {
        document.getElementById('queue-modal').classList.add('hidden');
        if (queueInterval) clearInterval(queueInterval);
    });
}

function resetCartAndClose() {
    cart = {};
    renderMenu();
    renderCart();
    checkoutModal.classList.add('hidden');
}

// Initial render
renderMenu();
renderCart();
