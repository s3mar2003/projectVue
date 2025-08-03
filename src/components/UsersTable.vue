<template>
  <div class="card overflow-hidden">
    <div class="p-4 border-b border-gray-300">
      <h3 class="font-bold">آخر المستخدمين المسجلين</h3>
    </div>
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-300">
        <thead class="bg-gray-100">
          <tr>
            <th class="px-4 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider">الاسم</th>
            <th class="px-4 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider">البريد الإلكتروني</th>
            <th class="px-4 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider">الدور</th>
            <th class="px-4 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider">الحالة</th>
            <th class="px-4 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider">الإجراءات</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-for="user in users" :key="user.id" class="hover:bg-gray-100">
            <td class="px-4 py-4 whitespace-nowrap flex items-center justify-end gap-3">
              <!-- <img :src="user.avatar" alt="صورة المستخدم" class="w-8 h-8 rounded-full"> -->
              <div>
                <div class="font-medium">{{ user.name }}</div>
                <div class="text-sm text-gray-500">{{ user.username }}</div>
              </div>
            </td>
            <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-700">{{ user.email }}</td>
            <td class="px-4 py-4 whitespace-nowrap text-sm text-gray-700">{{ user.role }}</td>
            <td class="px-4 py-4 whitespace-nowrap">
              <span
                :class="statusClasses(user.status)"
                class="px-2 py-1 text-xs rounded"
              >
                {{ user.status }}
              </span>
            </td>
            <td class="px-4 py-4 whitespace-nowrap text-sm font-medium space-x-4 flex justify-start">
              <a href="#" class="text-blue-600 hover:text-blue-800">تعديل</a>
              <a href="#" class="text-red-600 hover:text-red-800">حذف</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="p-4 text-center border-t border-gray-300">
      <a href="#" class="text-sm text-blue-600 hover:underline">عرض الكل</a>
    </div>
  </div>
</template>

<script>
export default {
  name: "UsersTable",
  data() {
    return {
      users: [
        {
          id: 1,
          name: "سمية أحمد",
          username: "@somia_ahmed",
          email: "somia@example.com",
          role: "محرر",
          status: "نشط",
         
        },
        {
          id: 2,
          name: "علي محمد",
          username: "@ali_mohammed",
          email: "ali@example.com",
          role: "مشرف",
          status: "نشط",
        
        },
        {
          id: 3,
          name: "فاطمة عبدالله",
          username: "@fatima_abdullah",
          email: "fatima@example.com",
          role: "مستخدم",
          status: "معلق",
        
        },
      ],
    };
  },
  methods: {
    statusClasses(status) {
      switch (status) {
        case "نشط":
          return "bg-green-100 text-green-800";
        case "معلق":
          return "bg-yellow-100 text-yellow-800";
        case "غير نشط":
          return "bg-red-100 text-red-800";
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
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.1);
}
</style>
