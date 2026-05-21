<template>
  <div class="modal fade" id="projectModal" tabindex="-1" ref="modalElement">
    <div class="modal-dialog modal-dialog-centered modal-md">
      <div class="modal-content liquid-glass ghost-border rounded-5 overflow-hidden" v-if="project">
        <div class="modal-header border-0 px-4 py-4">
          <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body p-4 pt-0">
          <div class="rounded-4 overflow-hidden mb-4 shadow-lg border border-secondary border-opacity-10">
            <img :src="project.image" :alt="project.title" class="img-fluid w-100 object-fit-cover" style="max-height: 300px;">
          </div>
          <h2 class="font-headline h3 fw-bold text-primary mb-3">{{ project.title }}</h2>
          <p class="text-on-surface-variant fs-6 lh-lg">{{ project.desc }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { Modal } from 'bootstrap';

defineProps(['project']);
const modalElement = ref(null);
let bsModal = null;

onMounted(() => {
  bsModal = new Modal(modalElement.value);
});

const show = () => bsModal.show();
const hide = () => bsModal.hide();

defineExpose({ show, hide });
</script>