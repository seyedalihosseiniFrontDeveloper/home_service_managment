export default function loadDirectives(app, directives) {
  if (directives === true) {
    registerDirectives(app, () => true);
  } else if (Array.isArray(directives)) {
    registerDirectives(app, (fileName) => directives.includes(fileName));
  } else if (directives && typeof directives === "object") {
    const ignoreList = directives.ignore || [];
    registerDirectives(app, (fileName) => !ignoreList.includes(fileName));
  }
}

function registerDirectives(app, filterCallback) {
  const directivesModules = getDirectives();
  if (directivesModules) {
    Object.keys(directivesModules).forEach((filePath) => {
      const directive = directivesModules[filePath];
      const fileName = getFileName(filePath);
      if (filterCallback(fileName)) {
        registerDirective(app, fileName, directive);
      }
    });
  }
}

const getDirectives = () =>
  import.meta.glob("../common/directives/**/*.{vue,js}", { eager: true });

const getFileName = (filePath) =>
  filePath
    .split("/")
    .pop()
    .replace(/\.[^.]+$/, "")
    .split(".")[0];

const registerDirective = (app, fileName, directive) =>
  app.directive(fileName, directive.default || directive);
