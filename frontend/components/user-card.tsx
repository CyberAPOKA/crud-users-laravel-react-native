import React from "react";
import { Box, Button, HStack, VStack, Badge, Text, Icon } from "native-base";
import { MaterialIcons } from "@expo/vector-icons";
import { formatDateToPtBR, formatDateTimeToPtBR } from "../utils/date-format";
import { User } from "../utils/types";

export interface UserCardProps {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
}

export default function UserCard({ user, onEdit, onDelete }: UserCardProps) {
  return (
    <Box
      bg="white"
      p={4}
      rounded="lg"
      shadow={1}
      borderWidth={1}
      borderColor="gray.200"
    >
      <HStack alignItems="center" mb={2}>
        <VStack flex={1}>
          <Text fontWeight="bold" fontSize="md">
            {user.name}
          </Text>
          <Text color="gray.600" fontSize="sm">
            {user.email}
          </Text>
        </VStack>
        <Badge bg={user.role === "admin" ? "purple.500" : "green.500"}>
          {user.role.toUpperCase()}
        </Badge>
      </HStack>
      <VStack space={1} mb={3}>
        {user.birth_date && (
          <HStack alignItems="center">
            <Text color="gray.500" fontSize="xs">
              Data de Nascimento: {formatDateToPtBR(user.birth_date)}
            </Text>
          </HStack>
        )}

        {user.creator_name && (
          <HStack alignItems="center">
            <Text color="gray.500" fontSize="xs">
              Criado por: {user.creator_name}, em:{" "}
              {formatDateTimeToPtBR(user.created_at)}
            </Text>
          </HStack>
        )}
      </VStack>

      <HStack space={2}>
        <Button
          flex={1}
          variant="outline"
          colorScheme="blue"
          onPress={() => onEdit(user)}
          leftIcon={<Icon as={MaterialIcons} name="edit" size="sm" />}
        >
          <Text>Editar</Text>
        </Button>
        <Button
          flex={1}
          variant="outline"
          colorScheme="red"
          onPress={() => onDelete(user.id)}
          leftIcon={<Icon as={MaterialIcons} name="delete" size="sm" />}
        >
          <Text color="red.600">Deletar</Text>
        </Button>
      </HStack>
    </Box>
  );
}
