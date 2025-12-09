/* -------------------------
           گرفتن ارجاع به المان‌های DOM
           ------------------------- */
const tabLbKg = document.getElementById("tab-lb-kg"); // تب پوند→کیلو
const tabKgLb = document.getElementById("tab-kg-lb"); // تب کیلو→پوند

const secLbKg = document.getElementById("section-lb-kg"); // بخش ورودی پوند
const secKgLb = document.getElementById("section-kg-lb"); // بخش ورودی کیلو

const result = document.getElementById("result"); // عنصر نمایش نتیجه

/* -------------------------
           منطق جابجایی تب‌ها (تورگِل بین دو بخش)
           ------------------------- */

// وقتی تب پوند→کیلو کلیک می‌شود:
tabLbKg.onclick = () => {
  tabLbKg.classList.add("active"); // تب انتخاب‌شده را به حالت فعال ببرید
  tabKgLb.classList.remove("active"); // تب دیگر را غیرفعال کنید
  secLbKg.style.display = "block"; // بخش پوند را نمایش دهید
  secKgLb.style.display = "none"; // بخش کیلو را مخفی کنید
  result.textContent = ""; // نتیجهٔ قبلی را پاک کنید تا گیج‌کننده نشود
};

// وقتی تب کیلو→پوند کلیک می‌شود:
tabKgLb.onclick = () => {
  tabKgLb.classList.add("active"); // تب کیلو را فعال کنید
  tabLbKg.classList.remove("active"); // تب دیگر را غیرفعال کنید
  secKgLb.style.display = "block"; // بخش کیلو را نمایش دهید
  secLbKg.style.display = "none"; // بخش پوند را مخفی کنید
  result.textContent = ""; // نتیجهٔ قبلی را پاک کنید
};

/* -------------------------
           رویداد تبدیل پوند → کیلو
           ------------------------- */
document.getElementById("btn-lb-kg").onclick = () => {
  // گرفتن مقدار از اینپوت و تبدیل آن به عدد با دقت اعشاری
  const val = parseFloat(document.getElementById("input-lb").value);

  // اعتبارسنجی: بررسی شود مقدار عددی است و بزرگتر از صفر
  if (isNaN(val) || val <= 0) {
    result.textContent = "لطفاً مقدار معتبر وارد کنید!"; // پیام خطا
    result.className = "error"; // کلاس خطا برای رنگ‌دهی
    return; // خروج از تابع تا از ادامهٔ محاسبه جلوگیری شود
  }

  // فرمول تبدیل: 1 کیلوگرم ≈ 2.20462 پوند
  // بنابراین کیلو = پوند / 2.20462
  const kg = (val / 2.20462).toFixed(2); // نتیجه تا دو رقم اعشار گرد می‌شود

  // نمایش نتیجه با واحد و کلاس موفقیت
  result.textContent = `${kg} کیلوگرم`;
  result.className = "success";
};

/* -------------------------
           رویداد تبدیل کیلو → پوند
           ------------------------- */
document.getElementById("btn-kg-lb").onclick = () => {
  // گرفتن مقدار ورودی کیلو
  const val = parseFloat(document.getElementById("input-kg").value);

  // اعتبارسنجی مشابه
  if (isNaN(val) || val <= 0) {
    result.textContent = "لطفاً مقدار معتبر وارد کنید!";
    result.className = "error";
    return;
  }

  // فرمول معکوس: پوند = کیلو * 2.20462
  const lb = (val * 2.20462).toFixed(2);

  // نمایش نتیجه با واحد پوند
  result.textContent = `${lb} پوند`;
  result.className = "success";
};
