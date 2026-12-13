// Independent lazy-loaded entry point for the calendar app.
export function mount(root, runtime) {
  return runtime.renderLegacy('calendar', root) || (() => {});
}
