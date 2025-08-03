<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
    <div v-for="card in stats" :key="card.id" class="card">
      <div class="p-4">
        <div class="flex justify-between items-center">
          <div>
            <h3 class="text-sm font-medium text-[var(--color-gray-dark)]">{{ card.title }}</h3>
            <p class="text-2xl font-bold mt-1">{{ card.value }}</p>
          </div>
          <div :class="card.iconBg" class="w-12 h-12 rounded-full flex items-center justify-center text-xl text-white">
            <i :class="card.icon"></i>
          </div>
        </div>
        <div class="mt-4">
          <span :class="card.changeColor" class="text-sm font-medium">
            <i :class="card.changeIcon + ' ml-1'"></i> {{ card.change }}
          </span>
          <span class="text-[var(--color-gray-dark)] text-sm mr-2">{{ card.period }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "StatsCards",
  data() {
    return {
      stats: [
        {
          id: 1,
          title: "المستخدمون",
          value: "1,248",
          icon: "fas fa-users",
          iconBg: "bg-blue-600",
          change: "12.5%",
          changeIcon: "fas fa-arrow-up",
          changeColor: "text-green-500",
          period: "منذ الشهر الماضي",
        },
        {
          id: 2,
          title: "المشاريع",
          value: "56",
          icon: "fas fa-project-diagram",
          iconBg: "bg-green-600",
          change: "5.2%",
          changeIcon: "fas fa-arrow-up",
          changeColor: "text-green-500",
          period: "منذ الشهر الماضي",
        },
        {
          id: 3,
          title: "المقالات",
          value: "184",
          icon: "fas fa-newspaper",
          iconBg: "bg-purple-600",
          change: "3.4%",
          changeIcon: "fas fa-arrow-down",
          changeColor: "text-red-500",
          period: "منذ الشهر الماضي",
        },
        {
          id: 4,
          title: "التعليقات",
          value: "892",
          icon: "fas fa-comments",
          iconBg: "bg-yellow-600",
          change: "8.7%",
          changeIcon: "fas fa-arrow-up",
          changeColor: "text-green-500",
          period: "منذ الشهر الماضي",
        },
      ],
    };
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
