const doctors = [{name: "د. أحمد محمد", spec: "أطفال", phone: "01012345678"}];
const products = [{name: "خضروات طازجة", price: "50 ج.م", seller: "سوق القرية"}];

function show(id) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function filterList(listId, query) {
    // كود الفلترة البسيط
    console.log("Searching for:", query);
}

// تسجيل الـ PWA
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
