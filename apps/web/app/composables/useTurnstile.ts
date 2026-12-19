import { onBeforeUnmount, ref, watch } from 'vue';
import { mountTurnstile } from '~/lib/turnstile';

/** The bot check on a form: bind `el` to an empty element and send `token`; `reset` after every attempt, a token passes once. */
export function useTurnstile(failed: () => void) {
  const el = ref<HTMLElement>();
  const token = ref<string | null>(null);
  let widget: Awaited<ReturnType<typeof mountTurnstile>> | undefined;

  watch(
    el,
    async target => {
      widget?.remove();
      widget = undefined;
      token.value = null;
      if (!target) return;
      try {
        widget = await mountTurnstile(target, fresh => {
          token.value = fresh;
        });
      } catch {
        failed();
      }
    },
    { flush: 'post' },
  );

  onBeforeUnmount(() => widget?.remove());

  return { el, token, reset: () => widget?.reset() };
}
