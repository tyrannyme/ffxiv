import { defaultBackend, defineSandbox } from "eve/sandbox";

// The agent has no shell or file tools, so a missing sandbox package is not worth installing.
// By default, Eve adds one to package.json at startup when Docker isn't running.
export default defineSandbox({
  backend: defaultBackend({
    justBash: { autoInstall: false },
    microsandbox: { setup: { autoInstall: false } },
  }),
});
