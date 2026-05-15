const birthdayDate = new Date(2026, 5, 18).getTime();

// وظيفة العد التنازلي
const countdown = setInterval(function() {
    const now = new Date().getTime();
    const distance = birthdayDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

    if (distance < 0) {
        clearInterval(countdown);
        document.querySelector(".timer").style.display = "none";
        document.getElementById("hbd-message").style.display = "block";
    }
}, 1000);

// إنشاء قلوب متحركة تلقائياً
function createHeart() {
    const heart = document.createElement('i');
    heart.classList.add('fa-solid', 'fa-heart', 'heart-anim');
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 3 + "s";
    document.querySelector('.floating-hearts').appendChild(heart);
    
    setTimeout(() => { heart.remove(); }, 6000);
}
setInterval(createHeart, 400);


// ... (كود العد التنازلي زي ما هو) ...

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-anim');
    
    // قلب لبني 🩵
    heart.innerHTML = '🩵'; 
    
    // مكان عشوائي بالعرض
    heart.style.left = Math.random() * 100 + "vw";
    
    // سرعة عشوائية عشان ميبقوش كلهم زي بعض
    heart.style.animationDuration = Math.random() * 3 + 4 + "s";
    
    // حجم عشوائي للقلوب
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    
    document.body.appendChild(heart);
    
    // مسح القلب من الصفحة بعد ما يخلص عشان الجهاز ميتقلش
    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// إنشاء قلب كل 500 مللي ثانية (نص ثانية)
setInterval(createHeart, 500);