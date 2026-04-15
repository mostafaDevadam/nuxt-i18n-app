<template>
  <nav class="mt-3 w-full px-2 py-2">
    <ul class="flex flex-row gap-5 justify-center">
      <li><NuxtLink to="/home" class="hover:underline">{{$t("nav.home")}}</NuxtLink></li>
      <li><NuxtLink to="about" class="hover:underline">{{$t("nav.about")}}</NuxtLink></li>
      <li><NuxtLink to="/contact" class="hover:underline">{{$t("nav.contact")}}</NuxtLink></li>

      <li>
        <select
          v-model="select_lang"
          @change="switchLocale"
          name="lang"
          id="lang"
          class="bg-transparent w-60 px-2 py-1 rounded-lg border"
        >
          <option value="en">English</option>
          <option value="ar">العربية</option>
        </select>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
const select_lang = ref<"en" | "ar">("en");

const { locale, setLocale } = useI18n();

const switchLocale = (e: any) => {
  console.log("select_lang", e.target.value, select_lang.value);
  setLocale(e.target.value);
  console.log("locale", locale.value);
};
</script>

<style scoped></style>
