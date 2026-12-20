import { memo, type FC } from "react";
import { Button, Drawer } from "@chakra-ui/react";

type Props = {
  open: boolean;
  onClose: () => void;
  onClickHome: () => void;
  onClickUserManagement: () => void;
  onClickSetting: () => void;
};
  
export const MenuDrawer: FC<Props> = memo((props) => {
  const { open, onClose, onClickHome, onClickUserManagement, onClickSetting } = props;

  // 遷移したあとにDrawerも閉じる
  const withClose = (handler: () => void) => () => {
    handler();
    onClose();
  };

  return (
    <Drawer.Root
      placement="start"
      size="xs"
      open={open}
      onOpenChange={(e) => !e.open && onClose()}
    >
      <Drawer.Backdrop />
      <Drawer.Positioner>
        <Drawer.Content>
          <Drawer.Body p={4}>
            <Button variant="subtle" w="100%" onClick={withClose(onClickHome)}>TOP</Button>
            <Button variant="subtle" w="100%" onClick={withClose(onClickUserManagement)}>ユーザー一覧</Button>
            <Button variant="subtle" w="100%" onClick={withClose(onClickSetting)}>設定</Button>
          </Drawer.Body>
        </Drawer.Content>
      </Drawer.Positioner>
    </Drawer.Root>
  );
});