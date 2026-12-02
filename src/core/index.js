import loadComponents from "./component";
import loadDirectives from "./directive";
import loadMixin from "./mixin";
import loadPlugins from "./plugin";

export const createCore = (options = {}) => {
  const install = (app) => {
    const {
      components = false,
      directives = false,
      mixin = false,
      plugins = [],
    } = options;

    loadComponents(app, components);
    loadDirectives(app, directives);
    loadMixin(app, mixin);
    loadPlugins(app, plugins);
  };

  return {
    install,
  };
};
