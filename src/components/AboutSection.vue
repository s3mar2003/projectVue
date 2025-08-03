<template>
  <section id="about" class="py-16 bg-[var(--color-bg)] text-[var(--color-text)]">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold mb-2">من نحن</h2>
      </div>

      <div class="flex flex-col lg:flex-row gap-8 items-center">
        <div class="lg:w-1/2">
          <p class="mb-4">
            نحن منظمة "أجيال بلا قات"، مبادرة شبابية تأسست عام 2018 بهدف التوعية بمخاطر القات وتأثيره السلبي على الفرد والمجتمع.
          </p>
          <p class="mb-8">
            نعمل من خلال برامج توعوية وتدريبية وتأهيلية لخلق بدائل إيجابية عن تعاطي القات، مع التركيز على فئة الشباب والأطفال.
          </p>

          <!-- الإحصائيات -->
          <div class="flex flex-wrap gap-6 mb-6">
            <div class="text-center flex-1">
              <span class="block text-3xl font-bold text-[var(--color-primary)]">5+</span>
              <span>سنوات خبرة</span>
            </div>
            <div class="text-center flex-1">
              <span class="block text-3xl font-bold text-[var(--color-primary)]">50+</span>
              <span>مشروع ناجح</span>
            </div>
            <div class="text-center flex-1">
              <span class="block text-3xl font-bold text-[var(--color-primary)]">1000+</span>
              <span>مستفيد</span>
            </div>
          </div>

          <router-link to="/about" class="inline-block bg-[var(--color-primary)] text-white px-6 py-2 rounded-lg shadow hover:opacity-90 transition">
            المزيد عنا
          </router-link>
        </div>

        <div class="lg:w-1/2">
          <div class="relative pt-[56.25%] rounded-lg shadow-[var(--shadow-default)] overflow-hidden">
            <img src="/image/banar.webp" alt="فريق أجيال بلا قات"
                 class="absolute top-0 left-0 w-full h-full object-cover rounded-lg">
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>

<style scoped>
</style>
