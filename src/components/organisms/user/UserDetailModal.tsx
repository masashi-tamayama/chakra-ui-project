import { memo, type FC } from "react";
import {
  CloseButton,
  Dialog,
  Field,
  Input,
  Portal,
  Stack,
} from "@chakra-ui/react";

type Props = {
  open: boolean;
  onClose: () => void;
};

export const UserDetailModal: FC<Props> = memo((props) => {
  const { open, onClose } = props;
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(e) => !e.open && onClose()}
      initialFocusEl={() => false}
      motionPreset="slide-in-bottom"
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content pb={6}>
            <Dialog.Header>
              <Dialog.Title>ユーザー情報</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body mx={4}>
              <Stack gap={4}>
                <Field.Root>
                  <Field.Label>名前</Field.Label>
                  <Input value="じゃけぇ" readOnly />
                </Field.Root>
                <Field.Root>
                  <Field.Label>フルネーム</Field.Label>
                  <Input value="Takumi Okada" readOnly />
                </Field.Root>
                <Field.Root>
                  <Field.Label>MAIL</Field.Label>
                  <Input value="12345@example.com" readOnly />
                </Field.Root>
                <Field.Root>
                  <Field.Label>TEL</Field.Label>
                  <Input value="090-1111-9999" readOnly />
                </Field.Root>
              </Stack>
            </Dialog.Body>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="md" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
});
