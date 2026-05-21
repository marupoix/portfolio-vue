<template>
  <section id="tools" class="py-section px-3 bg-surface-container-low">
    <div class="container-xl">
      <div class="mb-5 text-center text-md-start">
        <span class="text-primary font-label small tracking-widest text-uppercase d-block mb-3">Stack & Ecosystem</span>
        <h2 class="font-headline display-5 fw-bold">Tools & Tech Stack</h2>
      </div>
      <div class="row g-4">
        <!-- Loop through each technology category -->
        <div v-for="(stack, index) in techStack" :key="index" class="col-lg-4 col-md-6">
          <div class="liquid-glass ghost-border p-5 rounded-5 h-100 d-flex flex-column gap-4 card-hover">
            <div :class="['icon-box rounded-4 d-flex align-items-center justify-content-center', stack.bgClass]">
              <span class="material-symbols-outlined fs-2" :class="stack.iconClass" aria-hidden="true">
                {{ stack.icon }}
              </span>
            </div>
            <h3 class="font-headline h4 fw-bold">{{ stack.title }}</h3>
            <p class="text-on-surface-variant lh-lg">{{ stack.desc }}</p>
            <div class="mt-auto d-flex flex-wrap gap-2 pt-3">
              <span v-for="tag in stack.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { techStack } from '../data/portfolioData.js';
</script>