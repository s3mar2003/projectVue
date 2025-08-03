<template>
  <div class="card lg:col-span-3">
    <div class="p-4 border-b border-[var(--color-border)]">
      <h3 class="font-bold text-lg">أحدث المشاريع</h3>
    </div>
    <div class="divide-y divide-[var(--color-border)]">
      <div 
        v-for="project in projects" 
        :key="project.id" 
        class="p-4 hover:bg-[var(--color-gray-light)] cursor-pointer"
      >
        <div class="flex justify-between items-start">
          <div>
            <h4 class="font-medium">{{ project.title }}</h4>
            <p class="text-sm text-[var(--color-gray-dark)] mt-1">{{ project.location }}</p>
          </div>
          <span 
            :class="statusClass(project.status)"
            class="px-2 py-1 text-xs rounded"
          >
            {{ project.status }}
          </span>
        </div>
      </div>
    </div>
    <div class="p-4 text-center border-t border-[var(--color-border)]">
      <a href="#" class="text-sm text-[var(--color-primary)] hover:underline">عرض الكل</a>
    </div>
  </div>
</template>

<script>
export default {
  name: "RecentProjects",
  data() {
    return {
      projects: [
        { id: 1, title: "مشروع إنارة الشوارع", location: "تعز - اليمن", status: "نشط" },
        { id: 2, title: "بناء مدرسة ابن خلدون", location: "لحج - اليمن", status: "قيد التنفيذ" },
        { id: 3, title: "ندوة دور المرأة", location: "تعز - اليمن", status: "مكتمل" },
        { id: 4, title: "برنامج التوعية المدرسية", location: "عدن - اليمن", status: "قيد التخطيط" },
      ],
    };
  },
  methods: {
    statusClass(status) {
      switch (status) {
        case "نشط":
          return "bg-green-100 text-green-800";
        case "قيد التنفيذ":
          return "bg-blue-100 text-blue-800";
        case "مكتمل":
          return "bg-purple-100 text-purple-800";
        case "قيد التخطيط":
          return "bg-yellow-100 text-yellow-800";
        default:
          return "bg-gray-100 text-gray-800";
      }
    },
  },
};
</script>

<style scoped>
.card {
  background-color: white;
  border-radius: 0.5rem; /* rounded */
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
</style>
