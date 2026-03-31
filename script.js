const cardData = [
    { id: 1, rarity: "SSR", name: "闇黑龍", img: "img/ssr_1.jpg", chance: 1, className: "ssr" },
    { id: 2, rarity: "SSR", name: "光之守護者", img: "img/ssr_2.jpg", chance: 1, className: "ssr" },
    { id: 3, rarity: "SR", name: "闇影刺客", img: "img/sr_1.jpg", chance: 7, className: "sr" },
    { id: 4, rarity: "SR", name: "銀翼弓箭手", img: "img/sr_2.jpg", chance: 8, className: "sr" },
    { id: 5, rarity: "R", name: "森林守衛", img: "img/r_1.jpg", chance: 16, className: "r" },
    { id: 6, rarity: "R", name: "烈焰法師", img: "img/r_2.jpg", chance: 17, className: "r" },
    { id: 7, rarity: "N", name: "史萊姆", img: "img/n_1.jpg", chance: 25, className: "n" },
    { id: 8, rarity: "N", name: "哥布林", img: "img/n_2.jpg", chance: 25, className: "n" }
];

// Step 0: 定義玩家的背包
// 1. 先去瀏覽器的「小倉庫」(localStorage) 看看有沒有存過牌組
let savedData = localStorage.getItem("myDeck");

// 2. 如果有舊資料(savedData)，就把它轉回陣列；如果沒有，就給一個空盒子 []
let inventory = savedData ? JSON.parse(savedData) : [];

// 3. 網頁一打開，立刻把盒子裡的卡片顯示出來
window.onload = function() {
    if (typeof updateInventoryUI === "function") {
        updateInventoryUI(); 
    }
};

const btn = document.getElementById('draw-btn');
const container = document.getElementById('result-container');
const inventoryDisplay = document.getElementById('inventory-display');

btn.addEventListener('click', () => {
    // 1. 抽卡邏輯
    const randomNum = Math.floor(Math.random() * 100) + 1;
    let currentSum = 0;
    let selectedCard = null;

    for (let card of cardData) {
        currentSum += card.chance;
        if (randomNum <= currentSum) {
            selectedCard = card;
            break;
        }
    }

    // 2. 顯示目前的抽卡結果 (大卡片)
    container.innerHTML = `
        <div class="card ${selectedCard.className}">
            <img src="${selectedCard.img}" alt="${selectedCard.name}">
            <div class="card-name">${selectedCard.name}</div>
            <div class="rarity-tag">${selectedCard.rarity}</div>
        </div>
    `;


    // Step 1: 將抽到的卡片物件存入陣列 (Push)
inventory.push(selectedCard);

// --- 在這裡新增下面這行存檔動作 ---
localStorage.setItem("myDeck", JSON.stringify(inventory)); 
// --------------------------------


    // Step 2 & 3: 渲染背包內容
    updateInventoryUI();
});

// Step 3: 渲染背包內容的函數 (Render)
function updateInventoryUI() {
    inventoryDisplay.innerHTML = ""; // 先清空，才不會重複出現舊的
    
    inventory.forEach((item) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = `inventory-item ${item.className}`;
        
        itemDiv.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="mini-name">${item.name}</div>
        `;
        
        inventoryDisplay.appendChild(itemDiv);
    });
}
// 【清空功能】建議放在檔案最後面
function clearDeck() {
    // 彈出確認視窗，防止手滑按錯
    if (confirm("確定要刪除所有收藏嗎？這動作無法復原喔！")) {
        
        // 1. 刪除瀏覽器小倉庫裡的資料
        localStorage.removeItem("myDeck"); 
        
        // 2. 把目前的陣列清空
        inventory = []; 
        
        // 3. 重新渲染畫面（因為陣列空了，畫面也會變空）
        updateInventoryUI(); 
        
        alert("已成功清空牌組！");
    }
}