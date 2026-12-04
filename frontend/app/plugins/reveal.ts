import { registerSpeed, unregisterSpeed } from '~/lib/motion';

// v-reveal: 画面に入ったら .in を付ける（要素側に class="rv" を付けるとフェードイン）
// v-count:  画面に入ったら指定の数値までカウントアップ
// v-speed:  スクロールに合わせて縦にずらす（値が速さ。マイナスで逆向き）
export default defineNuxtPlugin((nuxtApp) => {
  const prefersReduced = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);

  let revealObserver: IntersectionObserver | undefined;
  const getRevealObserver = () => {
    revealObserver ??= new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        revealObserver!.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    return revealObserver;
  };

  nuxtApp.vueApp.directive<HTMLElement>('reveal', {
    getSSRProps: () => ({}),
    mounted(el) {
      if (prefersReduced()) {
        el.classList.add('in');
        return;
      }
      getRevealObserver().observe(el);
    },
    beforeUnmount(el) {
      revealObserver?.unobserve(el);
    },
  });

  nuxtApp.vueApp.directive<HTMLElement, number | string>('count', {
    getSSRProps: () => ({}),
    mounted(el, binding) {
      if (prefersReduced()) return;
      const raw = String(binding.value);
      const to = parseFloat(raw);
      const decimals = (raw.split('.')[1] || '').length;
      // 年号のような大きな数は直前から数える
      const from = to > 1000 ? to - 40 : 0;
      el.textContent = from.toFixed(decimals);
      const io = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const k = Math.min(1, (t - t0) / 1600);
          el.textContent = (from + (to - from) * (1 - Math.pow(1 - k, 4))).toFixed(decimals);
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, { threshold: 0.15 });
      io.observe(el);
    },
  });

  nuxtApp.vueApp.directive<HTMLElement, number>('speed', {
    getSSRProps: () => ({}),
    mounted(el, binding) {
      registerSpeed(el, Number(binding.value) || 0);
    },
    beforeUnmount(el) {
      unregisterSpeed(el);
    },
  });
});
