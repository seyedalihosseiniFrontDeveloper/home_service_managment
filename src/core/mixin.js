export default function loadMixin(app, mixin) {
  if (mixin === true) {
    // ثبت همه mixin‌ها
    registerMixins(app, () => true);
  } else if (Array.isArray(mixin)) {
    // ثبت فقط mixin‌هایی که در لیست مشخص شده‌اند
    registerMixins(app, (fileName) => mixin.includes(fileName));
  } else if (mixin && typeof mixin === "object") {
    // ثبت mixin‌ها به جز آن‌هایی که در ignore تعریف شده‌اند
    const ignoreList = mixin.ignore || [];
    registerMixins(app, (fileName) => !ignoreList.includes(fileName));
  }
}

function registerMixins(app, filterCallback) {
  const mixinModules = getMixin();
  if (mixinModules) {
    Object.keys(mixinModules).forEach((filePath) => {
      const mixinObject = mixinModules[filePath];
      const fileName = getFileName(filePath);
      if (filterCallback(fileName)) {
        registerMixin(app, mixinObject);
      }
    });
  }
}

const getMixin = () =>
  import.meta.glob("../common/mixin/**/*.{vue,js}", { eager: true });

const getFileName = (filePath) =>
  filePath
    .split("/")
    .pop()
    .replace(/\.[^.]+$/, "")
    .split(".")[0];

const registerMixin = (app, mixin) => app.mixin(mixin.default || mixin);
