// Independent lazy-loaded entry point for the settings app.
export function mount(root, runtime) {
  return runtime.renderLegacy('settings', root) || (() => {});
}
