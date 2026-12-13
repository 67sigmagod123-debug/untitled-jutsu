// Independent lazy-loaded entry point for the notes app.
export function mount(root, runtime) {
  return runtime.renderLegacy('notes', root) || (() => {});
}
