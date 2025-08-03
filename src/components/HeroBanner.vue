<template>
  <section class="hero-banner relative h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] xl:h-[85vh] flex items-center justify-center bg-gradient-to-b from-white via-green-100 to-[var(--color-primary)]">
    <div class="container relative z-10 text-center px-4 sm:px-6">
      <h1 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 sm:mb-4 md:mb-5 text-[var(--c--color-gray-dark)]">
        نحو مجتمع صحي خالٍ من القات
      </h1>
      <p class="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 text-[var(--c--color-gray-dark)] px-2 sm:px-4">
        نعمل معًا لبناء أجيال واعية ومبدعة بعيدة عن تأثيرات القات
      </p>
      <div class="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 ">
        <a href="#about" class="btn px-4 py-1 sm:px-5 sm:py-2 md:px-6 md:py-2 lg:px-8 lg:py-3">
          تعرف علينا
        </a>
        <a href="#projects" class="btn btn-secondary px-4 py-1 sm:px-5 sm:py-2 md:px-6 md:py-2 lg:px-8 lg:py-3">
          مشاريعنا
        </a>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HeroBanner'
}
</script>