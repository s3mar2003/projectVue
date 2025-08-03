<template>
  <header role="banner" class="fixed top-0 left-0 right-0 z-50 bg-[var(--color-bg)] shadow-[var(--shadow-default)] transition-all duration-300">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between">
        <!-- logo -->
        <a href="index.html" class="flex items-center">
          <img src="/image/logo2.png" alt="شعار أجيال بلا قات" class="h-20 w-auto transition-transform duration-300 hover:scale-105 rounded-full">
        </a>

        <!-- menu icon -->
        <button id="mobileMenuButton" class="md:hidden text-[var(--color-primary)] p-2" aria-label="فتح القائمة" @click="toggleMobileMenu">
          <i class="fas fa-bars text-2xl"></i>
        </button>

        <!-- nav bar -->
        <div class="hidden md:flex flex-1 justify-center">
          <nav id="desktopMenu" class="transition-all duration-300">
            <ul class="flex gap-8 list-none p-0 m-0">
              <li><a href="/" class="nav-link" :class="{ 'active': $route.path === '/' }">الرئيسية</a></li>
              <li><a href="/about" class="nav-link" :class="{ 'active': $route.path === '/about' }">من نحن</a></li>
              <li><a href="/projects" class="nav-link" :class="{ 'active': $route.path === '/projects' }">المشاريع</a></li>
              <li><a href="/contact" class="nav-link" :class="{ 'active': $route.path === '/contact' }">اتصل بنا</a></li>
            </ul>
          </nav>
        </div>

        <div class="hidden md:flex items-center gap-4">
          <div class="relative">
            <input type="search" id="searchInput" placeholder="ابحث هنا..." 
                  class="pr-10 pl-4 py-2 border border-[var(--color-border)] rounded-lg bg-[var(--color-bg)] text-[var(--color-text)]">
            <button class="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--color-gray-dark)]">
              <i class="fas fa-search"></i>
            </button>
          </div>
          <button id="themeToggle" aria-label="تبديل الوضع" @click="toggleTheme">🌙</button>
          <button id="langToggle" aria-label="تغير اللغة">EN</button>
        </div>
      </div>

      <!-- mobile menu -->
      <nav id="mobileMenu" class="hidden w-full md:hidden bg-[var(--color-bg)] shadow-lg" :class="{ 'hidden': !mobileMenuOpen }">
        <ul class="flex flex-col gap-4 list-none p-4 m-0">
          <li><a href="/" class="nav-link block px-4 py-2 hover:bg-[var(--color-gray-light)]" :class="{ 'active': $route.path === '/' }">الرئيسية</a></li>
          <li><a href="/about" class="nav-link block px-4 py-2 hover:bg-[var(--color-gray-light)]" :class="{ 'active': $route.path === '/about' }">من نحن</a></li>
          <li><a href="/projects" class="nav-link block px-4 py-2 hover:bg-[var(--color-gray-light)]" :class="{ 'active': $route.path === '/projects' }">المشاريع</a></li>
          <li><a href="/contact" class="nav-link block px-4 py-2 hover:bg-[var(--color-gray-light)]" :class="{ 'active': $route.path === '/contact' }">اتصل بنا</a></li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script>
export default {
  data() {
    return {
      mobileMenuOpen: false,
      darkMode: false
    }
  },
  methods: {
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    },
    toggleTheme() {
      this.darkMode = !this.darkMode
      document.documentElement.setAttribute('data-theme', this.darkMode ? 'dark' : 'light')
    }
  }
}
</script>

<style scoped>

</style>