<template>
  <section id="landing" class="position-relative min-vh-100 d-flex flex-column align-items-center justify-content-center pt-5 pb-5 px-3 overflow-hidden">
    <!-- Parallax Glows -->
    <div class="bg-parallax-glow glow-1 animate-float" :style="{ marginTop: scrollY * 0.2 + 'px' }"></div>
    <div class="bg-parallax-glow glow-2 animate-float-delayed" 
         :style="{ marginBottom: scrollY * 0.15 + 'px', marginRight: scrollY * 0.05 + 'px' }"></div>
    
    <div class="container text-center z-10">
      <div class="position-relative d-inline-block mb-5">
        <div class="profile-img-wrapper rounded-circle p-1 primary-gradient mx-auto">
          <img alt="Nathaniel Rosell" class="w-100 h-100 object-fit-cover rounded-circle bg-surface-container-high" src="/img/2x2.webp"/>
        </div>
      </div>
      <h1 class="font-headline display-3 fw-extrabold tracking-tight mb-4">Nathaniel Rosell</h1>
      <h2 class="font-headline fw-extrabold tracking-tight mb-4">
        Full Stack <span class="primary-gradient-text">Web Developer</span>
      </h2>
      <p class="text-on-surface-variant fs-5 mx-auto mb-5 fw-light lh-lg">
        Digital Curator & Fullstack Architect specialized in building immersive, high-performance interfaces.
      </p>
      <div class="d-flex flex-column flex-sm-row gap-3 justify-content-center">
        <a href="/img/resume.pdf" target="_blank" class="btn btn-primary-custom px-5 py-3 rounded-pill fw-bold d-flex align-items-center justify-content-center gap-2">
          <span class="material-symbols-outlined">description</span> <span>Resume</span>
        </a>
        <a href="#projects" class="btn btn-glass-custom px-5 py-3 rounded-pill fw-bold">View Projects</a>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps(['scrollY']);
</script>