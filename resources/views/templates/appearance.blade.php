<script>
    (() => {
        let saved;
        try { saved = JSON.parse(localStorage.getItem('hydrodactyl:appearance') || 'null'); } catch {}
        const mode = saved?.mode === 'light' || saved?.mode === 'system' ? saved.mode : 'dark';
        const root = document.documentElement;
        root.dataset.theme = mode === 'system' ? (window.matchMedia?.('(prefers-color-scheme: dark)').matches === false ? 'light' : 'dark') : mode;
        root.dataset.accent = ['panel', 'blue', 'green', 'violet', 'orange', 'rose'].includes(saved?.accent) ? saved.accent : 'panel';
        root.dataset.palette = ['materialyou', 'neutral', 'obsidian', 'dracula', 'nord', 'red', 'blue', 'yellow', 'green', 'violet', 'mocha'].includes(saved?.palette) ? saved.palette : 'materialyou';
        root.style.colorScheme = root.dataset.theme;
    })();
</script>
<style>
    html[data-palette="materialyou"]:not([data-theme="light"]) {
        --color-bg: #17151d;
        --color-canvas: #121116;
        --color-primary: #eae6f2;
    }
    html[data-theme="light"][data-palette="materialyou"] {
        --color-bg: #f7f2fa;
        --color-canvas: #fef7ff;
        --color-primary: #1d1b20;
    }
    html[data-theme="light"]:not([data-palette="materialyou"]) {
        --color-bg: #fafafa;
        --color-canvas: #fafafa;
        --color-primary: #27272a;
    }
</style>
