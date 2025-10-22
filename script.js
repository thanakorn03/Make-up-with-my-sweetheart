// ดึงปุ่มและข้อความมาใช้งาน
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const question = document.getElementById('question');
const gif = document.getElementById('gif');

let yesScale = 1; // ขนาดเริ่มต้นของปุ่ม "Yes"
let noClickCount = 0; // นับจำนวนครั้งที่กด "No"

// ข้อความที่จะเปลี่ยนไปเรื่อยๆ เมื่อกด "ไม่หาย" (เพิ่มได้ตามใจชอบ)
const noMessages = [
    "ไม่หาย!",
    "จริงๆ นะ?",
    "งอนอยู่",
    "อย่าตื๊อ",
    "คิดดูก่อน",
    "ยังไม่หายยย",
    "บอกว่าไม่หาย!",
    "..."
];

// เมื่อกดปุ่ม "ไม่หาย"
noBtn.addEventListener('click', () => {
    noClickCount++;
    
    // 1. ขยายปุ่ม "หายแล้ว"
    yesScale += 0.6; // เพิ่มขนาดทีละ 0.6
    yesBtn.style.transform = `scale(${yesScale})`;
    
    // 2. เพิ่มขนาดตัวอักษรปุ่ม "หายแล้ว"
    let currentFontSize = parseFloat(window.getComputedStyle(yesBtn, null).getPropertyValue('font-size'));
    yesBtn.style.fontSize = `${currentFontSize + 6}px`; // เพิ่มขนาดฟอนต์

    // 3. เปลี่ยนข้อความปุ่ม "ไม่หาย"
    // ถ้าข้อความใน array ยังไม่หมด ก็สุ่มแสดง
    if (noClickCount < noMessages.length) {
        noBtn.textContent = noMessages[noClickCount];
    } else {
        noBtn.textContent = noMessages[Math.floor(Math.random() * noMessages.length)]; // ถ้าหมดแล้วก็สุ่มเอา
    }

    // 4. (ทางเลือก) ทำให้ปุ่ม "ไม่หาย" หายไปเลยถ้ากดเยอะๆ
    if (noClickCount > 5) {
        noBtn.style.display = 'none';
    }
});

// เมื่อกดปุ่ม "หายแล้ว"
yesBtn.addEventListener('click', () => {
    // เปลี่ยนคำถาม
    question.textContent = "เย้! หายงอนแล้ว น่ารักที่สุดเลย อยู่กับเค้านะค้าบ เค้ารอคำตอบในสายนะ❤️";
    
    // เปลี่ยนรูป (เปลี่ยน link ได้ตามใจชอบ)
    gif.src = "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3ajh0MHJldDY0MHphY2hxc3BxZGQ5OXNlNnhpeGd2cjM3ODhpZGdhZiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/bErElGdAHUmoE/giphy.gif";
    
    // ซ่อนปุ่มทั้งหมด
    noBtn.style.display = 'none';
    yesBtn.style.display = 'none';
});