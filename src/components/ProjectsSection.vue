<template>
  <section id="projects" class="py-16 bg-[var(--color-gray-light)] text-[var(--color-text)]">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold mb-2">مشاريعنا</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <article class="bg-white dark:bg-gray-800 rounded-lg shadow-[var(--shadow-default)] overflow-hidden">
          <div class="relative">
            <img src="/image/project3.webp" alt="مشروع بناء المدرسة" class="w-full h-64 object-cover" loading="lazy">
          </div>
          <div class="p-6">
            <h3 class="text-xl font-bold mb-2">افتتاح مبنى مدرسة ابن خلدون الجديد بمحافظة لحج</h3>
            <p class="mb-4">إنشاء فصول دراسية متكاملة في مديرية المضاربة ورأس العارة بمحافظة لحج.</p>
            <div class="flex justify-between text-sm text-[var(--color-gray-dark)]">
              <span><i class="fas fa-map-marker-alt ml-1"></i> لحج اليمن</span>
              <span><i class="fas fa-users ml-1"></i> 500+ مستفيد</span>
            </div>
          </div>
        </article>

        <article class="bg-white dark:bg-gray-800 rounded-lg shadow-[var(--shadow-default)] overflow-hidden">
          <div class="relative">
            <img src="/image/project1.webp" alt="مشروع إنارة شوارع" class="w-full h-64 object-cover" loading="lazy">
          </div>
          <div class="p-6">
            <h3 class="text-xl font-bold mb-2">مشروع إنارة شوارع مديريتي القاهرة والمظفر بتعز بالطاقة الشمسية</h3>
            <p class="mb-4">تركيب 425 وحدة إنارة شمسية و27 عمود جديد مع صيانة الأعمدة القائمة.</p>
            <div class="flex justify-between text-sm text-[var(--color-gray-dark)]">
              <span><i class="fas fa-map-marker-alt ml-1"></i> تعز اليمن</span>
              <span><i class="fas fa-users ml-1"></i> 200+ مستفيد</span>
            </div>
          </div>
        </article>

        <article class="bg-white dark:bg-gray-800 rounded-lg shadow-[var(--shadow-default)] overflow-hidden">
          <div class="relative">
            <img src="/image/project5.jpeg" alt="دور المرأة في الاستجابة الإنسانية" class="w-full h-64 object-cover" loading="lazy">
          </div>
          <div class="p-6">
            <h3 class="text-xl font-bold mb-2">ندوة "دور المرأة وقيادتها في الاستجابة الإنسانية" في تعز</h3>
            <p class="mb-4">ندوة لتعزيز مشاركة المرأة في الإغاثة والإنعاش والسلام في تعز.</p>
            <div class="flex justify-between text-sm text-[var(--color-gray-dark)]">
              <span><i class="fas fa-map-marker-alt ml-1"></i> تعز اليمن</span>
              <span><i class="fas fa-users ml-1"></i> 60+ مستفيد</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>

<style scoped>
</style>
