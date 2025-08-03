<template>
  <footer role="contentinfo" class="bg-[var(--color-primary)] text-white py-12">
    <div class="container">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
        <div class="footer-about">
          <img src="/image/logo2 (3).png" alt="شعار أجيال بلا قات" class="h-24 mb-4">
          <p class="mb-4">منظمة مجتمعية تعمل على التوعية بمخاطر القات وتقديم بدائل إيجابية للشباب والمجتمع</p>
          <div class="flex gap-4">
            <a href="#" aria-label="فيسبوك" class="w-10 h-10 flex items-center justify-center bg-white rounded-full hover:bg-teal-800 hover:text-[var(--color-primary)] transition-colors duration-200">
              <i class="fab fa-facebook-f"></i>
            </a>
            <a href="#" aria-label="تويتر" class="w-10 h-10 flex items-center justify-center bg-white rounded-full hover:bg-teal-800 hover:text-[var(--color-primary)] transition-colors duration-200">
              <i class="fab fa-twitter"></i>
            </a>
            <a href="#" aria-label="إنستغرام" class="w-10 h-10 flex items-center justify-center bg-white rounded-full hover:bg-teal-800 hover:text-[var(--color-primary)] transition-colors duration-200">
              <i class="fab fa-instagram"></i>
            </a>
            <a href="#" aria-label="يوتيوب" class="w-10 h-10 flex items-center justify-center bg-white rounded-full hover:bg-teal-800 hover:text-[var(--color-primary)] transition-colors duration-200">
              <i class="fab fa-youtube"></i>
            </a>
          </div>
        </div>
        
        <div class="footer-links">
          <h3 class="text-xl font-bold mb-4">روابط سريعة</h3>
          <ul class="space-y-2">
            <li><a href="/" class="hover:underline">الرئيسية</a></li>
            <li><a href="/about" class="hover:underline">من نحن</a></li>
            <li><a href="/projects" class="hover:underline">المشاريع</a></li>
            <li><a href="/contact" class="hover:underline">اتصل بنا</a></li>
          </ul>
        </div>
        
        <div class="footer-contact">
          <h3 class="text-xl font-bold mb-4">تواصل معنا</h3>
          <div class="space-y-2">
            <p class="flex items-center"><i class="fas fa-map-marker-alt ml-2"></i> اليمن تعز - (الفرع الرئيسي) - شارع الأجينات.</p>
            <p class="flex items-center"><i class="fas fa-globe ml-2"></i> www.gwq-ye.org</p>
            <p class="flex items-center"><i class="fas fa-envelope ml-2"></i> info@aghalblaqat.org</p>
          </div>
        </div>
        
        <div class="footer-newsletter">
          <h3 class="text-xl font-bold mb-4">النشرة البريدية</h3>
          <p class="mb-4">اشترك ليصلك كل جديد عن أنشطتنا وبرامجنا</p>
          <form class="flex flex-col sm:flex-row gap-2">
            <input type="email" placeholder="بريدك الإلكتروني" required class="flex-1 px-4 py-2 rounded text-[var(--color-bg)] border-1">
            <button type="submit" class="btn bg-white text-[var(--color-primary)] hover:bg-[var(--color-gray-light)]">اشتراك</button>
          </form>
        </div>
      </div>
      
      <div class="pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="copyright">&copy; 2025 أجيال بلا قات. جميع الحقوق محفوظة.</p>
        <div class="flex gap-4">
          <a href="#" class="hover:underline">سياسة الخصوصية</a>
          <a href="#" class="hover:underline">شروط الاستخدام</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter'
}
</script>