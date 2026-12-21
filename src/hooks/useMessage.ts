import { useCallback } from "react";
import { createToaster } from "@chakra-ui/react";


type Props = {
  title: string;
  status: "info" | "warning" | "success" | "error";
};

export const toaster = createToaster({
  placement: "top",
});

export const useMessage = () => {
  const showMessage = useCallback((props: Props) => {
    const { title, status } = props;
    toaster.create({
      title,
      type: status,
      duration: 2000,
      closable: true,
    });
  },
    []
  );

  return { showMessage };
};
