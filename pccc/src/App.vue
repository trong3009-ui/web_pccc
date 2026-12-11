<script setup>
import TheHeader from './vue/layouts/TheHeader.vue'
import TheSidebar from './vue/layouts/TheSidebar.vue'
import TheContainer from './vue/layouts/TheContainer.vue'
</script>

<template>
  <TheHeader />
  <TheSidebar />
  <TheContainer />

  <!-- Nút Zalo + Gọi nổi -->
  <div class="float-contact">
    <a href="#" class="float-zalo" aria-label="Zalo">Zalo</a>
    <a href="tel:0000000000" class="float-call" aria-label="Gọi"><i class="fa-solid fa-phone"></i></a>
  </div>
</template>

<style>
@import './css/base.css';
</style>
