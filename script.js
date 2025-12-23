// ==========================================
// 1. CẤU HÌNH DỮ LIỆU (DATA CONFIGURATION)
// ==========================================

// --- Cấu hình Mục tiêu dinh dưỡng ---
const goalsConfig = [
    { id: 'clean', name: 'Ăn sạch – Ít dầu', desc: 'Clean Eating', icon: '🥗', recommendTags: ['clean', 'fiber', 'fresh'] },
    { id: 'protein', name: 'Giàu đạm – No lâu', desc: 'High Protein', icon: '💪', recommendTags: ['high-pro'] },
    { id: 'balanced', name: 'Cân bằng Calo', desc: 'Balanced', icon: '⚖️', recommendTags: ['balanced'] },
    { id: 'lowcarb', name: 'Giảm tinh bột', desc: 'Low-carb', icon: '🥑', recommendTags: ['low-carb', 'keto'] },
    { id: 'lowsodium', name: 'Ít muối – Tim mạch', desc: 'Low Sodium', icon: '❤️', recommendTags: ['clean', 'fresh'] },
    { id: 'vegan', name: 'Ăn chay / Nhẹ bụng', desc: 'Vegetarian', icon: '🌱', recommendTags: ['vegan'] }
];

// --- Cấu hình Gói Mua ---
const purchasePlans = [
    { 
        id: 'one_time', name: 'Mua 1 bữa', desc: 'Ăn thử', 
        quantity: 1, discount: 0, tag: '' 
    },
    { 
        id: 'weekly', name: 'Gói Tuần (5 bữa)', desc: 'Giảm 15%', 
        quantity: 5, discount: 0.15, tag: 'Tiết kiệm' 
    },
    { 
        id: 'monthly', name: 'Gói Tháng (20 bữa)', desc: 'Giảm 20%', 
        quantity: 20, discount: 0.20, tag: 'Phổ biến nhất' 
    }
];

// --- Cấu hình Combo Mẫu ---
const combosConfig = [
    {
        id: 'combo1', name: 'Combo Giàu Đạm', goalId: 'protein', calories: '460 Kcal | 48g Pro',
        desc: 'Gạo lứt, Ức gà, Súp lơ, Kimchi',
        items: ['c2', 'p1', 'v1', 'e1']
    },
    {
        id: 'combo2', name: 'Combo Cân Bằng', goalId: 'balanced', calories: '480 Kcal | 38g Pro',
        desc: 'Cơm trắng, Cá basa, Rau xào, Miso',
        items: ['c1', 'p3', 'v4', 'e2']
    },
    {
        id: 'combo3', name: 'Combo Eat Clean', goalId: 'clean', calories: '470 Kcal | 39g Pro',
        desc: 'Khoai lang, Tôm, Đậu que, Trái cây',
        items: ['c3', 'p7', 'v5', 'd2']
    },
    {
        id: 'combo4', name: 'Combo Low-carb', goalId: 'lowcarb', calories: '460 Kcal | 38g Pro',
        desc: 'Súp lơ "cơm", Bò, Salad, Miso',
        items: ['c6', 'p4', 'v2', 'e2']
    },
    {
        id: 'combo5', name: 'Combo Chay / Nhẹ bụng', goalId: 'vegan', calories: '500 Kcal | 32g Pro',
        desc: 'Quinoa, Đậu phụ, Súp lơ, Sữa chua',
        items: ['c5', 'p6', 'v1', 'd1']
    }
];

// --- Cấu hình Khay ---
const trayConfig = {
    'S': { name: "Size S (3 Ngăn)", price: 55000, slots: ['carb', 'protein', 'veg'] },
    'M': { name: "Size M (4 Ngăn)", price: 75000, slots: ['carb', 'protein', 'veg', 'extra'] },
    'L': { name: "Size L (5 Ngăn)", price: 95000, slots: ['carb', 'protein', 'veg', 'extra', 'dessert'] }
};

// --- Dữ liệu Món ăn ---
const foodDatabase = {
    'carb': {
        title: "1. Tinh bột (Chọn 1)",
        items: [
            { id: 'c1', name: 'Cơm trắng (120g)', info: '160 kcal | 3g P', price: 0, img: 'https://lh4.googleusercontent.com/proxy/UuxDPkfgYxQKKKa2jFDzAvNA1xKfIATCXj2TF_l-ItoIxC7YKve5_j8JW_Sr3YjxQWD8JlHC6W-y9dMkWOQFiozr4Q_Yj_xiDCYHcJl9_VraEpm1bA', tags: ['balanced'] },
            { id: 'c2', name: 'Cơm gạo lứt (120g)', info: '170 kcal | 4g P', price: 2000, img: 'https://file.hstatic.net/200000868155/article/-cach-nau-gao-lut-huyet-rong-thom-ngon-mem-deo-bang-noi-com-dien-1_5ba86e77a30043e28b74cff0b9f62532.jpg', tags: ['clean', 'high-pro'] },
            { id: 'c3', name: 'Khoai lang hấp (180g)', info: '160 kcal | 3g P', price: 0, img: 'https://cdn2.fptshop.com.vn/unsafe/1920x0/filters:format(webp):quality(75)/2024_5_9_638508561545544421_cach-hap-khoai-lang-mat.jpg', tags: ['clean', 'balanced'] },
            { id: 'c4', name: 'Mì nguyên cám (120g)', info: '190 kcal | 7g P', price: 0, img: 'https://miramen-mfactory.com/wp-content/uploads/2023/05/Mi-nguyen-cam.jpg', tags: ['balanced'] },
            { id: 'c5', name: 'Quinoa (120g)', info: '150 kcal | 5g P', price: 10000, img: 'https://www.artfrommytable.com/wp-content/uploads/2022/01/instant_pot_quinoa_square.jpg', tags: ['vegan', 'superfood'] },
            { id: 'c6', name: 'Súp lơ “cơm” (200g)', info: '50 kcal | 4g P', price: 10000, img: 'https://cdn.youmed.vn/tin-tuc/wp-content/uploads/2022/01/sup-lo-thuong-duoc-thay-the-cho-com-2-e1641386176822.jpg', tags: ['low-carb', 'keto'] }
        ]
    },
    'protein': {
        title: "2. Đạm (Chọn 1)",
        items: [
            { id: 'p1', name: 'Ức gà nướng (120g)', info: '200 kcal | 37g P', price: 0, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQT3-W8Zhbr8LBdv365n2hNacoJuc8B4V4WbA&s', tags: ['high-pro', 'clean', 'low-carb'] },
            { id: 'p2', name: 'Cá hồi áp chảo (120g)', info: '240 kcal | 25g P', price: 25000, img: 'https://elmich.vn/wp-content/uploads/2024/01/Ca-hoi-ap-chao-anh-bia.jpg', tags: ['high-pro', 'keto', 'low-carb'] },
            { id: 'p3', name: 'Cá basa áp chảo (150g)', info: '170 kcal | 28g P', price: 0, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGvr_xNCJ4iN7itgEouwA6B2rlJnpYKrfn-A&s', tags: ['balanced', 'clean'] },
            { id: 'p4', name: 'Bò áp chảo (120g)', info: '250 kcal | 28g P', price: 25000, img: 'https://elmich.vn/wp-content/uploads/2024/01/thit-bo-ap-chao-5.jpg', tags: ['high-pro', 'keto'] },
            { id: 'p5', name: 'Trứng luộc (2 quả)', info: '156 kcal | 13g P', price: 0, img: 'https://kimkhigiare.com/wp-content/uploads/2025/07/2_qua_trung_ga_luoc_bao_nhieu_calo_bi_quyet_giam_can_hieu_qua_4_78042a9f04.webp', tags: ['balanced', 'low-carb'] },
            { id: 'p6', name: 'Đậu phụ sốt (160g)', info: '220 kcal | 16g P', price: 0, img: 'https://inkdtex.com/Image/Picture/New/Am-Thuc/dau-hu-sot-cay.jpg', tags: ['vegan', 'balanced'] },
            { id: 'p7', name: 'Tôm hấp (140g)', info: '140 kcal | 30g P', price: 15000, img: 'https://i-giadinh.vnecdn.net/2023/12/13/Buoc-4-Thanh-pham-4-2013-1702459600.jpg', tags: ['clean', 'high-pro'] }
        ]
    },
    'veg': {
        title: "3. Rau củ (Chọn 1)",
        items: [
            { id: 'v1', name: 'Súp lơ luộc (200g)', info: '70 kcal | 6g P', price: 0, img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9yYo7PoWEDzVskwwRHe7DI56mZSDdyHXKIA&s', tags: ['clean', 'low-carb', 'vegan'] },
            { id: 'v2', name: 'Salad sốt mè (150g)', info: '120 kcal | 3g P', price: 0, img: 'https://cdn.tgdd.vn/Files/2020/09/07/1287983/cach-lam-sot-me-rang-de-tron-salad-vua-ngon-vua-giup-giam-can-dot-mo-hieu-qua-202112281644505130.jpg', tags: ['low-carb', 'fresh'] },
            { id: 'v3', name: 'Cà rốt hấp (180g)', info: '70 kcal | 1g P', price: 0, img: 'https://thanhnien.mediacdn.vn/Uploaded/2014/Pictures201212/BuiDung/carot500.jpg', tags: ['clean', 'vegan'] },
            { id: 'v4', name: 'Rau củ xào ít dầu (200g)', info: '110 kcal | 4g P', price: 0, img: 'https://cdn.hstatic.net/files/200000700229/article/rau-cu-xao-chay-thumb_9d7f7f3844ec4e98a773bc398a78ac46.jpg', tags: ['balanced'] },
            { id: 'v5', name: 'Đậu que + nấm (200g)', info: '90 kcal | 5g P', price: 0, img: 'https://bizweb.dktcdn.net/100/524/612/files/ban-sao-cua-chay-ngon-15.jpg?v=1745821249412', tags: ['clean', 'vegan'] }
        ]
    },
    'extra': {
        title: "4. Món phụ (Tùy chọn)", // Sửa thành Tùy chọn
        items: [
            { id: 'e1', name: 'Kimchi (80g)', info: '20 kcal | 1g P', price: 5000, img: 'https://cdn2.fptshop.com.vn/unsafe/1920x0/filters:format(webp):quality(75)/2023_11_3_638346373170840215_cach-lam-kim-chi.jpg', tags: ['low-carb', 'high-pro'] },
            { id: 'e2', name: 'Súp miso (250ml)', info: '40 kcal | 3g P', price: 5000, img: 'https://upload.wikimedia.org/wikipedia/commons/e/e8/Miso_Soup_001.jpg', tags: ['low-carb', 'balanced'] }
        ]
    },
    'dessert': {
        title: "5. Tráng miệng (Tùy chọn)", // Sửa thành Tùy chọn
        items: [
            { id: 'd1', name: 'Sữa chua không đường', info: '60 kcal | 5g P', price: 5000, img: 'https://cdn2.fptshop.com.vn/unsafe/1920x0/filters:format(webp):quality(75)/2023_12_12_638380154814164105_cach-lam-sua-chua-khong-duong-deo-min-cuc-ky-don-gian-tai-nha-100-thanh-cong.jpg', tags: ['vegan', 'clean'] },
            { id: 'd2', name: 'Trái cây theo mùa', info: '80 kcal | 1g P', price: 10000, img: 'https://cdn2.fptshop.com.vn/unsafe/800x0/mua_nay_co_qua_gi_08_0592cc739c.jpg', tags: ['clean', 'fresh'] }
        ]
    }
};

// ==========================================
// 2. STATE & INIT
// ==========================================

let currentOrder = {
    goal: null, 
    traySize: null,
    purchasePlan: 'one_time', 
    selections: {} 
};

document.addEventListener('DOMContentLoaded', () => {
    renderGoals();
    renderPlanSelection(); 
});

// ==========================================
// 3. LOGIC XỬ LÝ
// ==========================================

function renderGoals() {
    const container = document.getElementById('goal-options-container');
    if(!container) return;
    container.innerHTML = '';
    goalsConfig.forEach(g => {
        const div = document.createElement('div');
        div.className = 'goal-card';
        div.onclick = () => selectGoal(g.id, div);
        div.innerHTML = `<div class="goal-icon">${g.icon}</div><div class="goal-info"><h4>${g.name}</h4><span>${g.desc}</span></div>`;
        container.appendChild(div);
    });
}

function selectGoal(goalId, domElement) {
    currentOrder.goal = goalsConfig.find(g => g.id === goalId);
    document.querySelectorAll('.goal-card').forEach(el => el.classList.remove('selected'));
    domElement.classList.add('selected');
}

function switchStep(stepNumber) {
    document.querySelectorAll('.step-content').forEach(el => el.classList.add('hidden'));
    document.getElementById(`step-${stepNumber}`).classList.remove('hidden');
    document.querySelectorAll('.progress-step').forEach((el, index) => {
        if (index < stepNumber) el.classList.add('active');
        else el.classList.remove('active');
    });
    window.scrollTo(0, 0);
}
function prevStep(step) { switchStep(step); }

function selectTray(size) {
    if (!currentOrder.goal) {
        showModal('Chưa chọn mục tiêu!', 'Vui lòng chọn <b>Mục tiêu dinh dưỡng</b> trước.');
        document.getElementById('step-1').scrollIntoView({ behavior: 'smooth' });
        return;
    }
    currentOrder.traySize = size;
    currentOrder.selections = {}; 
    document.getElementById('selected-tray-name').innerText = trayConfig[size].name;
    
    renderComboSuggestions();
    renderFoodSelection(size);
    updateLiveTotal();
    switchStep(2);
}

function renderComboSuggestions() {
    const container = document.getElementById('combo-suggestions-container');
    if(!container) return;
    container.innerHTML = '';
    const title = document.createElement('h3');
    title.className = 'combo-section-title';
    title.innerText = `💡 Gợi ý Combo: ${currentOrder.goal.name}`;
    container.appendChild(title);
    const grid = document.createElement('div');
    grid.className = 'combo-grid';

    combosConfig.forEach(combo => {
        const div = document.createElement('div');
        div.className = 'combo-card';
        if (currentOrder.goal && combo.goalId === currentOrder.goal.id) {
            div.classList.add('recommended-combo');
            div.innerHTML += `<div class="best-match-badge">🎯 Khuyên dùng</div>`;
        }
        div.onclick = () => applyCombo(combo);
        div.innerHTML += `
            <div class="combo-header"><h4>${combo.name}</h4><span class="combo-cal" style="font-size:0.75rem">${combo.calories}</span></div>
            <p class="combo-desc">${combo.desc}</p>
            <button class="btn-apply-combo">Chọn Combo</button>
        `;
        grid.appendChild(div);
    });
    container.appendChild(grid);
}

function applyCombo(combo) {
    currentOrder.selections = {}; 
    const currentTraySlots = trayConfig[currentOrder.traySize].slots;
    combo.items.forEach(itemId => {
        let foundSlot = null, foundItem = null;
        for (const [slotKey, categoryData] of Object.entries(foodDatabase)) {
            const item = categoryData.items.find(i => i.id === itemId);
            if (item) { foundSlot = slotKey; foundItem = item; break; }
        }
        if (foundSlot && foundItem && currentTraySlots.includes(foundSlot)) {
            currentOrder.selections[foundSlot] = { id: foundItem.id, name: foundItem.name, price: foundItem.price || 0, extras: [] };
        }
    });
    renderFoodSelection(currentOrder.traySize);
    updateLiveTotal();
    document.getElementById('food-selection-container').scrollIntoView({ behavior: 'smooth' });
}

function renderFoodSelection(size) {
    const container = document.getElementById('food-selection-container');
    if(!container) return;
    container.innerHTML = ''; 
    const requiredSlots = trayConfig[size].slots;
    const recommendedTags = currentOrder.goal ? currentOrder.goal.recommendTags : [];

    requiredSlots.forEach(slotKey => {
        const categoryData = foodDatabase[slotKey];
        if(!categoryData) return;
        const section = document.createElement('div');
        section.innerHTML = `<h3 class="food-category-title">${categoryData.title}</h3>`;
        const grid = document.createElement('div');
        grid.className = 'food-grid';

        categoryData.items.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'food-item';
            
            if (currentOrder.selections[slotKey]?.id === item.id) itemDiv.classList.add('selected');
            if (item.tags && item.tags.some(tag => recommendedTags.includes(tag))) {
                itemDiv.classList.add('recommended-item');
                itemDiv.innerHTML += `<div class="recommend-badge">👍 Phù hợp</div>`;
            }
            
            let priceLabel = item.price > 0 ? `<span class="base-price badge-price">+${item.price.toLocaleString()}đ</span>` : ``; 
            
            let extrasHTML = '';
            if (item.id.includes('c')) { 
                 extrasHTML = `<div class="extras-container hidden-extras"><label class="extra-option" onclick="event.stopPropagation()"><div class="extra-left"><input type="checkbox" onchange="updateExtras('${slotKey}', '${item.id}', 'ex_more', 'Thêm cơm', 5000, this)"><span>+ Thêm nhiều (+5k)</span></div></label></div>`;
            }

            itemDiv.onclick = () => selectFoodItem(slotKey, item.id, item.name, item.price, itemDiv);
            itemDiv.innerHTML += `
                <img src="${item.img}" alt="${item.name}">
                <div class="food-info-container"><div class="food-head-row"><p class="food-name">${item.name}</p>${priceLabel}</div><p class="food-nutri">${item.info}</p></div>
                ${extrasHTML}
            `;
            grid.appendChild(itemDiv);
        });
        section.appendChild(grid);
        container.appendChild(section);
    });
}

function selectFoodItem(slot, itemId, itemName, itemPrice, domElement) {
    // Nếu click vào món đã chọn -> Bỏ chọn (Deselect)
    // Tuy nhiên với các món chính, thường là đổi món. 
    // Logic: Nếu click vào món đang chọn -> giữ nguyên hoặc bỏ chọn. Ở đây ta giữ logic "Đổi món"
    
    currentOrder.selections[slot] = { id: itemId, name: itemName, price: itemPrice || 0, extras: [] };
    const siblings = domElement.parentElement.querySelectorAll('.food-item');
    siblings.forEach(el => { el.classList.remove('selected'); const eb = el.querySelector('.extras-container'); if(eb) eb.classList.add('hidden-extras'); });
    domElement.classList.add('selected');
    const currentExtraBox = domElement.querySelector('.extras-container');
    if (currentExtraBox) { currentExtraBox.classList.remove('hidden-extras'); currentExtraBox.querySelectorAll('input').forEach(i => i.checked = false); }
    updateLiveTotal();
}

function updateExtras(slot, itemId, extraId, extraName, extraPrice, checkbox) {
    const currentSelection = currentOrder.selections[slot];
    if (!currentSelection || currentSelection.id !== itemId) { alert("Chọn món trước!"); checkbox.checked = !checkbox.checked; return; }
    if (checkbox.checked) currentSelection.extras.push({ id: extraId, name: extraName, price: extraPrice });
    else currentSelection.extras = currentSelection.extras.filter(e => e.id !== extraId);
    updateLiveTotal();
}

function updateLiveTotal() {
    if (!currentOrder.traySize) return;
    let total = trayConfig[currentOrder.traySize].price;
    const selections = currentOrder.selections;
    for (const slot in selections) {
        const item = selections[slot];
        if (item) { total += (item.price || 0); if(item.extras) item.extras.forEach(ex => total += ex.price); }
    }
    const totalEl = document.getElementById('live-total-price');
    if (totalEl) { totalEl.innerText = total.toLocaleString() + 'đ'; totalEl.style.transform = "scale(1.2)"; setTimeout(() => totalEl.style.transform = "scale(1)", 200); }
}

// --- LOGIC VALIDATE MỚI (Cho phép bỏ qua Optional) ---
function validateStep2() {
    const requiredSlots = trayConfig[currentOrder.traySize].slots;
    const missing = [];
    
    // DANH SÁCH BẮT BUỘC (Chỉ 3 nhóm chính)
    const mandatorySlots = ['carb', 'protein', 'veg'];

    requiredSlots.forEach(slot => {
        // Chỉ kiểm tra nếu slot nằm trong nhóm bắt buộc
        if (mandatorySlots.includes(slot) && !currentOrder.selections[slot]) {
            let slotName = foodDatabase[slot] ? foodDatabase[slot].title : slot;
            missing.push(slotName);
        }
    });

    if (missing.length > 0) {
        showModal('Chưa chọn đủ món chính!', `Vui lòng chọn thêm: <br><b>${missing.join('<br>')}</b>`);
    } else {
        renderOrderSummary(); 
        switchStep(3);
    }
}

function renderPlanSelection() {
    const container = document.getElementById('plan-selection-container');
    if(!container) return;
    container.innerHTML = '';
    
    purchasePlans.forEach(plan => {
        const div = document.createElement('div');
        div.className = `plan-card ${plan.id === currentOrder.purchasePlan ? 'selected' : ''}`;
        
        const tagHTML = plan.tag ? `<div class="plan-tag">${plan.tag}</div>` : '';
        
        div.onclick = () => selectPurchasePlan(plan.id, div);
        div.innerHTML = `
            ${tagHTML}
            <div class="plan-info">
                <h4>${plan.name}</h4>
                <span>${plan.desc}</span>
            </div>
            <div class="radio-indicator"></div>
        `;
        container.appendChild(div);
    });
}

function selectPurchasePlan(planId, domElement) {
    currentOrder.purchasePlan = planId;
    document.querySelectorAll('.plan-card').forEach(el => el.classList.remove('selected'));
    domElement.classList.add('selected');
    renderOrderSummary();
}

function renderOrderSummary() {
    const list = document.getElementById('summary-list');
    const priceEl = document.getElementById('final-price');
    list.innerHTML = '';
    
    const trayInfo = trayConfig[currentOrder.traySize];
    let singleMealPrice = trayInfo.price;

    list.innerHTML += `<li class="summary-item highlight-goal"><span>Mục tiêu: <strong>${currentOrder.goal.name}</strong></span><span>${currentOrder.goal.icon}</span></li>`;
    
    let mealHtml = `<li class="summary-item main-tray"><span>Khay ${trayInfo.name}</span><span>${trayInfo.price.toLocaleString()}đ</span></li>`;
    const slots = trayInfo.slots;
    slots.forEach(slot => {
        const item = currentOrder.selections[slot];
        if(item) {
            let itemPriceText = item.price > 0 ? `<span>+${item.price.toLocaleString()}đ</span>` : '';
            if (item.price > 0) singleMealPrice += item.price;
            mealHtml += `<li class="summary-item"><span>- ${item.name}</span>${itemPriceText}</li>`;
            if (item.extras) item.extras.forEach(ex => { singleMealPrice += ex.price; mealHtml += `<li class="summary-item extra-item"><span>+ ${ex.name}</span><span>${ex.price.toLocaleString()}đ</span></li>`; });
        }
    });
    list.innerHTML += mealHtml;

    const selectedPlan = purchasePlans.find(p => p.id === currentOrder.purchasePlan);
    const totalMeals = selectedPlan.quantity;
    const discountRate = selectedPlan.discount; 

    const subTotal = singleMealPrice * totalMeals; 
    const discountAmount = subTotal * discountRate; 
    const finalTotal = subTotal - discountAmount;   

    let discountHTML = '';
    if (discountRate > 0) {
        discountHTML = `
            <li class="summary-item plan-summary" style="color: #ff6b6b">
                <span><strong>Tiết kiệm (${discountRate * 100}%):</strong></span>
                <span>-${discountAmount.toLocaleString()}đ</span>
            </li>
        `;
    }

    list.innerHTML += `
        <li class="summary-item plan-summary">
            <span><strong>Đơn giá 1 bữa:</strong></span>
            <span>${singleMealPrice.toLocaleString()}đ</span>
        </li>
        <li class="summary-item highlight-plan">
            <span><strong>Gói chọn:</strong> ${selectedPlan.name}</span>
            <span>x${totalMeals} bữa</span>
        </li>
        <li class="summary-item">
            <span>Thành tiền:</span>
            <span><del>${subTotal.toLocaleString()}đ</del></span>
        </li>
        ${discountHTML}
    `;

    priceEl.innerText = finalTotal.toLocaleString() + 'đ';
}

function validateStep3() {
    const name = document.getElementById('cus-name').value;
    const phone = document.getElementById('cus-phone').value;
    const address = document.getElementById('cus-address').value;
    if (!name || !phone || !address) { showModal('Thiếu thông tin', 'Vui lòng điền đầy đủ Tên, SĐT, Địa chỉ.'); return; }
    document.getElementById('success-goal-name').innerText = currentOrder.goal.name;
    switchStep(4);
}

function resetApp() {
    currentOrder = { goal: null, traySize: null, purchasePlan: 'one_time', selections: {} };
    document.getElementById('cus-name').value = '';
    document.getElementById('cus-phone').value = '';
    document.getElementById('cus-address').value = '';
    document.getElementById('cus-note').value = '';
    document.getElementById('food-selection-container').innerHTML = '';
    document.getElementById('summary-list').innerHTML = '';
    document.getElementById('combo-suggestions-container').innerHTML = '';
    document.getElementById('final-price').innerText = '0đ';
    document.getElementById('live-total-price').innerText = '0đ';
    document.querySelectorAll('.goal-card').forEach(el => el.classList.remove('selected'));
    renderPlanSelection();
    switchStep(1);
}

function showModal(title, message) {
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-message').innerHTML = message;
    document.getElementById('custom-modal').classList.remove('hidden');
}
function closeModal() { document.getElementById('custom-modal').classList.add('hidden'); }