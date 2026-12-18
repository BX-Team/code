<script setup lang="ts">
const { t, locale } = useI18n();
const path = useBarePath();
const sitePath = useSitePath();

const { data: page } = await useAsyncData(
  () => `legal:${path.value}`,
  () => queryCollection('legal').path(path.value).first(),
);

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found' });
}

useHead({
  title: () => page.value?.title,
  meta: [{ name: 'description', content: () => page.value?.description }],
});

const documents = computed(() => [
  { path: '/legal/terms-of-use', label: t('legal.terms') },
  { path: '/legal/privacy-policy', label: t('legal.privacy') },
]);

const updated = computed(() =>
  new Intl.DateTimeFormat(locale.value === 'ru' ? 'ru-RU' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(page.value?.updated ?? 0),
  ),
);
</script>

<template>
	<PageShell>
		<main v-if="page" class="legal">
			<nav class="legal__tabs" :aria-label="$t('legal.label')">
				<NuxtLink v-for="doc in documents" :key="doc.path" :to="sitePath(doc.path)" active-class="" exact-active-class="on">
					{{ doc.label }}
				</NuxtLink>
			</nav>

			<article lang="en">
				<h1 class="legal__title">{{ page.title }}</h1>
				<p class="legal__meta" :lang="locale">
					{{ $t('legal.updated', { date: updated }) }}
					<template v-if="locale !== 'en'"> · {{ $t('legal.englishOnly') }}</template>
				</p>
				<ContentRenderer :value="page" class="legal__body" />
			</article>
		</main>
	</PageShell>
</template>

<style scoped>
.legal {
	max-width: calc(720px + 2 * var(--s-4));
	margin: 0 auto;
	padding: var(--s-8) var(--s-4) 0;
	overflow-wrap: break-word;
}

.legal__tabs {
	display: flex;
	flex-wrap: wrap;
	gap: 0 var(--s-5);
	margin-bottom: var(--s-8);
	border-bottom: 1px solid var(--line);
}

.legal__tabs a {
	display: inline-flex;
	align-items: center;
	min-height: 44px;
	margin-bottom: -1px;
	border-bottom: 2px solid transparent;
	font: 500 14px/1.4 var(--font-sans);
	color: var(--dim);
}

.legal__tabs a:hover {
	color: var(--fg-hi);
}

.legal__tabs a.on {
	border-color: var(--accent);
	color: var(--fg-hi);
}

.legal__title {
	margin: 0 0 var(--s-3);
	font: 700 36px/1.15 var(--font-sans);
	letter-spacing: -0.03em;
	color: var(--fg-hi);
}

.legal__meta {
	margin: 0 0 var(--s-8);
	font: 400 14px/1.5 var(--font-sans);
	color: var(--mute);
}

.legal__body :deep(h2) {
	margin: 44px 0 14px;
	font: 700 22px/1.3 var(--font-sans);
	letter-spacing: -0.02em;
	color: var(--fg-hi);
	scroll-margin-top: 80px;
}

.legal__body :deep(h3) {
	margin: 28px 0 10px;
	font: 600 17px/1.35 var(--font-sans);
	color: var(--fg-hi);
	scroll-margin-top: 80px;
}

.legal__body :deep(p),
.legal__body :deep(li) {
	font: 400 15px/1.65 var(--font-sans);
	color: var(--fg);
}

.legal__body :deep(p) {
	margin: 0 0 16px;
}

.legal__body :deep(strong) {
	font-weight: 600;
	color: var(--fg-hi);
}

.legal__body :deep(ul) {
	margin: 0 0 18px;
	padding-left: 20px;
	list-style: square;
}

.legal__body :deep(li) {
	padding: 3px 0;
}

.legal__body :deep(li)::marker {
	color: var(--accent);
}

.legal__body :deep(p a),
.legal__body :deep(li a) {
	color: var(--accent);
	text-decoration: underline;
	text-underline-offset: 3px;
}

.legal__body :deep(table) {
	display: block;
	overflow-x: auto;
	margin: 0 0 22px;
	border-collapse: collapse;
	font: 400 14px/1.5 var(--font-sans);
	color: var(--fg);
}

.legal__body :deep(th),
.legal__body :deep(td) {
	min-width: 130px;
	padding: 10px 14px 10px 0;
	border-bottom: 1px solid var(--line);
	text-align: left;
	vertical-align: top;
}

.legal__body :deep(th) {
	font-weight: 600;
	color: var(--mute);
}

@media (max-width: 640px) {
	.legal__title {
		font-size: 28px;
	}
}
</style>
