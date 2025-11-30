// زر الصفحة الرئيسية
document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("infoBtn");
    if (btn) {
        btn.addEventListener("click", function () {
            alert("أنا ماجد العتيبي — طالب جامعي مهتم بتقنية المعلومات.");
        });
    }
});

// فحص الفورم
document.addEventListener("submit", function (event) {
    const form = event.target;
    if (form.id === "contactForm") {
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const formMessage = document.getElementById("formMessage");

        if (!name || !email || !message) {
            event.preventDefault();
            formMessage.textContent = "الرجاء تعبئة جميع الحقول.";
            formMessage.style.color = "red";
            alert("يجب تعبئة جميع الحقول!");
            return;
        }

        if (!email.includes("@")) {
            event.preventDefault();
            formMessage.textContent = "البريد الإلكتروني غير صحيح.";
            formMessage.style.color = "red";
            alert("فضلاً أدخل بريد صحيح!");
            return;
        }

        formMessage.textContent = "تم الإرسال بنجاح (تجريبي).";
        formMessage.style.color = "green";
    }
});