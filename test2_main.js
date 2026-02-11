const nftData = [
  { id: 1, name: "Chaos Vellum Helmet", rarity: "rare", price: 33000, listed: true, stock: 2, owner: "market" },
  { id: 2, name: "Kaiserium", rarity: "unique", price: 15000, listed: true, stock: 3, owner: "market" },
  { id: 3, name: "Berserked", rarity: "epic", price: 1600000, listed: true, stock: 5, owner: "market" },
  { id: 4, name: "Magic Eyepatch", rarity: "epic", price: 1800000, listed: true, stock: 1, owner: "market" },
  { id: 5, name: "Guardian Angel Ring", rarity: "legendary", price: 17000, listed: true, stock: 4, owner: "market" },
  { id: 6, name: "Absolab Blast Knuck", rarity: "rare", price: 1600000, listed: true, stock: 5, owner: "market" },
  { id: 7, name: "Aqua Eye", rarity: "unique", price: 1800000, listed: true, stock: 1, owner: "market" },
  { id: 8, name: "Twilight Face", rarity: "unique", price: 17000, listed: true, stock: 4, owner: "market" },
  { id: 9, name: "Lucid's Belt", rarity: "epic", price: 7799999, listed: true, stock: 2, owner: "market" }
];
 const items = nftData.map(p => new Item(p));
    function Item({id,name,rarity,price,listed,stock,owner}){
        this.id=id;
        this.name=name;
        this.rarity=rarity;
        this.price=price;
        this.listed=listed;
        this.stock=stock
        this.owner=owner
        this.userInventory = 0
    }

/* --------------------Câu 1 Constructor & Prototype --------------------------- */
Item.prototype.isAvalible = function() {
    return this.stock > 0 && this.listed == true;
};

Item.prototype.getDisplayInfo = function() {
    // Trả về chuỗi thông tin tổng hợp
    return `<div class="product-item " draggable="true" data-id="${this.id}">
        <strong class="${this.rarity}">${this.name}#${this.id}</strong> <br>Giá: ${this.price} | Tồn: ${this.stock}
        <button class="btn-buy" data-id="${this.id}">Buy</button>
        </div>`;
};





/* --------------------Câu 2 Render Marketplace--------------------------- */
const nftContainer = document.getElementById('marketList')
function renderMarket(dataToRender = items) {
    // 1. Luôn lọc lấy những thứ "Available" trước khi in ra
    const filtered = dataToRender.filter(p => p.isAvalible());
    // 2. Đổ vào HTML
    nftContainer.innerHTML = filtered.map(p => p.getDisplayInfo()).join('');
}

// Gọi lần đầu để hiện danh sách khi mở trang
renderMarket();

/* --------------------Câu 3 Filter--------------------------- */
const rarityFilter = document.getElementById('rarityFilter');
Item.prototype.nftRarity = function(selectedRarity) {
    // Nếu chọn "all" thì luôn đúng, nếu không thì so sánh giá trị
    if (selectedRarity === "all") return true;
    return this.rarity === selectedRarity; 
};
rarityFilter.addEventListener('change', function() {
    // Lấy giá trị của option vừa chọn
    const selectedValue = this.value; 
    const otpValue = items.filter(p => p.nftRarity(selectedValue));
    // CHỈ CẦN GỌI HÀM NÀY: Nó sẽ tự động lọc tiếp isAvalible và in ra
    renderMarket(otpValue); 
});

/* --------------------Câu 4 Buy Logic --------------------------- */
const container = document.getElementById('marketList');
container.addEventListener('click', function(e) {
if (e.target.classList.contains('btn-buy')) {
        // BƯỚC 1: Lấy ID từ data-id của chính cái nút (hoặc cha của nó)
        const id = Number(e.target.dataset.id);
        // BƯỚC 2: Từ id trên của nút mua truy ra cái ID sản phẩm trong cái items được map từ đầu
        const product = items.find(p => p.id === id)
        if (product.stock > 0) {
            // 1. Cập nhật DATA (quan trọng để lọc sau này ko sai)
            product.stock -= 1;
            product.owner = "User";
            product.userInventory += 1;
            // 2 KIỂM TRA: Nếu sau khi trừ mà hết hàng hoặc bị gỡ niêm yết
            if (product.stock === 0) {
                product.listed = false;
            }
            // 3. TỰ ĐỘNG CẬP NHẬT: Gọi hàm render là xong!
            renderMarket();
            renderInventory();
            renderTotal()
        }
    }
});
/* ------------------------Câu 5 Inventory Render---------------------- */
Item.prototype.inInventory = function() {
    return this.owner == "User";
};
Item.prototype.getDisplayInventory = function() {
    // Trả về chuỗi thông tin tổng hợp
    return `<div class="product-item " draggable="true" data-id="${this.id}">
        <strong class="${this.rarity}">${this.name}#${this.id}</strong> | Giá: ${this.price}
        </div>`;
};

const inventoryContainer = document.getElementById('inventoryList');
function renderInventory(dataToRender = items) {
    const filterOwner = dataToRender.filter(p => p.inInventory());
    inventoryContainer.innerHTML = filterOwner.map(p => p.getDisplayInventory()).join('');
}
/* ------------------------Câu 5 Tính tổng inventory---------------------- */
const totalValue = document.getElementById('inventoryValue');
totalValue.innerHTML = `Tổng giá trị kho: 0 VND `
    function renderTotal(dataToRender = items){
        const totalOwner = dataToRender.filter(p => p.inInventory());
        const total = totalOwner.reduce(
            (sum, p) => sum + p.price*p.userInventory,
            0
        );
        const formattedTotal = total.toLocaleString('vi-VN');
        totalValue.innerHTML = `Tổng giá trị kho: ${formattedTotal} VND `
    }
/* -------------------- Câu 6: Drag & Drop Logic --------------------------- */
// 1. Hàm dùng chung để lấy ID khi bắt đầu kéo
function handleDragStart(e) {
    const productCard = e.target.closest('.product-item');
    if (productCard) {
        e.dataTransfer.setData("text/plain", productCard.dataset.id);
        productCard.style.opacity = "0.5";
    }
}

// 2. Hàm dùng chung để reset độ mờ khi buông chuột
function handleDragEnd(e) {
    const productCard = e.target.closest('.product-item');
    if (productCard) productCard.style.opacity = "1";
}

// 3. Đăng ký sự kiện Kéo cho cả 2 vùng
[nftContainer, inventoryContainer].forEach(zone => {
    zone.addEventListener('dragstart', handleDragStart);
    zone.addEventListener('dragend', handleDragEnd);
    zone.addEventListener('dragover', (e) => e.preventDefault()); // Cho phép thả vào
});

// 4. Xử lý khi THẢ vào Inventory (Mua hàng)
inventoryContainer.addEventListener('drop', (e) => {
    e.preventDefault();
    const id = Number(e.dataTransfer.getData("text/plain"));
    const product = items.find(p => p.id === id);

    if (product && product.owner !== "User" && product.isAvalible()) {
        product.owner = "User";
        product.userInventory += product.stock; // Lấy hết kho
        product.stock = 0;
        product.listed = false;
        updateAll();
    }
});

// 5. Xử lý khi THẢ vào Market (Trả hàng/Bán lại)
nftContainer.addEventListener('drop', (e) => {
    e.preventDefault();
    const id = Number(e.dataTransfer.getData("text/plain"));
    const product = items.find(p => p.id === id);

    if (product && product.owner === "User") {
        product.owner = "market";
        product.stock = product.userInventory; // Trả lại kho
        product.userInventory = 0;
        product.listed = true;
        updateAll();
    }
});

// 6. Hàm hỗ trợ cập nhật nhanh giao diện
function updateAll() {
    renderMarket();
    renderInventory();
    renderTotal();
}

/* -------------------- Câu 7: Thêm SP --------------------------- */
const btnAdd = document.getElementById('btnAdd');
const formAdd = document.getElementById('addNFT');

const inputName = document.getElementById('name'); 
const inputPrice = document.getElementById('price'); 
// Sửa ID ở đây cho khớp với HTML
const inputRarity = document.getElementById('selectRarity'); 
const inputStock = document.getElementById('stock');
btnAdd.addEventListener('click', function(e){ 
    e.preventDefault(); 
    const maxId = items.length > 0 ? Math.max(...items.map(p => p.id)) : 0;
    const nextId = maxId + 1;
    const name = inputName.value; 
    const price = Number(inputPrice.value); 
    const rarity = inputRarity.value; 
    const stock = Number(inputStock.value);
    if (name.trim() !== "" && !isNaN(price) && !isNaN(stock)) { 
        const newProductData = { 
            id: nextId, 
            name: name, 
            price: price, 
            rarity: rarity, 
            stock: stock,
            listed: true,     // Phải có cái này thì isAvalible() mới true
            owner: "market"   // Để phân biệt với hàng của User
        };
        // BƯỚC 2: Quan trọng nhất - Biến nó thành đối tượng của class Item 
        const newItem = new Item(newProductData);

        // BƯỚC 3: Push vào mảng 'items' (mảng mà hàm render đang dùng)
        items.push(newItem);
        
        // BƯỚC 4: Cập nhật giao diện
        renderMarket(); 

        // Reset form
        inputName.value = "";
        inputPrice.value = ""; 
        inputStock.value = "";

    }
});
/* -------------------- Câu 8: Search --------------------------- */
const searchInput= document.getElementById('searchInput');
const btnSearch= document.getElementById('btnSearch');
searchInput.addEventListener("input", function(){
    const keyword = this.value.toLowerCase();// Nên dùng để tránh lỗi viết hoa
    if (keyword === "") {
        renderMarket();
        return;
    }
    const filtered = items.filter(p =>
    p.name.toLowerCase().includes(keyword)
    );// starsWith(ThamSoSearch) để xem tham số mình nhâp vào có phải là chữ đầu của cụm nào đó k
    // Render lại chợ theo cái hằng filter đã lọc
    renderMarket(filtered);
})
// searchInput.addEventListener("keydown", function(e){
//     if(e.key === "Enter"){
//         const keyword = this.value.toLowerCase();
//         const filtered = items.filter(p =>
//             p.name.toLowerCase().includes(keyword)
//         );// includes(ThamSoSearch) là xem chuối name nào tông tại tham số keyword
//         renderMarket(filtered);
//     }
// })