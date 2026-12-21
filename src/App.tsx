import { ChakraProvider } from "@chakra-ui/react";
import { Toaster } from "./components/ui/toaster";
import { BrowserRouter } from "react-router";
import { Router } from "./router/Router.tsx";

import system from "./theme/theme.ts";

export default function App() {
  return (
    <ChakraProvider value={system}>
      <Toaster />
      <BrowserRouter>
        <Router />
      </BrowserRouter>
    </ChakraProvider>
  );
}
