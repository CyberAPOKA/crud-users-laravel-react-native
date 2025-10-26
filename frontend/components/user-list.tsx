import React from "react";
import { VStack, Spinner, Box, Text } from "native-base";
import UserCard from "./user-card";
import { User } from "../utils/types";

interface UserListProps {
  users: User[];
  loading: boolean;
  loadingMore?: boolean;
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
}

export default function UserList({
  users,
  loading,
  loadingMore,
  onEdit,
  onDelete,
}: UserListProps) {
  if (loading) {
    return (
      <Box alignItems="center" py={8}>
        <Spinner size="large" />
      </Box>
    );
  }

  if (users.length === 0) {
    return (
      <Box alignItems="center" py={8}>
        <Text color="gray.500">Nenhum usuário encontrado</Text>
      </Box>
    );
  }

  return (
    <VStack space={3} pb={8}>
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
      {loadingMore && (
        <Box alignItems="center" py={4}>
          <Spinner size="small" />
        </Box>
      )}
    </VStack>
  );
}
