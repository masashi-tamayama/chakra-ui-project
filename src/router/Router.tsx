import { memo, type FC } from "react";
import { Route, Routes } from "react-router";

import { Home } from "../components/pages/Home.tsx";
import { Login } from "../components/pages/Login.tsx";
import { Page404 } from "../components/pages/Page404.tsx";
import { Setting } from "../components/pages/Setting.tsx";
import { UserManagement } from "../components/pages/UserManagement.tsx";
import { HeaderLayout } from "../components/templates/HeaderLayout.tsx";
import { LoginUserProvider } from "../providers/LoginUserprovider.tsx";

export const Router: FC = memo(() => {
  return (
    <LoginUserProvider>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<HeaderLayout />}>
          <Route index element={<Home />} />
          <Route path="user_management" element={<UserManagement />} />
          <Route path="setting" element={<Setting />} />
          <Route path="*" element={<Page404 />} />
        </Route>
        <Route path="*" element={<Page404 />} />
      </Routes>
    </LoginUserProvider>
  );
});
