<script setup lang="ts">
import { onMounted } from 'vue'
import SwaggerUI from 'swagger-ui-dist/swagger-ui-es-bundle'
import 'swagger-ui-dist/swagger-ui.css'
import PageView from './PageView.vue'
import PageHeader from '@/components/layout/PageHeader.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCode, faDownload } from '@fortawesome/free-solid-svg-icons'
import { api, apiRequest, fetchAPI } from '@/api'

onMounted(async () => {
  let openapi = await fetchAPI<{ [key: string]: object }>(apiRequest(api.endpoints.openApi))

  if (openapi) {
    openapi.servers = [
      {
        url: `${window.location.protocol}//${window.location.hostname}:${window.location.port}`,
      },
    ]
  }

  SwaggerUI({
    dom_id: '#swagger-ui',
    spec: openapi,
  })
})
</script>

<template>
  <PageView>
    <template v-slot:content>
      <PageHeader
        :icon="faCode"
        title="API"
        description="Submit samples, follow their status and download logs, PCAPs and MISP events from your own tools."
      >
        <template #actions>
          <a
            :href="api.endpoints.openApi.path"
            download="openapi.json"
            class="btn-secondary inline-flex items-center gap-2 rounded-lg px-5 py-2.5"
          >
            <FontAwesomeIcon :icon="faDownload" /> OpenAPI JSON
          </a>
        </template>
      </PageHeader>
      <div class="pb-28">
        <div id="swagger-ui" class="bg-white rounded-xl pb-2"></div>
      </div>
    </template>
  </PageView>
</template>
