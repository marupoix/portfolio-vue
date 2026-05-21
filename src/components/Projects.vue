<template>
  <section id="projects" class="py-section px-3">
    <div class="container-xl">
      <div class="mb-5">
        <span class="text-primary small tracking-widest text-uppercase d-block mb-3">Curated Work</span>
        <h2 class="font-headline display-5 fw-bold">Selected Projects</h2>
      </div>

      <div class="row g-5">
        <div v-for="project in projectList" :key="project.id" :class="project.size === 'large' ? 'col-md-8' : 'col-md-4'">
          <div class="project-card group cursor-pointer" @click="$emit('view-details', project)">
            <div :class="['position-relative overflow-hidden rounded-5 bg-surface-container-high mb-4 ratio', project.size === 'large' ? 'ratio-16x10' : 'ratio-10x12']">
              <img :src="project.image" :alt="project.title" class="img-fluid object-fit-cover transition-transform"/>
              <div v-if="project.size === 'large'" class="project-overlay d-flex flex-column justify-content-end p-5">
                <span class="text-primary small text-uppercase fw-bold">{{ project.tag }}</span>
                <h4 class="h3 fw-bold font-headline text-white">{{ project.title }}</h4>
              </div>
            </div>
            <div class="px-2">
              <h3 :class="[project.size === 'large' ? 'h3' : 'h4', 'fw-bold font-headline mb-2']">{{ project.title }}</h3>
              <p class="text-on-surface-variant">{{ project.shortDesc }} <span class="text-primary small">View Details</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { projectList } from '../data/portfolioData.js';
defineEmits(['view-details']);
</script>