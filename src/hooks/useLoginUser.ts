import { useContext } from "react";

import {
  LoginUserContext,
  type LoginUserContextType,
} from "../providers/LoginUserprovider.tsx";

export const useLoginUser = (): LoginUserContextType =>
  useContext(LoginUserContext);
