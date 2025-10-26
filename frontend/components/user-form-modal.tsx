import React from "react";
import {
  Modal,
  VStack,
  Input,
  Select,
  Icon,
  Button,
  Text,
  HStack,
} from "native-base";
import { MaterialIcons } from "@expo/vector-icons";
import { formatDateInput } from "../utils/date-format";
import { UserFormData } from "../utils/types";

export { UserFormData };

interface UserFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: () => void;
  formData: UserFormData;
  setFormData: React.Dispatch<React.SetStateAction<UserFormData>>;
  isEdit: boolean;
  loading?: boolean;
}

export default function UserFormModal({
  isOpen,
  onClose,
  onSubmit,
  formData,
  setFormData,
  isEdit,
  loading = false,
}: UserFormModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <Modal.Content maxWidth="400px">
        <Modal.CloseButton />
        <Modal.Header>
          {isEdit ? "Editar Usuário" : "Criar Usuário"}
        </Modal.Header>
        <Modal.Body>
          <VStack space={4}>
            <Input
              placeholder="Nome"
              value={formData.name}
              onChangeText={(text) => setFormData({ ...formData, name: text })}
            />
            <Input
              placeholder="Email"
              value={formData.email}
              onChangeText={(text) => setFormData({ ...formData, email: text })}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <Input
              placeholder={
                isEdit ? "Senha (deixe em branco para manter)" : "Senha"
              }
              value={formData.password}
              onChangeText={(text) =>
                setFormData({ ...formData, password: text })
              }
              secureTextEntry
            />
            <Input
              placeholder="Data de Nascimento (DD/MM/YYYY)"
              value={formData.birth_date}
              onChangeText={(text) => {
                // Format input with mask
                const formatted = formatDateInput(text);
                setFormData({ ...formData, birth_date: formatted });
              }}
              keyboardType="numeric"
              maxLength={10}
            />
            <Select
              placeholder="Role"
              selectedValue={formData.role}
              onValueChange={(value) =>
                setFormData({ ...formData, role: value as "admin" | "user" })
              }
              _selectedItem={{ bg: "primary.600" }}
              dropdownIcon={
                <Icon as={MaterialIcons} name="arrow-drop-down" size={6} />
              }
            >
              <Select.Item label="User" value="user" />
              <Select.Item label="Admin" value="admin" />
            </Select>
            <Input
              placeholder="Observação"
              value={formData.observation}
              onChangeText={(text) =>
                setFormData({ ...formData, observation: text })
              }
              multiline
              numberOfLines={3}
            />
          </VStack>
        </Modal.Body>
        <Modal.Footer>
          <HStack space={2}>
            <Button
              variant="ghost"
              flex={1}
              onPress={onClose}
              isDisabled={loading}
            >
              <Text>Cancelar</Text>
            </Button>
            <Button
              flex={1}
              onPress={onSubmit}
              isLoading={loading}
              isDisabled={loading}
            >
              <Text>{isEdit ? "Atualizar" : "Criar"}</Text>
            </Button>
          </HStack>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );
}
