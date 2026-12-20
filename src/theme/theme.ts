import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  globalCss: {
    body: {
      backgroundColor: "gray.100",
      color: "gray.800",
    },
  },
});

const system = createSystem(defaultConfig, config);
export default system;
