<template>
  <nav id="navbar" class="navbar navbar-expand-md fixed-top py-3">
    <div class="container-fluid px-md-5">
      <a class="navbar-brand d-flex align-items-center gap-3" href="#landing">
        <span class="material-symbols-outlined text-primary">blur_on</span>
        <span class="text-primary fw-bold font-headline tracking-tight fs-4">Nathaniel Rosell</span>
      </a>
      <button class="navbar-toggler border-0 text-primary" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="material-symbols-outlined">menu</span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto gap-md-4 align-items-center">
          <li v-for="link in navLinks" :key="link.id" class="nav-item">
            <a :class="['nav-link nav-link-custom', { active: activeSection === link.id }]" :href="link.href">
              {{ link.name }}
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
defineProps(['activeSection']);
const navLinks = [
  { name: 'Home', href: '#landing', id: 'landing' },
  { name: 'Tools', href: '#tools', id: 'tools' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Contact', href: '#contact', id: 'contact' }
];
</script>