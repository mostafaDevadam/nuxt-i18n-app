<template>
  <div class="min-h-screen bg-gray-950 text-white">
    <!-- Your Navbar here -->
    

    <!-- Page content goes here -->
    <main>
      <slot />
      <!-- ← This is very important! -->
    </main>
  </div>
</template>

<script setup>
const title = "Nuxt Minimal Starter";
</script>
