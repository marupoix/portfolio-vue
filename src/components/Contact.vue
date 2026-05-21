<template>
  <section id="contact" class="py-section px-3 tonal-transition">
    <div class="container">
      <div class="text-center mb-5">
        <span class="text-primary font-label small tracking-widest text-uppercase d-block mb-3">Collaboration</span>
        <h2 class="font-headline display-5 fw-bold mb-4">Let's craft something remarkable.</h2>
      </div>
      <div class="liquid-glass ghost-border p-4 p-md-5 rounded-5">
        <form class="row g-4" @submit.prevent="handleSubmit">
          <div class="col-md-6">
            <div class="mb-3">
              <label for="fullName" class="small text-uppercase tracking-wider text-on-surface-variant ms-3 mb-2 d-block">Full Name</label>
              <input v-model="formData.name" id="fullName" class="form-control form-control-custom rounded-4 px-4 py-3" placeholder="John Doe" type="text" required />
            </div>
          </div>
          <div class="col-md-6">
            <div class="mb-3">
              <label for="emailAddr" class="small text-uppercase tracking-wider text-on-surface-variant ms-3 mb-2 d-block">Email Address</label>
              <input v-model="formData.email" id="emailAddr" class="form-control form-control-custom rounded-4 px-4 py-3" placeholder="john@domain.com" type="email" required />
            </div>
          </div>
          <div class="col-12">
            <div class="mb-3">
              <label for="inquiryMsg" class="small text-uppercase tracking-wider text-on-surface-variant ms-3 mb-2 d-block">Your Inquiry</label>
              <textarea v-model="formData.message" id="inquiryMsg" class="form-control form-control-custom rounded-4 px-4 py-3" placeholder="Tell me about your project..." rows="5" required></textarea>
            </div>
          </div>
          <div class="col-12 text-center pt-3">
            <button class="btn btn-primary-custom px-5 py-3 rounded-pill fw-bold fs-5 shadow-lg" type="submit">
              Send Inquiry
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';

const formData = ref({
  name: '',
  email: '',
  message: ''
});

const handleSubmit = () => {
  // Replace this with your actual form submission logic (e.g., EmailJS or Formspree)
  console.log('Form Submitted:', formData.value);
  alert(`Thank you, ${formData.value.name}! Your message has been "sent" (logged to console).`);
  
  // Reset form
  formData.value = { name: '', email: '', message: '' };
};
</script>