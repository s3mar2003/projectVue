<template>
  <div class="flex h-screen overflow-hidden">
    <DashboardSidebar />
    
    <div class="flex-1 flex flex-col overflow-hidden mr-64 transition-all duration-300" id="mainContent">
      <DashboardHeader />
      
      <main class="flex-1 overflow-y-auto p-4 bg-[var(--color-gray-light)]">
        <div class="container mx-auto">
          <StatsCards />
          <RecentProjects />
          <UsersTable />
        </div>
      </main>
    </div>
  </div>
</template>

<script>
import DashboardSidebar from '@/components/DashboardSidebar.vue'
import DashboardHeader from '@/components/DashboardHeader.vue'
import StatsCards from '@/components/StatsCards.vue'
import RecentProjects from '@/components/RecentProjects.vue'
import UsersTable from '@/components/UsersTable.vue'

export default {
  name: 'DashboardView',
  components: {
    DashboardSidebar,
    DashboardHeader,
    StatsCards,
    RecentProjects,
    UsersTable
  }
}
</script>