export default function loadPlugins(app, plugins) {
  if (!!plugins && plugins.length)
    for (let index = 0; index < plugins.length; index++) {
      import(`../plugins/${plugins[index]}.plugin.js`)?.then((module) => {
        module?.default(app);
      });
    }
}
