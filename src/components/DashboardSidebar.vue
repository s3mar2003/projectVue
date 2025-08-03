<template>
  <aside id="sidebar" class="w-64 bg-[var(--color-primary)] text-white transition-all duration-300 fixed h-full z-40" :class="{ 'show': sidebarOpen }">
    <div class="flex items-center justify-between p-4 border-b border-white/10">
      <a href="#" class="flex items-center">
        <img src="/image/logo2 (3).png" alt="شعار أجيال بلا قات" class="h-12 w-auto">
        <span class="mr-2 font-bold text-lg text-white">أجيال بلا قات</span>
      </a>
      <button id="sidebarToggle" class="md:hidden text-white" @click="toggleSidebar">
        <i class="fas fa-times text-xl"></i>
      </button>
    </div>
    
    <div class="p-4">
      <div class="flex items-center gap-3 mb-6 p-2 rounded-lg bg-white/10">
        <img src="/image/profail2.jfif" alt="صورة المسؤول" class="w-10 h-10 rounded-full">
        <div>
          <h4 class="font-bold text-white">أحمد محمد</h4>
          <p class="text-xs opacity-80 text-white">مدير النظام</p>
        </div>
      </div>
      
      <nav>
        <ul class="space-y-1">
          <li>
            <a href="#" class="sidebar-link active" @click.prevent="setActiveLink">
              <i class="fas fa-home ml-2 text-white"></i>
              <span class="text-white">الرئيسية</span>
            </a>
          </li>
          <li>
            <a href="#" class="sidebar-link" @click.prevent="setActiveLink">
              <i class="fas fa-newspaper ml-2 text-white"></i>
              <span class="text-white">المقالات</span>
            </a>
          </li>
          <li>
            <a href="#" class="sidebar-link" @click.prevent="setActiveLink">
              <i class="fas fa-project-diagram ml-2 text-white"></i>
              <span class="text-white">المشاريع</span>
            </a>
          </li>
          <li>
            <a href="#" class="sidebar-link" @click.prevent="setActiveLink">
              <i class="fas fa-users ml-2 text-white"></i>
              <span class="text-white">المستخدمون</span>
            </a>
          </li>
          <li>
            <a href="#" class="sidebar-link" @click.prevent="setActiveLink">
              <i class="fas fa-comment ml-2 text-white"></i>
              <span class="text-white">التعليقات</span>
            </a>
          </li>
          <li>
            <a href="#" class="sidebar-link" @click.prevent="setActiveLink">
              <i class="fas fa-chart-line ml-2 text-white"></i>
              <span class="text-white">الإحصائيات</span>
            </a>
          </li>
          <li>
            <a href="#" class="sidebar-link" @click.prevent="setActiveLink">
              <i class="fas fa-cog ml-2 text-white"></i>
              <span class="text-white">الإعدادات</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
    
    <!-- log out -->
    <div class="absolute bottom-0 w-full p-4 border-t border-white/10">
      <a href="#" class="sidebar-link text-white hover:text-red-200">
        <i class="fas fa-sign-out-alt ml-2"></i>
        <span>تسجيل الخروج</span>
      </a>
    </div>
  </aside>
</template>

<script>
export default {
  name: 'DashboardSidebar',
  data() {
    return {
      sidebarOpen: false
    }
  },
  methods: {
    toggleSidebar() {
      this.sidebarOpen = !this.sidebarOpen
    },
    setActiveLink(event) {
      document.querySelectorAll('.sidebar-link').forEach(link => {
        link.classList.remove('active')
      })
      event.currentTarget.classList.add('active')
      
      if (window.innerWidth <= 768) {
        this.sidebarOpen = false
      }
    }
  },
  mounted() {
    document.addEventListener('click', (e) => {
      const sidebar = document.getElementById('sidebar')
      const mobileToggle = document.getElementById('mobileSidebarToggle')
      
      if (window.innerWidth <= 768 && 
          !sidebar.contains(e.target) && 
          e.target !== mobileToggle && 
          !mobileToggle.contains(e.target)) {
        this.sidebarOpen = false
      }
    })
  }
}
</script>

<style scoped>

</style>