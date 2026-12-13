// Independent lazy-loaded entry point for the terminal app.
export function mount(root, runtime) {
  return runtime.renderLegacy('terminal', root) || (() => {});
}
