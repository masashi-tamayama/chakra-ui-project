import { ChakraProvider } from "@chakra-ui/react";
import { BrowserRouter } from "react-router";
import { Router } from "./router/Router.tsx";

import system from "./theme/theme.ts";

export default function App() {
  return (
    <ChakraProvider value={system}>
      <BrowserRouter>
        <Router />
      </BrowserRouter>
    </ChakraProvider>
  );
}
