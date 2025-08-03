<template>
  <section class="opinion-section py-16 bg-[var(--color-bg)]">
    <div class="container mr-15">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold mb-2">آراء المستفيدين</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mr-10">
        <div v-for="(testimonial, index) in testimonials" :key="index" class="card">
          <div class="p-6 mb-4 relative">
            <div class="text-4xl text-[var(--color-primary)] absolute top-0 right-0">"</div>
            <p class="mt-6">{{ testimonial.message }}</p>
          </div>
          <div class="flex items-center p-6 border-t border-[var(--color-border)]">
            <img
              :src="testimonial.image"
              :alt="testimonial.name"
              class="w-12 h-12 rounded-full mr-4"
              loading="lazy"
            />
            <div>
              <h4 class="font-bold">{{ testimonial.name }}</h4>
              <p class="text-sm text-[var(--color-gray-dark)]">{{ testimonial.role }}</p>
              <div class="text-yellow-400 mt-1">
                <i
                  v-for="n in Math.floor(testimonial.rating)"
                  :key="`star-${index}-${n}`"
                  class="fas fa-star"
                ></i>
                <i
                  v-if="testimonial.rating % 1 !== 0"
                  class="fas fa-star-half-alt"
                ></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const testimonials = [
  {
    name: 'عمر عبدالله',
    role: 'طالب - مشروع التوعية المدرسية',
    message:
      'بعد مشاركتي في برنامج التوعية المدرسية، أصبحت أكثر وعياً بمخاطر القات وأستطيع الآن تقديم النصح لأصدقائي وعائلتي. شكراً لكم على هذه الفرصة.',
    image: 'image/profail2.jfif',
    rating: 5,
  },
  {
    name: 'سمية محمد',
    role: 'مستفيدة - مشروع تمكين المرأة',
    message:
      'مشروع تمكين المرأة غير حياتي تماماً، تعلمت حرفة جديدة وأصبح لدي مصدر دخل يساعدني في إعالة أسرتي بعد وفاة زوجي. جزاكم الله خيراً.',
    image: 'image/profail.jfif',
    rating: 4.5,
  },
  {
    name: 'أحمد علي',
    role: 'مزارع - مشروع الزراعة البديلة',
    message:
      'بعد تحويلي مزرعتي من القات إلى الفواكه، زاد دخلي بنسبة 40% وأصبحت منتجاتي مطلوبة في السوق المحلي. نادم أنني لم أفعل هذا من قبل.',
    image: 'image/profail2.jfif',
    rating: 5,
  },
];
</script>
