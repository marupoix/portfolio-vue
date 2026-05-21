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
              <input v-model="name" id="fullName" class="form-control form-control-custom rounded-4 px-4 py-3" placeholder="John Doe" type="text" required />
            </div>
          </div>
          <div class="col-md-6">
            <div class="mb-3">
              <label for="emailAddr" class="small text-uppercase tracking-wider text-on-surface-variant ms-3 mb-2 d-block">Email Address</label>
              <input v-model="email" id="emailAddr" class="form-control form-control-custom rounded-4 px-4 py-3" placeholder="john@domain.com" type="email" required />
            </div>
          </div>
          <div class="col-12">
            <div class="mb-3">
              <label for="inquiryMsg" class="small text-uppercase tracking-wider text-on-surface-variant ms-3 mb-2 d-block">Your Inquiry</label>
              <textarea v-model="message" id="inquiryMsg" class="form-control form-control-custom rounded-4 px-4 py-3" placeholder="Tell me about your project..." rows="5" required></textarea>
            </div>
          </div>
          <div class="d-flex justify-content-center">
            <div class="mt-2" ref="recaptchaContainer"></div>
          </div>
          <div class="col-12 text-center pt-3">
            <button class="btn btn-primary-custom px-5 py-3 rounded-pill fw-bold fs-5 shadow-lg" type="submit" :disabled="isLoading">
              {{isLoading ? "Sending..." : "Send Message"}}
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeMount } from 'vue';

import { Notyf } from 'notyf';
import 'notyf/notyf.min.css';

const notyf = new Notyf();

const WEB3FORMS_ACCESS_KEY = "4a96911d-769c-40ef-a21e-569413295642";

const subject = "New message from Portfolio Contact Form";

const name = ref("");
const email = ref("");
const message = ref("");

const isLoading = ref(false);

const handleSubmit = async () => {
  isLoading.value = true;

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: subject,
        name: name.value,
        email: email.value,
        message: message.value
      })
    });

    const result = await response.json();

    if(result.success) {
      console.log(result)

      isLoading.value = false;
      notyf.success("Message sent!");
    }
  } catch(error) {
    console.log(error);

    isLoading.value = false;
    notyf.error("Failed to send message");
  } finally {
		resetRecaptcha();
	}
};

const SITE_KEY = '6LfEUPUsAAAAAE7rRLyBEXnjepV7QucV0lbucxX9';

const recaptchaContainer = ref(null);
const recaptchaWidgetId = ref(null);
const recaptchaToken = ref('');


function onRecaptchaSuccess(token) {
  recaptchaToken.value = token;
}

function onRecaptchaExpired() {
  recaptchaToken.value = '';
}

function renderRecaptcha() {
  if(!window.grecaptcha) {
    console.error('reCAPTCHA not loaded');
    return;
  }

  recaptchaWidgetId.value = window.grecaptcha.render(recaptchaContainer.value, {
    sitekey: SITE_KEY,
    size: 'normal',
    callback: onRecaptchaSuccess,
    'expired-callback': onRecaptchaExpired
  });
}

function resetRecaptcha() {
  if(recaptchaWidgetId.value !== null) {
    window.grecaptcha.reset(recaptchaWidgetId.value);
    recaptchaToken.value = '';
  }
}

onMounted(() => {
  const interval = setInterval(() => {
    if(window.grecaptcha && window.grecaptcha.render) {
      renderRecaptcha();
      clearInterval(interval)
    }
  }, 100);

  onBeforeMount(() => {
    clearInterval(interval);
  });
})

</script>