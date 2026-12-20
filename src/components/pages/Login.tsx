import { Box, Flex, Heading, Input, Separator, Stack } from "@chakra-ui/react";
import { memo, type FC } from "react";
import { PrimaryButton } from "../atoms/button/PrimaryButton";

export const Login: FC = memo(() => {
  return (
    <Flex align="center" justify="center" height="100vh">
      <Box bg="white" w="sm" p={4} borderRadius="md" shadow="md">
        <Heading as="h1" size="2xl" textAlign="center">ユーザー管理アプリ</Heading>
        <Separator my={4} />
        <Stack gap={4} py={4} px={10}>
          <Input placeholder="ユーザーID" />
          <PrimaryButton>ログイン</PrimaryButton>
        </Stack>
      </Box>
    </Flex>
  );
});