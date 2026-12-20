import { memo, type FC } from "react";
import { IconButton } from "@chakra-ui/react";
import { LuMenu } from "react-icons/lu";

type Props = {
  onOpen: () => void;
};

export const MenuIconButton: FC<Props> = memo((props) => {
  const { onOpen } = props;
  return (
    <IconButton
      aria-label="メニューボタン"
      size="sm"
      variant="ghost"
      color="gray.50"
      _hover={{ bg: "teal.600" }}
      display={{ base: "flex", md: "none" }}
      onClick={onOpen}
    >
      <LuMenu />
    </IconButton>
  );
});
