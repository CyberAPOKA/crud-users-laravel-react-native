import { useRouter } from "expo-router";
import React, { useState, useEffect } from "react";
import { NativeScrollEvent, NativeSyntheticEvent, Alert } from "react-native";
import {
  Box,
  Button,
  Heading,
  Text,
  VStack,
  HStack,
  ScrollView,
  Icon,
  Toast,
  Spinner,
} from "native-base";
import { MaterialIcons } from "@expo/vector-icons";
import { authApi, userApi, storage } from "../services/api";
import UserList from "../components/user-list";
import UserFormModal from "../components/user-form-modal";
import ConfirmModal from "../components/confirm-modal";
import { User, UserFormData } from "../utils/types";
import {
  convertToBackendFormat,
  convertFromBackendFormat,
} from "../utils/date-format";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [userToDelete, setUserToDelete] = useState<number | null>(null);
  const [formData, setFormData] = useState<UserFormData>({
    name: "",
    email: "",
    password: "",
    birth_date: "",
    role: "user",
    observation: "",
  });

  useEffect(() => {
    checkAuthAndLoad();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function checkAuthAndLoad() {
    try {
      const token = await storage.getItem("token");
      if (token) {
        // Try to validate token with /me endpoint
        try {
          await authApi.me();
          // Token is valid, load data
          const userData = await storage.getItem("user");
          if (userData) {
            setUser(JSON.parse(userData));
          }
          loadUsers();
        } catch {
          // Token is invalid, redirect to login
          await storage.removeItem("token");
          await storage.removeItem("user");
          router.replace("/login");
        }
      } else {
        // No token, redirect to login
        router.replace("/login");
      }
    } catch {
      router.replace("/login");
    }
  }

  // Show loading screen while checking auth
  if (!user) {
    return (
      <Box flex={1} bg="gray.50" justifyContent="center" alignItems="center">
        <VStack space={4} alignItems="center">
          <Spinner size="large" />
          <Text color="gray.600">Carregando...</Text>
        </VStack>
      </Box>
    );
  }

  async function loadUsers(page = 1, append = false) {
    if (page === 1) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    try {
      const response = await userApi.list(page);
      const responseData = response.data;
      const newUsers = responseData.data || [];

      if (append) {
        setUsers((prev) => [...prev, ...newUsers]);
      } else {
        setUsers(newUsers);
      }

      // Check if there are more pages using links.next
      const hasNext = responseData.links?.next !== null;
      setHasMore(hasNext);

      // Update current page from meta
      const currentPageNum = responseData.meta?.current_page || page;
      setCurrentPage(currentPageNum);
    } catch (error: any) {
      Alert.alert("Erro", "Falha ao carregar usuários");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }

  function handleScroll(event: NativeSyntheticEvent<NativeScrollEvent>) {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
    const paddingToBottom = 20;
    const isCloseToBottom =
      layoutMeasurement.height + contentOffset.y >=
      contentSize.height - paddingToBottom;

    if (isCloseToBottom && !loadingMore && hasMore) {
      loadUsers(currentPage + 1, true);
    }
  }

  async function handleLogout() {
    try {
      // Remove token from backend first
      await authApi.logout();
      // Then remove from storage
      await storage.removeItem("token");
      await storage.removeItem("user");
      // Finally redirect to login
      router.replace("/login");
    } catch (error) {
      // Even if logout fails, clear storage and redirect
      await storage.removeItem("token");
      await storage.removeItem("user");
      router.replace("/login");
    }
  }

  async function handleSubmit() {
    setSubmitting(true);
    try {
      if (isEdit && selectedUser) {
        // Update user
        const updateData: any = {
          name: formData.name,
          email: formData.email,
          role: formData.role,
        };

        if (formData.password.trim() !== "") {
          updateData.password = formData.password;
        }

        if (formData.birth_date.trim() !== "") {
          updateData.birth_date = convertToBackendFormat(formData.birth_date);
        }

        if (formData.observation.trim() !== "") {
          updateData.observation = formData.observation;
        }

        await userApi.update(selectedUser.id, updateData);
        Toast.show({
          title: "Sucesso",
          description: "Usuário atualizado com sucesso!",
          placement: "top",
          duration: 3000,
        });
      } else {
        // Create user
        const userData: any = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
        };

        if (formData.birth_date.trim() !== "") {
          userData.birth_date = convertToBackendFormat(formData.birth_date);
        }

        if (formData.observation.trim() !== "") {
          userData.observation = formData.observation;
        }

        await userApi.create(userData);
        Toast.show({
          title: "Sucesso",
          description: "Usuário criado com sucesso!",
          placement: "top",
          duration: 3000,
        });
      }

      setShowModal(false);
      setSelectedUser(null);
      resetForm();
      loadUsers(1);
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Falha ao processar usuário";
      Toast.show({
        title: "Erro",
        description: errorMessage,
        placement: "top",
        duration: 4000,
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteClick(id: number) {
    setUserToDelete(id);
    setShowDeleteModal(true);
  }

  async function confirmDelete() {
    if (!userToDelete) return;

    setSubmitting(true);
    try {
      await userApi.delete(userToDelete);
      Toast.show({
        title: "Sucesso",
        description: "Usuário deletado com sucesso!",
        placement: "top",
        duration: 3000,
      });
      setUsers((prev) => prev.filter((user) => user.id !== userToDelete));
      setShowDeleteModal(false);
      setUserToDelete(null);
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Falha ao deletar usuário";
      Toast.show({
        title: "Erro",
        description: errorMessage,
        placement: "top",
        duration: 4000,
      });
      setShowDeleteModal(false);
      setUserToDelete(null);
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setFormData({
      name: "",
      email: "",
      password: "",
      birth_date: "",
      role: "user",
      observation: "",
    });
  }

  function handleOpenCreateModal() {
    resetForm();
    setIsEdit(false);
    setSelectedUser(null);
    setShowModal(true);
  }

  function handleOpenEditModal(user: User) {
    setSelectedUser(user);

    // Convert YYYY-MM-DD to DD/MM/YYYY for display
    const displayBirthDate = user.birth_date
      ? convertFromBackendFormat(user.birth_date.split("T")[0])
      : "";

    setFormData({
      name: user.name,
      email: user.email,
      password: "",
      birth_date: displayBirthDate,
      role: user.role as "admin" | "user",
      observation: user.observation || "",
    });
    setIsEdit(true);
    setShowModal(true);
  }

  function handleCloseModal() {
    setShowModal(false);
    setSelectedUser(null);
    resetForm();
  }

  return (
    <Box flex={1} bg="gray.50">
      {/* Header */}
      <Box bg="primary.600" px={4} py={6} safeAreaTop>
        <HStack justifyContent="space-between" alignItems="center">
          <VStack>
            <Heading color="white" size="lg">
              Dashboard
            </Heading>
            <Text color="white" fontSize="sm">
              Bem-vindo, {user?.name}
            </Text>
          </VStack>
          <Button
            onPress={handleLogout}
            bg="red.500"
            size="sm"
            leftIcon={<Icon as={MaterialIcons} name="exit-to-app" size="sm" />}
          >
            <Text color="white">Logout</Text>
          </Button>
        </HStack>
      </Box>

      {/* Action Button */}
      <Box px={4} py={4}>
        <Button
          onPress={handleOpenCreateModal}
          bg="primary.600"
          leftIcon={<Icon as={MaterialIcons} name="add" size="sm" />}
        >
          <Text color="white" fontWeight="bold">
            Criar Novo Usuário
          </Text>
        </Button>
      </Box>

      {/* Users List */}
      <ScrollView px={4} onScroll={handleScroll} scrollEventThrottle={400}>
        <UserList
          users={users}
          loading={loading}
          loadingMore={loadingMore}
          onEdit={handleOpenEditModal}
          onDelete={handleDeleteClick}
        />
      </ScrollView>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        title="Confirmar Exclusão"
        message="Tem certeza que deseja deletar este usuário?"
        confirmText="Deletar"
        cancelText="Cancelar"
        loading={submitting}
      />

      {/* User Form Modal */}
      <UserFormModal
        isOpen={showModal}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        formData={formData}
        setFormData={setFormData}
        isEdit={isEdit}
        loading={submitting}
      />
    </Box>
  );
}
