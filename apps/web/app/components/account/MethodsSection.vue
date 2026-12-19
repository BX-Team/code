<script setup lang="ts">
import { Mail } from '@lucide/vue';
import { computed, onMounted, ref } from 'vue';
import discordSvgRaw from '~/assets/external/discord.svg?raw';
import githubSvgRaw from '~/assets/external/github.svg?raw';
import { auth } from '~/lib/auth';

defineProps<{ email: string }>();

type Provider = 'discord' | 'github';

const PROVIDERS: { id: Provider; name: string; icon: string }[] = [
  { id: 'discord', name: 'Discord', icon: discordSvgRaw },
  { id: 'github', name: 'GitHub', icon: githubSvgRaw },
];

/** Provider id to Better Auth's own account id, which unlinking takes. */
const linked = ref<Map<string, string> | null>(null);
const busy = ref('');
const changing = ref(false);
const { refresh } = useAccountData();
const notify = useNotify();

const { t } = useI18n();
const sitePath = useSitePath();
const route = useRoute();
const returned = computed(() => (typeof route.query.error === 'string' ? t('account.methods.returned') : ''));

onMounted(load);

async function load() {
  const { data } = await auth.listAccounts();
  linked.value = new Map((data ?? []).map(account => [account.providerId, account.id]));
}

async function connect(provider: Provider) {
  busy.value = provider;
  const { error: failed } = await auth.linkSocial({
    provider,
    callbackURL: `${location.origin}${sitePath('/account/security')}`,
    errorCallbackURL: `${location.origin}${sitePath('/account/security')}`,
  });
  if (failed) {
    busy.value = '';
    notify.error(failed);
  }
}

async function disconnect(provider: Provider) {
  const accountId = linked.value?.get(provider);
  if (!accountId) return;
  busy.value = provider;
  const { error: failed } = await auth.unlinkAccount({ accountId });
  busy.value = '';
  if (failed) {
    notify.error(failed);
    return;
  }
  await Promise.all([load(), refresh()]);
}
</script>

<template>
	<AccountSection id="methods" :title="$t('account.methods.title')" :lead="$t('account.methods.lede')">
		<ul class="list">
			<li>
				<span class="mark"><Mail :size="18" :stroke-width="1.7" /></span>
				<div class="grow">
					<span class="name">{{ $t('account.methods.emailCode') }}</span>
					<span class="sub">{{ email }}</span>
				</div>
				<div class="actions">
					<button type="button" class="btn small" :disabled="changing" @click="changing = true">
						{{ $t('account.methods.change') }}
					</button>
				</div>
			</li>
			<li v-for="provider in PROVIDERS" :key="provider.id">
				<span class="mark" aria-hidden="true" v-html="provider.icon" />
				<div class="grow">
					<span class="name">{{ provider.name }}</span>
					<span class="sub">{{ linked?.has(provider.id) ? $t('account.methods.connected') : $t('account.methods.notConnected') }}</span>
				</div>
				<div v-if="linked" class="actions">
					<button
						v-if="linked.has(provider.id)"
						type="button"
						class="btn quiet small danger"
						:disabled="busy === provider.id"
						@click="disconnect(provider.id)"
					>
						{{ $t('account.methods.disconnect') }}
						</button>
					<button v-else type="button" class="btn small" :disabled="busy === provider.id" @click="connect(provider.id)">
						{{ $t('account.methods.connect') }}
						</button>
				</div>
			</li>
		</ul>
		<AccountEmailChange v-if="changing" :email="email" @close="changing = false" />
		<p v-if="returned" class="hint bad" role="alert">{{ returned }}</p>
	</AccountSection>
</template>

<style scoped>
.mark {
	display: grid;
	flex: none;
	place-items: center;
	width: 36px;
	height: 36px;
	border: 1px solid var(--line);
	border-radius: var(--r-2);
	background: var(--surface-card);
	color: var(--fg);
}

.mark :deep(svg) {
	width: 18px;
	height: 18px;
}
</style>
