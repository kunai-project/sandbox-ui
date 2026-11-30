<script setup lang="ts">
import PageView from './PageView.vue'
import { config } from '@/config'
import PageHeader from '@/components/layout/PageHeader.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faBan, faBullseye, faCircleInfo, faTriangleExclamation } from '@fortawesome/free-solid-svg-icons'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
</script>

<template>
  <PageView>
    <template v-slot:content>
      <PageHeader
        :icon="faCircleInfo"
        title="About"
        description="Not another sandbox competing with the others: data directly usable by detection engineers working with Kunai."
      >
        <template #actions>
          <a :href="config.sandboxUILink" class="btn-secondary inline-flex items-center gap-2 rounded-lg px-5 py-2.5">
            <FontAwesomeIcon :icon="faGithub" /> Source code
          </a>
        </template>
      </PageHeader>

      <div class="grid gap-8 pb-28 md:grid-cols-2">
        <section class="card p-8">
          <h2 class="flex items-center gap-3 text-xl font-black">
            <FontAwesomeIcon :icon="faBullseye" class="text-kblue-50" /> Goals
          </h2>
          <ul class="mt-5 space-y-3 leading-relaxed text-text">
            <li>Make detection engineers' lives easier</li>
            <li>Enable the community to share <a :href="config.kunaiLink">Kunai</a> traces</li>
          </ul>
        </section>

        <section class="card p-8">
          <h2 class="flex items-center gap-3 text-xl font-black">
            <FontAwesomeIcon :icon="faBan" class="text-kblue-50" /> Non-goals
          </h2>
          <ul class="mt-5 space-y-3 leading-relaxed text-text">
            <li>Defeat anti-sandboxing techniques</li>
            <li>Use hypervisor-based sandboxing</li>
            <li>Unpack malware samples</li>
          </ul>
        </section>

        <section class="card border-amber-300/30 p-8 md:col-span-2">
          <h2 class="flex items-center gap-3 text-xl font-black">
            <FontAwesomeIcon :icon="faTriangleExclamation" class="text-amber-300" /> Disclaimer
          </h2>
          <p class="mt-5 max-w-3xl leading-relaxed text-text">
            Any file submission is subject to being <b class="font-semibold">disclosed</b> to other
            users of the platform and <b class="font-semibold">shared</b> with the community. If you
            want to keep your submission private, you can run this service on your own by installing
            <a :href="config.sandboxUILink">Kunai Sandbox UI</a>.
          </p>
        </section>
      </div>
    </template>
  </PageView>
</template>
