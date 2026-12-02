// import { defineRule, configure } from "vee-validate";
// import * as AllRules from "@vee-validate/rules";
// import { localize, setLocale } from "@vee-validate/i18n";
// import fa from "@vee-validate/i18n/dist/locale/fa.json";
// import en from "@vee-validate/i18n/dist/locale/en.json";

// import { getLocalLocale } from "@/i18n/localesUtils";

// export default function veeValidate(app) {
//   console.log("AllRules :>> ", AllRules);
//   Object.keys(AllRules).forEach((rule) => {
//     if (rule != "all") defineRule(rule, AllRules[rule]);
//   });

//   if (!AllRules.required) {
//     defineRule("required", (value) => {
//       return !value || !value.length ? "این فیلد اجباری است." : true;
//     });
//   }

//   configure({
//     generateMessage: localize({ fa, en }),
//     validateOnInput: true,
//   });

//   setLocale(getLocalLocale());
// }

import { defineRule, configure } from "vee-validate";
import * as AllRules from "@vee-validate/rules";
import { localize, setLocale } from "@vee-validate/i18n";

import { getLocalLocale } from "@/i18n/localesUtils";

const fa = {
  code: "fa",
  messages: {
    _default: "مقدار وارد شده معتبر نیست.",
    required: "این فیلد الزامی است.",
    email: "فرمت ایمیل معتبر نیست.",
    min: "این فیلد باید حداقل {length} کاراکتر باشد.",
    max: "این فیلد باید حداکثر {length} کاراکتر باشد.",
    min_value: "مقدار باید بزرگتر یا مساوی {min} باشد.",
    max_value: "مقدار باید کوچکتر یا مساوی {max} باشد.",
    numeric: "این فیلد باید عددی باشد.",
    alpha: "این فیلد فقط باید شامل حروف باشد.",
    alpha_num: "این فیلد فقط باید شامل حروف و اعداد باشد.",
    confirmed: "تکرار مقدار با مقدار اصلی مطابقت ندارد.",
  },
};

const en = {
  code: "en",
  messages: {
    _default: "This field is invalid.",
    required: "This field is required.",
    email: "This field must be a valid email.",
    min: "This field must be at least {length} characters.",
    max: "This field must be at most {length} characters.",
    numeric: "This field must be numeric.",
    confirmed: "This field confirmation does not match.",
  },
};

export default function veeValidate(app) {
  Object.keys(AllRules).forEach((rule) => {
    if (rule !== "all") {
      defineRule(rule, AllRules[rule]);
    }
  });

  configure({
    generateMessage: localize({ fa, en }),
    validateOnInput: true,
  });

  setLocale(getLocalLocale());
}

