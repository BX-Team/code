<script setup lang="ts">
import { computed, ref } from 'vue';
import { auth } from '~/lib/auth';

const props = defineProps<{ email: string }>();
const emit = defineEmits<{ close: [] }>();

const { t } = useI18n();
const errorText = useErrorText();
const notify = useNotify();

/** A code from the current address, then the new address, then a code from that one. */
const step = ref<'ask' | 'address' | 'confirm'>('ask');
const currentCode = ref('');
const address = ref('');
const newCode = ref('');
const busy = ref(false);
const error = ref('');

const {
  el: captchaEl,
  token: captcha,
  reset,
} = useTurnstile(() => {
  error.value = t('account.email.captcha');
});

const isCode = (value: string) => /^\d{6}$/.test(value.trim());
const next = computed(() => address.value.trim().toLowerCase());
const same = computed(() => next.value === props.email.toLowerCase());
const addressValid = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.value) && !same.value);

const ready = computed(() => {
  if (busy.value) return false;
  if (step.value === 'ask') return !!captcha.value;
  if (step.value === 'address') return isCode(currentCode.value) && addressValid.value;
  return isCode(newCode.value);
});

async function submit() {
  if (!ready.value) return;
  busy.value = true;
  error.value = '';
  const { error: failed } = await (step.value === 'ask'
    ? auth.emailOtp.sendVerificationOtp(
        { email: props.email, type: 'email-verification' },
        { headers: { 'x-captcha-response': captcha.value ?? '' } },
      )
    : step.value === 'address'
      ? auth.emailOtp.requestEmailChange({ newEmail: next.value, otp: currentCode.value.trim() })
      : auth.emailOtp.changeEmail({ newEmail: next.value, otp: newCode.value.trim() }));
  busy.value = false;
  if (step.value === 'ask') reset();
  if (failed) {
    error.value = errorText(failed);
    return;
  }
  if (step.value !== 'confirm') {
    step.value = step.value === 'ask' ? 'address' : 'confirm';
    return;
  }
  auth.$store.notify('$sessionSignal');
  notify.success(t('account.email.done', { email: next.value }));
  emit('close');
}

/** The current address's code is used up by the second step, so starting over asks for a new one. */
function restart() {
  step.value = 'ask';
  currentCode.value = '';
  newCode.value = '';
  error.value = '';
}
</script>

<template>
	<form class="form ec" @submit.prevent="submit">
		<template v-if="step === 'ask'">
			<p class="hint">{{ $t('account.email.ask', { email }) }}</p>
			<div ref="captchaEl" />
		</template>

		<template v-else-if="step === 'address'">
			<label class="label" for="email-current-code">{{ $t('account.email.currentCode', { email }) }}</label>
			<input
				id="email-current-code"
				v-model="currentCode"
				class="input code"
				autocomplete="one-time-code"
				inputmode="numeric"
				maxlength="6"
				placeholder="000000"
				required
			/>
			<label class="label" for="email-new">{{ $t('account.email.address') }}</label>
			<input
				id="email-new"
				v-model="address"
				class="input"
				type="email"
				autocomplete="email"
				inputmode="email"
				placeholder="you@example.com"
				required
			/>
			<p v-if="same" class="hint bad">{{ $t('account.email.same') }}</p>
		</template>

		<template v-else>
			<label class="label" for="email-new-code">{{ $t('account.email.newCode', { email: next }) }}</label>
			<input
				id="email-new-code"
				v-model="newCode"
				class="input code"
				autocomplete="one-time-code"
				inputmode="numeric"
				maxlength="6"
				placeholder="000000"
				required
			/>
			<p class="hint">{{ $t('account.email.noCode') }}</p>
		</template>

		<p v-if="error" class="hint bad" role="alert">{{ error }}</p>
		<div class="ec__actions">
			<button v-if="step !== 'ask'" type="button" class="btn quiet" :disabled="busy" @click="restart">
				{{ $t('account.email.restart') }}
			</button>
			<button type="button" class="btn quiet" @click="emit('close')">{{ $t('account.email.cancel') }}</button>
			<button type="submit" class="btn primary" :disabled="!ready">
				{{ busy ? $t('account.email.wait') : step === 'confirm' ? $t('account.email.change') : $t('account.email.send') }}
			</button>
		</div>
	</form>
</template>

<style scoped>
.ec {
	padding: var(--s-4);
	border: 1px solid var(--line);
	border-radius: var(--r-3);
}

.ec .label {
	overflow-wrap: anywhere;
}

.ec__actions {
	display: flex;
	flex-wrap: wrap;
	justify-content: flex-end;
	gap: var(--s-2);
}
</style>
