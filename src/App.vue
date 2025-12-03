<template>
  <div id="app">
    <MainLayout v-if="!isAuthPage">
      <router-view />
    </MainLayout>

    <router-view v-else />
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import MainLayout from "./layouts/MainLayout.vue";

const route = useRoute();
const isAuthPage = computed(() => {
  return ["Login", "Register", "ForgotPassword", "VerifyOtp"].includes(
    route.name
  );
});
</script>
