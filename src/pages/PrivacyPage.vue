<script setup lang="ts">
import ExternalLink from '@/components/ExternalLink.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { privacyCopy, privacySources } from '@/data/privacy'
import { siteContactEmail, siteContactHref } from '@/data/siteContact'
import { asSupportedLocale } from '@/utils/localeRouting'

const { locale } = useI18n()
const copy = computed(() => privacyCopy[asSupportedLocale(locale.value) ?? 'en'])
</script>

<template>
  <article class="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
    <h1 class="mb-3 font-heading text-4xl font-bold text-primary">{{ copy.title }}</h1>
    <p class="mb-8 font-body text-gray-700">{{ copy.effectiveDate }}</p>
    <section class="mb-8">
      <h2 class="mb-3 font-heading text-2xl font-semibold text-primary">{{ copy.contactHeading }}</h2>
      <p class="font-body leading-7 text-gray-700">{{ copy.operator }}</p>
      <p class="mt-2 font-body leading-7 text-gray-700">{{ copy.rights }}</p>
      <a :href="siteContactHref" class="text-primary underline">{{ siteContactEmail }}</a>
    </section>
    <section v-for="[heading, body] in copy.sections" :key="heading" class="mb-8">
      <h2 class="mb-3 font-heading text-2xl font-semibold text-primary">{{ heading }}</h2>
      <p class="font-body leading-7 text-gray-700">{{ body }}</p>
    </section>
    <p id="privacy-provider-refs" class="mb-2 font-body font-semibold text-primary">{{ copy.sourcesLabel }}</p>
    <ul aria-labelledby="privacy-provider-refs" class="list-disc space-y-2 pl-5">
      <li v-for="{ url, label } in privacySources" :key="url">
        <ExternalLink :href="url" class="text-primary underline">{{ label }}</ExternalLink>
      </li>
    </ul>
  </article>
</template>
