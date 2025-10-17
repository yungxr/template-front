<template>
  <div class="min-h-screen pt-20">
    <div class="container mx-auto px-4 py-16">
      <h1 class="font-heading text-5xl font-bold text-center mb-8 text-white">
        Все серверы
      </h1>
      <ServerList />
    </div>
  </div>
</template>

<script setup lang="ts">
import ServerList from '@/components/ServerList'
</script>