// ============================================
//  1. CNY Effect: ฝนอั่งเปาและเหรียญ
// ============================================
const fallingContainer = document.getElementById('fallingContainer');
const cnySymbols = ['🧧', '💰', '✨', '🏮'];

for(let i=0; i<30; i++){
    let p = document.createElement('div');
    p.className = 'falling-item';
    p.innerText = cnySymbols[Math.floor(Math.random() * cnySymbols.length)];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.top = (Math.random() * -100) + 'vh';
    p.style.fontSize = (Math.random() * 20 + 20) + 'px';
    p.style.animationDuration = (Math.random() * 5 + 5) + 's';
    p.style.animationDelay = (Math.random() * 5) + 's';
    if(fallingContainer) fallingContainer.appendChild(p);
}

// ============================================
//  2. CONFIG & LOGIC
// ============================================

const itemDetails = {
    "คูปอง10%(เฉพาะเครื่องดื่ม)":        { weight: 50, img: "https://img2.pic.in.th/pic/Voucher-Coupon_0.png" },
    "คูปอง20%(เฉพาะเครื่องดื่ม)":        { weight: 50, img: "https://img2.pic.in.th/pic/Voucher-Coupon2_0.png" },
    "ห้องLiveฟรี1ชม.":  { weight: 50, img: "https://img5.pic.in.th/file/secure-sv1/Voucher-Coupon4_0.png" },
    "ห้องประชุมฟรี2ชม.": { weight: 50, img: "https://img5.pic.in.th/file/secure-sv1/Voucher-Coupon3_0.png" },
    "เสื้อสุชาดา":        { weight: 150, img: "https://img2.pic.in.th/pic/Gemini_Generated_Image_3a927c3a927c3a92.png" },
    "กาน้ำร้อน":         { weight: 150, img: "" }, 
    "ตุ๊กตา":            { weight: 150, img: "" },
    "ผ้าทำความสะอาด":    { weight: 230, img: "" },
    "กระทะปิ้งย่าง":      { weight: 150, img: "" },
    "กล่องอเนกประสงค์":  { weight: 150, img: "" },
    "ปากกา":           { weight: 50, img: "https://img5.pic.in.th/file/secure-sv1/S__113787037f3f9b410336953c.jpg" },
    "แก้วน้ำเงิน":       { weight: 150, img: "https://img2.pic.in.th/pic/S__11378701_07862987e98818740.jpg" },
    "นาฬิกาดิจิทัล":     { weight: 150, img: "https://img2.pic.in.th/pic/S__11378699_02a321ddd0fe56def.jpg" },
    "กระเป๋า":           { weight: 150, img: "https://img5.pic.in.th/file/secure-sv1/S__11378700_0.jpg" },
    "สมุด":             { weight: 150, img: "https://img2.pic.in.th/pic/S__11378698_0.jpg" },
    "แก้วดำ":           { weight: 100, img: "https://img2.pic.in.th/pic/S__11378701_07862987e98818740.jpg" },
    "แก้วขาว":           { weight: 150, img: "https://img2.pic.in.th/pic/S__11378701_07862987e98818740.jpg" },
    "ขวดน้ำตาล":         { weight: 150, img: "" },
};

const configDay1 = [
    { label: "เสื้อสุชาดา", count: 2 },       
    { label: "ผ้าขนหนู", count: 5 },        
    { label: "กล่องอเนกประสงค์", count: 1 }, 
    { label: "ตุ๊กตา", count: 1 },          
    { label: "กาน้ำร้อน", count: 2 },       
    { label: "กระทะปิ้งย่าง", count: 1 },    
    { label: "ปากกา", count: 15 },
    { label: "สมุด", count: 5 },
    { label: "นาฬิกาดิจิทัล", count: 2 },
    { label: "กระเป๋า", count: 3 },
    { label: "แก้วดำ", count: 1 },      
    { label: "คูปอง10%(เฉพาะเครื่องดื่ม)", count: 60 },
    { label: "คูปอง20%(เฉพาะเครื่องดื่ม)", count: 60 },
    { label: "ห้องLiveฟรี1ชม.", count: 59 },
    { label: "ห้องประชุมฟรี2ชม.", count: 59 }
];

const configDay2 = [
    { label: "เสื้อสุชาดา", count: 3 },       
    { label: "ผ้าทำความสะอาด", count: 5 },        
    { label: "กล่องอเนกประสงค์", count: 2 }, 
    { label: "ตุ๊กตา", count: 2 },          
    { label: "กาน้ำร้อน", count: 1 },       
    { label: "กระทะปิ้งย่าง", count: 1 },    
    { label: "ปากกา", count: 29 },
    { label: "สมุด", count: 5 },
    { label: "นาฬิกาดิจิทัล", count: 1 },
    { label: "กระเป๋า", count: 1 },
    { label: "แก้วน้ำเงิน", count: 1 }, 
    { label: "แก้วขาว", count: 1 },     
    { label: "คูปอง10%(เฉพาะเครื่องดื่ม)", count: 40 },
    { label: "คูปอง20%(เฉพาะเครื่องดื่ม)", count: 40 },
    { label: "ห้องLiveฟรี1ชม.", count: 41 },
    { label: "ห้องประชุมฟรี2ชม.", count: 41 },
    { label: "ขวดน้ำตาล", count: 3 },
]; 

const configDay3 = [
    { label: "คูปอง10%(เฉพาะเครื่องดื่ม)", count: 999, forceWeight: 40 }, 
    { label: "คูปอง20%(เฉพาะเครื่องดื่ม)", count: 999, forceWeight: 30 }, 
    { label: "ห้องประชุมฟรี2ชม.", count: 999, forceWeight: 20 },        
    { label: "ห้องLiveฟรี1ชม.", count: 999, forceWeight: 10 },          
];

let prizes = [];

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function initSystem() {
    loadHistory();
    let savedPool = localStorage.getItem("currentPrizePool");
    let savedDay = localStorage.getItem("currentDayMode");
    let loadedSuccessfully = false;

    if (savedPool) {
        try {
            let poolNames = JSON.parse(savedPool);
            reconstructPrizesFromPoolNames(poolNames);
            if (prizes.length > 0) {
                loadedSuccessfully = true;
                if (savedDay) {
                    let txt = (savedDay === 'day1') ? "Day 1" : (savedDay === 'day2' ? "Day 2" : "Day 3");
                    document.getElementById("currentDayDisplay").innerText = txt;
                }
            }
        } catch (e) { console.log("Save corrupted"); }
    }

    if (!loadedSuccessfully) {
        let config = configDay1;
        prizes = config.map(item => {
            let detail = itemDetails[item.label] || { weight: 50, img: "" };
            return {
                label: item.label,
                count: item.count,
                weight: detail.weight,
                imgUrl: detail.img,
                removable: true
            };
        });
        shuffleArray(prizes);
        saveCurrentPoolState();
        localStorage.setItem("currentDayMode", 'day1');
        document.getElementById("currentDayDisplay").innerText = "Day 1";
    }
    drawWheel();
}

function reconstructPrizesFromPoolNames(poolNames) {
    let counts = {};
    poolNames.forEach(name => { counts[name] = (counts[name] || 0) + 1; });
    prizes = [];
    for (const [label, count] of Object.entries(counts)) {
        if (itemDetails[label]) {
            prizes.push({
                label: label,
                count: count,
                weight: itemDetails[label].weight,
                imgUrl: itemDetails[label].img,
                removable: true
            });
        }
    }
    shuffleArray(prizes);
}

function adminSetDay(day) {
    let dayLabel = "";
    let config = [];
    if (day === 'day1') { dayLabel = "Day 1 (275 ชิ้น)"; config = configDay1; }
    else if (day === 'day2') { dayLabel = "Day 2 (200 ชิ้น)"; config = configDay2; }
    else { dayLabel = "Day 3 (Unlimited)"; config = configDay3; }

    const confirmed = confirm(`⚠️ ต้องการเปลี่ยนเป็น "${dayLabel}" ใช่หรือไม่?\n(ของรางวัลจะถูกรีเซ็ต แต่ประวัติยังอยู่)`);
    if (!confirmed) return;
    
    prizes = config.map(item => {
        let detail = itemDetails[item.label] || { weight: 50, img: "" };
        return {
            label: item.label,
            count: item.count,
            weight: item.forceWeight || detail.weight,
            imgUrl: detail.img,
            removable: true
        };
    });
    shuffleArray(prizes);
    saveCurrentPoolState();
    localStorage.setItem("currentDayMode", day);
    
    let displayTxt = (day === 'day1') ? "Day 1" : (day === 'day2' ? "Day 2" : "Day 3");
    document.getElementById("currentDayDisplay").innerText = displayTxt;
    
    alert(`เปลี่ยนเป็น ${dayLabel} เรียบร้อย!`);
    drawWheel();
}

function saveCurrentPoolState() {
    let poolList = [];
    prizes.forEach(p => { for(let i=0; i<p.count; i++) poolList.push(p.label); });
    localStorage.setItem("currentPrizePool", JSON.stringify(poolList));
}

// ============================================
//  4. WHEEL
// ============================================

const cnyColors = ["#d42426", "#f8b229", "#ffffff", "#d42426", "#f8b229"];
let currentRotation = 0;
let isSpinning = false;

function drawWheel() {
    const canvas = document.getElementById("wheelCanvas");
    const ctx = canvas.getContext("2d");
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = canvas.width / 2;
    const total = prizes.length;

    if (total === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        document.getElementById("spinBtn").disabled = true;
        document.getElementById("spinBtn").textContent = "ของหมด!";
        return; 
    } else {
        document.getElementById("spinBtn").disabled = false;
        document.getElementById("spinBtn").textContent = "หมุนรับโชค!";
    }

    const arc = (2 * Math.PI) / total;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    prizes.forEach((p, i) => {
        let angle = i * arc;
        ctx.beginPath();
        ctx.fillStyle = cnyColors[i % cnyColors.length];
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, angle, angle + arc);
        ctx.fill();

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(angle + arc / 2);
        ctx.textAlign = "right";
        
        let bgColor = cnyColors[i % cnyColors.length];
        ctx.fillStyle = (bgColor === "#d42426") ? "#ffffff" : "#d42426";
        
        ctx.font = "bold 20px Prompt";
        
        let displayName = p.label.length > 18 ? p.label.substring(0, 18) + ".." : p.label;
        ctx.fillText(displayName, radius - 20, 8); 
        ctx.restore();
    });
    updateRemainList();
}

function updateRemainList() {
    if (prizes.length === 0) {
        document.getElementById("remain").innerHTML = "<b>หมดเกลี้ยง!</b>";
        return;
    }
    let sortedPrizes = [...prizes].sort((a, b) => a.count - b.count);
    document.getElementById("remain").innerHTML =
        sortedPrizes.map(p => {
            let style = p.count <= 0 ? "opacity:0.5;" : "";
            let countDisplay = (p.count >= 999) ? "∞" : p.count;
            return `<div class="remain-item" style="${style}">
                <div class="remain-label">${p.label}</div>
                <div style="font-size: 14px; color: #d42426; font-weight: bold; margin-top: 4px;">
                    (เหลือ ${countDisplay})
                </div>
            </div>`;
        }).join(""); 
}

function getWeightedWinner() {
    let available = prizes.map((p, index) => ({ ...p, originalIndex: index })).filter(p => p.count > 0);
    if (available.length === 0) return -1;
    let totalWeight = available.reduce((sum, p) => sum + p.weight, 0);
    let random = Math.random() * totalWeight;
    for (let item of available) {
        let itemWeight = item.weight;
        if (random < itemWeight) return item.originalIndex;
        random -= itemWeight;
    }
    return available[available.length - 1].originalIndex;
}

function showModal(prizeName, imgUrl, playerName) {
    document.getElementById("prizeName").textContent = prizeName;
    document.getElementById("prizeImage").src = imgUrl || "";
    document.getElementById("prizeImage").style.display = imgUrl ? "inline-block" : "none";
    document.getElementById("winnerNameDisplay").textContent = playerName; 
    const modal = document.getElementById("resultModal");
    modal.style.display = "block";
    fireConfetti();
    // triggerDragonEffect(); // ลบมังกรออก
}

function closeModal() {
    document.getElementById("resultModal").style.display = "none";
}

window.onclick = function(event) {
    const modal = document.getElementById("resultModal");
    if (event.target === modal) closeModal();
}

function fireConfetti() {
    const colors = ['#d42426', '#f8b229', '#ffcc00', '#ffffff'];
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 2 + 1.5) + 's'; 
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

function spinWheel() {
    if (isSpinning) return;
    const nameInput = document.getElementById("playerName");
    const playerName = nameInput.value.trim();

    if (playerName === "") {
        alert("กรุณากรอกเบอร์โทรก่อนหมุนวงล้อ!");
        nameInput.focus();
        return;
    }

    let totalLeft = prizes.reduce((sum, p) => sum + p.count, 0);
    if (totalLeft === 0) {
        alert("ไม่เหลือของรางวัลแล้ว!");
        return;
    }

    const winnerIndex = getWeightedWinner();
    if (winnerIndex === -1) {
        alert("ระบบขัดข้อง หรือของหมดแล้ว");
        return;
    }

    isSpinning = true;
    const btn = document.getElementById("spinBtn");
    btn.disabled = true;
    nameInput.disabled = true;

    const total = prizes.length;
    const arcDegree = 360 / total;
    const prizeCenterDegree = (winnerIndex * arcDegree) + (arcDegree / 2);
    const randomOffset = (Math.random() - 0.5) * (arcDegree * 0.8);

    let targetRotation = 360 - (prizeCenterDegree + randomOffset);
    let currentMod = currentRotation % 360;
    let distance = targetRotation - currentMod;
    if (distance < 0) distance += 360;
    let finalRotation = currentRotation + distance + 360 * 5;

    const canvas = document.getElementById("wheelCanvas");
    canvas.style.transform = `rotate(${finalRotation}deg)`;
    currentRotation = finalRotation;

    setTimeout(() => {
        isSpinning = false;
        btn.disabled = false;
        nameInput.disabled = false;
        nameInput.value = "";
        nameInput.focus();
        finalizeResult(winnerIndex, playerName);
    }, 4000);
}

function finalizeResult(index, playerName) {
    let prize = prizes[index];
    showModal(prize.label, prize.imgUrl, playerName);
    addHistory(prize.label, playerName);
    prize.count--;
    saveCurrentPoolState();
    if (prize.count <= 0 && prize.removable) {
        prizes.splice(index, 1);
    }
    drawWheel();
}

// ============================================
//  5. EXPORT & HISTORY
// ============================================

function exportToExcel() {
    let saved = localStorage.getItem("spinHistory");
    let data = saved ? JSON.parse(saved) : [];
    if (data.length === 0) {
        alert('ยังไม่มีข้อมูลประวัติผู้โชคดีครับ');
        return;
    }
    let formattedData = data.map(item => ({
        "เบอร์โทรศัพท์": item.user,
        "ของรางวัลที่ได้": item.name,
        "เวลาที่ได้รับรางวัล": item.time
    }));
    let wb = XLSX.utils.book_new();
    let ws = XLSX.utils.json_to_sheet(formattedData);
    var wscols = [{wch: 20}, {wch: 30}, {wch: 25}];
    ws['!cols'] = wscols;
    XLSX.utils.book_append_sheet(wb, ws, "รายชื่อผู้โชคดี");
    XLSX.writeFile(wb, "History_SpinWheel.xlsx");
}

function loadHistory() {
    let saved = localStorage.getItem("spinHistory");
    let list = saved ? JSON.parse(saved) : [];
    renderHistoryList(list);
}
function addHistory(prizeName, playerName) {
    let saved = localStorage.getItem("spinHistory");
    let history = saved ? JSON.parse(saved) : [];
    const timeStr = new Date().toLocaleString("th-TH", { hour12: false });
    history.unshift({ user: playerName, name: prizeName, time: timeStr });
    localStorage.setItem("spinHistory", JSON.stringify(history));
    renderHistoryList(history);
}
function renderHistoryList(history) {
    let html = history.map(h =>
        `<div class="history-item">
            <span style="color:#d42426; font-weight:bold;">${h.user || 'ไม่ระบุชื่อ'}</span> 
            ได้รับ <br> <b style="color:#f8b229;">${h.name}</b> <br>
            <span style="font-size:11px;color:#888;">${h.time}</span>
        </div>`
    ).join("");
    document.getElementById("historyList").innerHTML = html;
}
function clearHistory() {
    if (!confirm("คุณต้องการล้างประวัติทั้งหมดหรือไม่?")) return;
    localStorage.removeItem("spinHistory");
    renderHistoryList([]);
}

window.onload = initSystem;