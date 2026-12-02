const hello = {
  mounted() {
    console.log("mounted: hello world from hello mixin!");
    // this.helloWorld();
  },
  methods: {
    helloWorld() {
      console.log("hello world from hello mixin!");
    },
  },
};

export default hello;
