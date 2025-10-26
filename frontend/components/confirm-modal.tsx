import React from "react";
import { Modal, Button, Text, VStack, HStack } from "native-base";

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  loading?: boolean;
}

export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirmar",
  cancelText = "Cancelar",
  loading = false,
}: ConfirmModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <Modal.Content maxWidth="350px">
        <Modal.CloseButton />
        <Modal.Header>{title}</Modal.Header>
        <Modal.Body>
          <VStack space={2}>
            <Text>{message}</Text>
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
              <Text>{cancelText}</Text>
            </Button>
            <Button
              flex={1}
              colorScheme="red"
              onPress={onConfirm}
              isLoading={loading}
              isDisabled={loading}
            >
              <Text>{confirmText}</Text>
            </Button>
          </HStack>
        </Modal.Footer>
      </Modal.Content>
    </Modal>
  );
}
