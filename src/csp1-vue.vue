<template>
  <div class="bg-background text-on-surface font-body">
    <NavbarComponent :active-section="activeSection" />
    
    <main>
      <Hero :scroll-y="scrollY" />
      <TechStack />
      <Projects @view-details="openProjectModal" />
      <Contact />
    </main>

    <AppFooter />
    
    <ProjectModal :project="selectedProject" ref="modalComponent" />
    <BackToTop :scroll-y="scrollY" />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import NavbarComponent from './components/NavbarComponent.vue';
import Hero from './components/Hero.vue';
import TechStack from './components/TechStack.vue';
import Projects from './components/Projects.vue';
import Contact from './components/Contact.vue';
import AppFooter from './components/AppFooter.vue';
import ProjectModal from './components/ProjectModal.vue';
import BackToTop from './components/BackToTop.vue';

const scrollY = ref(0);
const activeSection = ref('landing');
const selectedProject = ref(null);
const modalComponent = ref(null);

const handleScroll = () => {
  scrollY.value = window.scrollY;
  
  // Scrollspy logic
  const sections = ['landing', 'tools', 'projects', 'contact'];
  for (const section of sections) {
    const el = document.getElementById(section);
    if (el && window.scrollY >= el.offsetTop - 150) {
      activeSection.value = section;
    }
  }
};

const openProjectModal = (project) => {
  selectedProject.value = project;
  modalComponent.value.show();
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>