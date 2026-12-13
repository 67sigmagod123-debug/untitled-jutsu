// Independent lazy-loaded entry point for the browser app.
export function mount(root, runtime) {
  return runtime.renderLegacy('browser', root) || (() => {});
}
