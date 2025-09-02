<template>
    <form @submit.prevent="submit" class="contact-form">
        <input v-model="form.name" placeholder="Nome" required />
        <input v-model="form.email" type="email" placeholder="Email" required />
        <textarea v-model="form.message" placeholder="Messaggio" required />
        <!-- Honeypot anti-bot -->
        <input v-model="form.hp" type="text" class="hp" tabindex="-1" autocomplete="off" />

        <label class="consent">
            <input type="checkbox" v-model="form.consent" required />
            Acconsento al trattamento dei dati (privacy).
        </label>

        <button :disabled="loading">{{ loading ? 'Invio…' : 'Invia' }}</button>

        <p v-if="ok" class="ok">✅ Messaggio inviato!</p>
        <p v-if="error" class="err">❌ {{ error }}</p>
    </form>
</template>

<script setup>
import { reactive, ref } from 'vue'
import api from '@/lib/api'

const form = reactive({ name: '', email: '', message: '', hp: '', consent: false })
const loading = ref(false)
const ok = ref(false)
const error = ref('')

async function submit() {
    error.value = ''; ok.value = false; loading.value = true
    try {
        await api.post('/contact', form)
        ok.value = true
        Object.assign(form, { name: '', email: '', message: '', hp: '', consent: false })
    } catch (e) {
        error.value = e?.response?.data?.message || 'Impossibile inviare il messaggio.'
    } finally {
        loading.value = false
    }
}
</script>

<style scoped>
.contact-form {
    display: grid;
    gap: .75rem;
    min-width: min(90vw, 520px);
    margin: 1rem auto;
    text-align: left;
}

.hp {
    position: absolute;
    left: -9999px;
}

.ok {
    color: #0f5132;
}

.err {
    color: #842029;
}
</style>