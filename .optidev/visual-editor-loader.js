function c(t = {}) {
  const {
    cdnUrl: o,
    enableInProduction: l = !1
  } = t, i = process.env.VITE_VISUAL_EDITOR_CDN || o || "https://visual-editor.optidev.ai/index.js";
  return {
    name: "vite-plugin-visual-editor-loader",
    transformIndexHtml(r, d) {
      const n = d.server !== void 0;
      if (!n && !l)
        return r;
      let e;
      n ? e = process.env.VITE_VISUAL_EDITOR_DEV || i : e = i;
      const s = `
  <!-- OptiEdge Visual Editor (only loads when in iframe) -->
  <script type="module">
    // Only initialize if running in iframe
    if (window.self !== window.parent) {
      import('${e}')
        .then(module => {
          if (module.init) {
            module.init();
          }
        })
        .catch(err => {
          console.warn('[Visual Editor] Failed to load:', err);
        });
    }
  <\/script>`;
      return r.replace("</head>", `${s}
</head>`);
    }
  };
}
export {
  c as default,
  c as visualEditorLoader
};
