<template>
  <utrecht-heading :level="2">Analytics</utrecht-heading>

  <utrecht-alert v-if="success" type="ok">
    {{ success }}
  </utrecht-alert>

  <simple-spinner v-if="isFetching" />

  <utrecht-alert v-else-if="error && !data" type="error">
    <p>{{ errorMessages[0] }}</p>

    <utrecht-button type="button" :appearance="'primary-action-button'" @click="get()"
      >Ga terug</utrecht-button
    >
  </utrecht-alert>

  <form v-else-if="analytics" class="utrecht-form" @submit.prevent="submit">
    <utrecht-alert v-if="error" type="error">
      <utrecht-paragraph v-for="message in errorMessages" :key="message">{{
        message
      }}</utrecht-paragraph>
    </utrecht-alert>

    <utrecht-form-field>
      <utrecht-form-label for="analytics-tool">Analytics-tool</utrecht-form-label>

      <utrecht-select
        id="analytics-tool"
        v-model="analytics.tool"
        :options="toolOptions"
        @update:model-value="clear"
      />
    </utrecht-form-field>

    <template v-if="analytics.tool !== 'None'">
      <utrecht-form-field v-if="analytics.tool === 'Siteimprove'">
        <utrecht-form-label for="analytics-url">Scriptadres</utrecht-form-label>

        <utrecht-textbox
          id="analytics-url"
          :model-value="SITEIMPROVE_URL"
          disabled
          aria-describedby="analytics-url-hint"
        />

        <utrecht-paragraph id="analytics-url-hint"
          >Siteimprove is een vaste online dienst, dit adres staat vast en kan niet worden
          aangepast.</utrecht-paragraph
        >
      </utrecht-form-field>

      <utrecht-form-field v-else>
        <utrecht-form-label for="analytics-url"
          >URL van de {{ analytics.tool }}-instantie</utrecht-form-label
        >

        <utrecht-textbox
          id="analytics-url"
          v-model.trim="analytics.url"
          placeholder="https://"
          pattern="https://.*"
          required
          aria-describedby="analytics-url-error"
        />

        <span id="analytics-url-error" class="form-error"
          >De opgegeven waarde is geen valide URL. Let op dat de URL moet beginnen met
          https://.</span
        >
      </utrecht-form-field>

      <utrecht-form-field v-if="analytics.tool === 'Matomo' || analytics.tool === 'Siteimprove'">
        <utrecht-form-label for="analytics-identifier">{{ numericId.label }}</utrecht-form-label>

        <utrecht-textbox
          id="analytics-identifier"
          v-model.trim="analytics.identifier"
          pattern="[1-9][0-9]{0,8}"
          required
          aria-describedby="analytics-identifier-error"
        />

        <span id="analytics-identifier-error" class="form-error">{{ numericId.error }}</span>
      </utrecht-form-field>

      <utrecht-form-field v-else>
        <utrecht-form-label for="analytics-identifier">Script-ID</utrecht-form-label>

        <utrecht-textbox
          id="analytics-identifier"
          v-model.trim="analytics.identifier"
          placeholder="pa-AbC123"
          pattern="pa-[A-Za-z0-9_\-]{1,64}"
          required
          aria-describedby="analytics-identifier-error"
        />

        <span id="analytics-identifier-error" class="form-error"
          >De script-ID is verplicht en begint met pa- (bijvoorbeeld pa-AbC123), zoals in het script
          van Plausible.</span
        >
      </utrecht-form-field>

      <utrecht-paragraph v-if="analytics.tool === 'Siteimprove'"
        ><strong
          >Let op: schakel eerst "Cookieless Tracking" in het Siteimprove-account in (Analytics
          Settings). Het portaal kan dit niet afdwingen: zonder deze instelling plaatst Siteimprove
          cookies.</strong
        ></utrecht-paragraph
      >
    </template>

    <utrecht-form-field class="form-actions">
      <utrecht-button
        type="button"
        :appearance="'secondary-action-button'"
        :disabled="!isModified"
        @click="sync()"
        >Annuleren</utrecht-button
      >

      <utrecht-button type="submit" :appearance="'primary-action-button'">Opslaan</utrecht-button>
    </utrecht-form-field>
  </form>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useCloned } from "@vueuse/core";
import { useFetchApi } from "@/api";
import SimpleSpinner from "@/components/SimpleSpinner.vue";
import UtrechtAlert from "@/components/UtrechtAlert.vue";
import { SITEIMPROVE_URL } from "@/analytics/siteimprove";

type Analytics = {
  tool: "None" | "Matomo" | "Plausible" | "Siteimprove";
  url: string;
  identifier: string;
};

const toolOptions = [
  { label: "Geen", value: "None" },
  { label: "Matomo", value: "Matomo" },
  { label: "Plausible CE", value: "Plausible" },
  { label: "Siteimprove", value: "Siteimprove" }
];

const numericId = computed(() =>
  analytics.value?.tool === "Siteimprove"
    ? { label: "Account-ID", error: "Het account-ID is verplicht en moet een getal zijn." }
    : { label: "Site-ID", error: "Het site-ID is verplicht en moet een getal zijn." }
);

const DEFAULT_ERROR = "Er is een fout opgetreden.";

const success = ref<string | null>(null);

const {
  data,
  isFetching,
  error,
  get: getAnalytics,
  put: putAnalytics
} = useFetchApi(() => "/api/beheer/analytics", {
  async onFetchError(ctx) {
    try {
      if (ctx.response) ctx.error = await ctx.response.json();
      return ctx;
    } catch {
      return ctx;
    }
  }
}).json<Analytics>();

const { cloned: analytics, isModified, sync } = useCloned(data);

const errorMessages = computed(() => {
  const { errors, message } = (error.value ?? {}) as {
    errors?: Record<string, string[]>;
    message?: string;
  };

  const messages = Object.values(errors ?? {}).flat();

  return messages.length ? messages : [message ?? DEFAULT_ERROR];
});

const get = () => getAnalytics().execute();

const clear = () => {
  if (!analytics.value) return;

  analytics.value.url = "";
  analytics.value.identifier = "";
};

const submit = () =>
  putAnalytics(analytics)
    .execute()
    .then(() => {
      if (!error.value) {
        success.value =
          "Opslaan is gelukt. De wijzigingen kunnen tot enkele minuten duren om overal door te werken.";

        setTimeout(() => (success.value = null), 10_000);
      }
    });
</script>
