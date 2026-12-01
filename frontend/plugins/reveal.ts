// v-reveal: 画面に入ったら .in を付けてフェードイン（要素側に class="reveal" を付ける）
// v-count:  画面に入ったら 0 から指定の数値までカウントアップ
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
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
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
      const decimals = raw.includes('.') ? 1 : 0;
      el.textContent = '0';
      const io = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const k = Math.min(1, (t - t0) / 1600);
          el.textContent = (to * (1 - Math.pow(1 - k, 4))).toFixed(decimals);
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
      io.observe(el);
    },
  });
});
