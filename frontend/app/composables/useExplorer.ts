// 探索型ナビゲーション（components/Explorer.vue）の開閉状態
export function useExplorer() {
    const isOpen = useState('explorer-open', () => false);
    /** 幕が広がり始める位置（開くボタンの中心） */
    const origin = useState('explorer-origin', () => ({ x: 0, y: 0 }));

    const open = (from?: HTMLElement | null) => {
        if (from) {
            const r = from.getBoundingClientRect();
            origin.value = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        }
        isOpen.value = true;
    };
    const close = () => { isOpen.value = false; };

    return { isOpen, origin, open, close };
}
