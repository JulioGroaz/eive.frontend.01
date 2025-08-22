<template>
    <form @submit.prevent="submit" class="contact-form">
      <input v-model="form.name" placeholder="Nome" required />
      <input v-model="form.email" type="email" placeholder="Email" required />
      <textarea v-model="form.message" placeholder="Messaggio" required />
  
      <button :disabled="loading">{{ loading ? 'Invio…' : 'Invia' }}</button>
  
      <p v-if="ok">✅ Messaggio inviato!</p>
      <p v-if="error">❌ {{ error }}</p>
    </form>
  </template>
  
  <script setup>
  import { reactive, ref } from 'vue'
  import api from '@/lib/api'
  
  const form = reactive({ name:'', email:'', message:'' })
  const loading = ref(false)
  const ok = ref(false)
  const error = ref('')
  
  async function submit() {
    error.value = ''; ok.value = false; loading.value = true
    try {
      await api.post('/contact', form)
      ok.value = true
      Object.assign(form, { name:'', email:'', message:'' })
    } catch (e) {
      error.value = e?.response?.data?.message || 'Errore invio.'
    } finally {
      loading.value = false
    }
  }
  </script>
  