<template>
  <header class="bg-white shadow-sm z-30">
    <div class="flex items-center justify-between p-4">
      <div class="flex items-center">
        <button id="mobileSidebarToggle" class="md:hidden text-[var(--color-primary)] mr-2" @click="$emit('toggle-sidebar')">
          <i class="fas fa-bars text-xl"></i>
        </button>
        <h1 class="text-xl font-bold text-[var(--color-primary)]">لوحة التحكم</h1>
      </div>

      <div class="flex items-center gap-4">
        <!-- إشعارات -->
        <div class="relative">
          <button id="notificationsBtn" class="relative p-2 text-[var(--color-gray-dark)] hover:text-[var(--color-primary)]" @click="toggleNotifications" aria-label="الإشعارات">
            <i class="fas fa-bell"></i>
            <span v-if="hasNotifications" class="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <div v-if="showNotifications" @click.stop class="absolute left-0 mt-2 w-64 bg-white rounded-md shadow-lg z-50 border border-[var(--color-border)]">
            <div class="p-4 border-b border-[var(--color-border)]">
              <h3 class="font-bold">الإشعارات (3)</h3>
            </div>
            <div class="max-h-60 overflow-y-auto">
              <a href="#" class="block px-4 py-3 hover:bg-[var(--color-gray-light)] border-b border-[var(--color-border)]">
                <p class="text-sm">طلب مشاركة جديد من سمية أحمد</p>
                <span class="text-xs text-[var(--color-gray-dark)]">منذ ساعتين</span>
              </a>
              <a href="#" class="block px-4 py-3 hover:bg-[var(--color-gray-light)] border-b border-[var(--color-border)]">
                <p class="text-sm">تعليق جديد على مقال "مخاطر القات"</p>
                <span class="text-xs text-[var(--color-gray-dark)]">منذ 5 ساعات</span>
              </a>
              <a href="#" class="block px-4 py-3 hover:bg-[var(--color-gray-light)]">
                <p class="text-sm">تمت الموافقة على مشروعك الجديد</p>
                <span class="text-xs text-[var(--color-gray-dark)]">منذ يوم</span>
              </a>
            </div>
            <div class="p-2 text-center border-t border-[var(--color-border)]">
              <a href="#" class="text-sm text-[var(--color-primary)] hover:underline">عرض الكل</a>
            </div>
          </div>
        </div>

        <!-- ملف المستخدم -->
        <div class="relative">
          <button id="profileBtn" class="flex items-center gap-2" @click="toggleProfile" aria-label="ملف المستخدم">
            <img src="/public/image/profail2.jfif" alt="صورة المسؤول" class="w-8 h-8 rounded-full" />
            <span class="hidden md:inline">أحمد محمد</span>
            <i class="fas fa-chevron-down text-xs hidden md:inline"></i>
          </button>
          <div v-if="showProfile" @click.stop class="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg z-50 border border-[var(--color-border)]">
            <a href="#" class="block px-4 py-2 hover:bg-[var(--color-gray-light)]">الملف الشخصي</a>
            <a href="#" class="block px-4 py-2 hover:bg-[var(--color-gray-light)]">الإعدادات</a>
            <div class="border-t border-[var(--color-border)]">
              <a href="#" class="block px-4 py-2 text-red-500 hover:bg-red-50">تسجيل الخروج</a>
            </div>
          </div>
        </div>

        <button @click="toggleTheme" aria-label="تبديل الوضع" class="ml-4 p-2 rounded-full hover:bg-[var(--color-gray-light)]">
          <span v-if="theme === 'light'">🌙</span>
          <span v-else>☀️</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: "DashboardHeader",
  data() {
    return {
      showNotifications: false,
      showProfile: false,
      theme: document.documentElement.getAttribute('data-theme') || 'light',
    };
  },
  computed: {
    hasNotifications() {
      return true; // يمكن تعديلها حسب البيانات الحقيقية
    },
  },
  methods: {
    toggleNotifications() {
      this.showNotifications = !this.showNotifications;
      if (this.showNotifications) this.showProfile = false;
    },
    toggleProfile() {
      this.showProfile = !this.showProfile;
      if (this.showProfile) this.showNotifications = false;
    },
    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', this.theme);
    },
  },
  mounted() {
    // إغلاق القوائم عند النقر خارجها
    document.addEventListener('click', () => {
      this.showNotifications = false;
      this.showProfile = false;
    });
  },
  beforeUnmount() {
    document.removeEventListener('click', () => {
      this.showNotifications = false;
      this.showProfile = false;
    });
  }
};
</script>

<style scoped>
/* يمكنك إضافة أي تعديل خاص هنا */
</style>
