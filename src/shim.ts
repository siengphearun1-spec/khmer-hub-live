/**
 * Platform shim for process.env
 * Must be imported first to avoid crashes in modules that expect process.env
 */
if (typeof window !== 'undefined') {
  // @ts-ignore
  if (!window.process) window.process = { env: {} };
  // @ts-ignore
  if (!window.process.env) window.process.env = {};
  // @ts-ignore
  if (!window.global) window.global = window;
}
// Export something to make it a module
export {};
