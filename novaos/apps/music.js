// Independent lazy-loaded entry point for the music app.
export function mount(root, runtime) {
  return runtime.renderLegacy('music', root) || (() => {});
}
