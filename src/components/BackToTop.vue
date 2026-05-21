<template>
  <button 
    id="btn-back-to-top" 
    :class="['btn-scroll-top liquid-glass ghost-border rounded-circle', { show: scrollY > 400 }]" 
    @click="scrollToTop"
    aria-label="Scroll back to top"
  >
    <span class="material-symbols-outlined" aria-hidden="true">expand_less</span>
  </button>
</template>

<script setup>
defineProps({
  scrollY: {
    type: Number,
    default: 0
  }
});

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};
</script>