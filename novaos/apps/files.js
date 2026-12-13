// Independent lazy-loaded entry point for the files app.
export function mount(root, runtime) {
  return runtime.renderLegacy('files', root) || (() => {});
}
