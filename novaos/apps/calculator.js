// Independent lazy-loaded entry point for the calculator app.
export function mount(root, runtime) {
  return runtime.renderLegacy('calculator', root) || (() => {});
}
