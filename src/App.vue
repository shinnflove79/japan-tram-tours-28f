<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AnalyticsConsent from '@/components/AnalyticsConsent.vue'
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import { analyticsAvailable, initializeAnalytics } from '@/utils/pageView'

const analyticsEnabled = ref(false)
const consentPanel = ref<InstanceType<typeof AnalyticsConsent>>()
let cleanup: (() => void) | undefined
onMounted(() => {
  cleanup = initializeAnalytics()
  analyticsEnabled.value = analyticsAvailable()
})
onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <Header />
    <main id="main-content" tabindex="-1" class="flex-grow">
      <router-view />
    </main>
    <Footer
      :analytics-enabled="analyticsEnabled"
      :settings-open="consentPanel?.visible ?? false"
      @open-settings="consentPanel?.openSettings($event)"
    />
    <AnalyticsConsent v-if="analyticsEnabled" ref="consentPanel" />
  </div>
</template>
