<template>
  <main role="main" aria-label="المحتوى الرئيسي" class="pt-24">
    <HeroBanner />
    <AboutSection />
    <ProjectsSection />
    <TestimonialsSection />
    <CtaSection />
  </main>
</template>

<script>
import HeroBanner from '@/components/HeroBanner.vue'
import AboutSection from '@/components/AboutSection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import TestimonialsSection from '@/components/TestimonialsSection.vue'
import CtaSection from '@/components/CtaSection.vue'

export default {
  name: 'HomeView',
  components: {
    HeroBanner,
    AboutSection,
    ProjectsSection,
    TestimonialsSection,
    CtaSection
  }
}
</script>