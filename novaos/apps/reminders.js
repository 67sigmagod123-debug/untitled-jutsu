// Independent lazy-loaded entry point for the reminders app.
export function mount(root, runtime) {
  return runtime.renderLegacy('reminders', root) || (() => {});
}
