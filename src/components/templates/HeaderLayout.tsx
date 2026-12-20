import { memo, type FC } from "react";
import { Outlet } from "react-router";

import { Header } from "../organisms/layout/Header.tsx";

export const HeaderLayout: FC = memo(() => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
});
