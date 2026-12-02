export default function loadComponents(app, components) {
  if (components === true) {
    registerAll(app);
  } else if (Array.isArray(components)) {
    registerList(app, components);
  } else if (components && typeof components === "object") {
    registerExceptions(app, components);
  }
}

const getComponents = () =>
  import.meta.glob("../common/components/**/*.component.vue", { eager: true });

const getFileName = (filePath) =>
  filePath
    .split("/")
    .pop()
    .replace(/\.[^.]+$/, "")
    .split(".")[0];

const registerComponent = (app, fileName, component) =>
  app.component(fileName, component.default || component);

function registerAll(app) {
  const comps = getComponents();
  if (comps) {
    Object.keys(comps).forEach((filePath) => {
      const component = comps[filePath];
      const fileName = getFileName(filePath);
      registerComponent(app, fileName, component);
    });
  }
}

function registerList(app, list) {
  const comps = getComponents();
  if (comps && list?.length) {
    Object.keys(comps).forEach((filePath) => {
      const component = comps[filePath];
      const fileName = getFileName(filePath);
      if (list.includes(fileName)) {
        registerComponent(app, fileName, component);
      }
    });
  }
}

function registerExceptions(app, prop) {
  const ignoreList = prop?.ignore || [];
  const comps = getComponents();
  if (comps) {
    Object.keys(comps).forEach((filePath) => {
      const component = comps[filePath];
      const fileName = getFileName(filePath);
      if (!ignoreList.includes(fileName)) {
        registerComponent(app, fileName, component);
      }
    });
  }
}
