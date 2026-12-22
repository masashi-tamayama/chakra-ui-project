import { memo, useEffect, useState, type ChangeEvent, type FC } from "react";
import {
  CloseButton,
  Dialog,
  Field,
  Input,
  Portal,
  Stack,
} from "@chakra-ui/react";

import type { User } from "../../../types/api/user";
import { PrimaryButton } from "../../atoms/button/PrimaryButton";

type Props = {
  user: User | null;
  open: boolean;
  isAdmin?: boolean;
  onClose: () => void;
};

export const UserDetailModal: FC<Props> = memo((props) => {
  const { user, open, isAdmin, onClose } = props;

  const [username, setUsername] = useState(user?.username ?? "");
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    setUsername(user?.username ?? "");
    setName(user?.name ?? "");
    setEmail(user?.email ?? "");
    setPhone(user?.phone ?? "");
  }, [user]);

  const onChangeUserName = (e: ChangeEvent<HTMLInputElement>) =>
    setUsername(e.target.value);
  const onChangename = (e: ChangeEvent<HTMLInputElement>) =>
    setName(e.target.value);
  const onChangeEmail = (e: ChangeEvent<HTMLInputElement>) =>
    setEmail(e.target.value);
  const onChangePhone = (e: ChangeEvent<HTMLInputElement>) =>
    setPhone(e.target.value);

  const onClickUpdate = () => alert();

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
          <Dialog.Content pb={2}>
            <Dialog.Header>
              <Dialog.Title>ユーザー情報</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body mx={4}>
              <Stack gap={4}>
                <Field.Root>
                  <Field.Label>名前</Field.Label>
                  <Input
                    value={username}
                    onChange={onChangeUserName}
                    readOnly={!isAdmin}
                  />
                </Field.Root>
                <Field.Root>
                  <Field.Label>フルネーム</Field.Label>
                  <Input
                    value={name}
                    onChange={onChangename}
                    readOnly={!isAdmin}
                  />
                </Field.Root>
                <Field.Root>
                  <Field.Label>MAIL</Field.Label>
                  <Input
                    value={email}
                    onChange={onChangeEmail}
                    readOnly={!isAdmin}
                  />
                </Field.Root>
                <Field.Root>
                  <Field.Label>TEL</Field.Label>
                  <Input
                    value={phone}
                    onChange={onChangePhone}
                    readOnly={!isAdmin}
                  />
                </Field.Root>
              </Stack>
            </Dialog.Body>
            {isAdmin && (
              <Dialog.Footer>
                <PrimaryButton onClick={onClickUpdate}>更新</PrimaryButton>
              </Dialog.Footer>
            )}
            <Dialog.CloseTrigger asChild>
              <CloseButton size="md" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
});
