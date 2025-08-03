<template>
  <div>
    <MainHeader v-if="!isDashboard" />
    <router-view />
    <MainFooter v-if="!isDashboard" />
  </div>
</template>

<script>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

export default {
  setup() {
    const route = useRoute()
    const isDashboard = computed(() => route.path.startsWith('/dashboard'))    
    return { isDashboard }
  }
}
</script>
