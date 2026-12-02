import { createCore } from "@/core";

/*
  all properties can be a type of boolean or array or object
  example:
  components: true              register all components
  components: ["e.g:toast"]         register a list of component
  components: {
    ignore: ["e.g:toast"],
  }                             register all components except ignore list
 */

export default createCore({
  components: true,
  directives: false,
  mixin: false,

  plugins: ["axios", "vee-validate"],
});
