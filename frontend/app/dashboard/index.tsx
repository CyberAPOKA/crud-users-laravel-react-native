import { useRouter } from "expo-router";
import React, { useState, useEffect } from "react";
import { Alert } from "react-native";
import {
  Box,
  Button,
  Heading,
  Text,
  VStack,
  HStack,
  ScrollView,
  Pressable,
  Badge,
  Icon,
  Spinner,
  Modal,
  Input,
  Select,
  CheckIcon,
} from "native-base";
import { MaterialIcons } from "@expo/vector-icons";
import { authApi, userApi, storage } from "../../services/api";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  birth_date?: string;
  observation?: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    birth_date: "",
    role: "user",
    observation: "",
  });

  useEffect(() => {
    loadUserData();
    loadUsers();
  }, []);

  async function loadUserData() {
    try {
      const userData = await storage.getItem("user");
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error("Error loading user data:", error);
    }
  }

  async function loadUsers() {
    setLoading(true);
    try {
      const response = await userApi.list();
      setUsers(response.data.data || response.data);
    } catch (error: any) {
      Alert.alert("Erro", "Falha ao carregar usuários");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await storage.removeItem("token");
      await storage.removeItem("user");
      await authApi.logout();
      router.replace("/login");
    } catch (error) {
      Alert.alert("Erro", "Falha ao fazer logout");
    }
  }

  async function handleCreateUser() {
    try {
      await userApi.create(formData);
      Alert.alert("Sucesso", "Usuário criado com sucesso!");
      setShowCreateModal(false);
      resetForm();
      loadUsers();
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Falha ao criar usuário";
      Alert.alert("Erro", errorMessage);
    }
  }

  async function handleUpdateUser() {
    if (!selectedUser) return;
    try {
      await userApi.update(selectedUser.id, formData);
      Alert.alert("Sucesso", "Usuário atualizado com sucesso!");
      setShowEditModal(false);
      setSelectedUser(null);
      resetForm();
      loadUsers();
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Falha ao atualizar usuário";
      Alert.alert("Erro", errorMessage);
    }
  }

  async function handleDeleteUser(id: number) {
    Alert.alert("Confirmar", "Tem certeza que deseja deletar este usuário?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Deletar",
        style: "destructive",
        onPress: async () => {
          try {
            await userApi.delete(id);
            Alert.alert("Sucesso", "Usuário deletado com sucesso!");
            loadUsers();
          } catch (error: any) {
            const errorMessage =
              error.response?.data?.message || "Falha ao deletar usuário";
            Alert.alert("Erro", errorMessage);
          }
        },
      },
    ]);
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

  function openEditModal(user: User) {
    setSelectedUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      password: "",
      birth_date: user.birth_date || "",
      role: user.role,
      observation: user.observation || "",
    });
    setShowEditModal(true);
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
          onPress={() => {
            resetForm();
            setShowCreateModal(true);
          }}
          bg="primary.600"
          leftIcon={<Icon as={MaterialIcons} name="add" size="sm" />}
        >
          <Text color="white" fontWeight="bold">
            Criar Novo Usuário
          </Text>
        </Button>
      </Box>

      {/* Users List */}
      <ScrollView px={4}>
        {loading ? (
          <Box alignItems="center" py={8}>
            <Spinner size="large" />
          </Box>
        ) : (
          <VStack space={3} pb={8}>
            {users.map((item) => (
              <Box
                key={item.id}
                bg="white"
                p={4}
                rounded="lg"
                shadow={1}
                borderWidth={1}
                borderColor="gray.200"
              >
                <HStack
                  justifyContent="space-between"
                  alignItems="center"
                  mb={2}
                >
                  <VStack flex={1}>
                    <Text fontWeight="bold" fontSize="md">
                      {item.name}
                    </Text>
                    <Text color="gray.600" fontSize="sm">
                      {item.email}
                    </Text>
                  </VStack>
                  <Badge
                    bg={item.role === "admin" ? "purple.500" : "green.500"}
                    colorScheme="info"
                  >
                    {item.role.toUpperCase()}
                  </Badge>
                </HStack>

                {item.observation && (
                  <Text color="gray.600" fontSize="sm" mb={2}>
                    {item.observation}
                  </Text>
                )}

                <HStack space={2}>
                  <Button
                    flex={1}
                    variant="outline"
                    colorScheme="blue"
                    onPress={() => openEditModal(item)}
                    leftIcon={<Icon as={MaterialIcons} name="edit" size="sm" />}
                  >
                    <Text>Editar</Text>
                  </Button>
                  <Button
                    flex={1}
                    variant="outline"
                    colorScheme="red"
                    onPress={() => handleDeleteUser(item.id)}
                    leftIcon={
                      <Icon as={MaterialIcons} name="delete" size="sm" />
                    }
                  >
                    <Text color="red.600">Deletar</Text>
                  </Button>
                </HStack>
              </Box>
            ))}
          </VStack>
        )}
      </ScrollView>

      {/* Create Modal */}
      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)}>
        <Modal.Content maxWidth="400px">
          <Modal.CloseButton />
          <Modal.Header>Criar Usuário</Modal.Header>
          <Modal.Body>
            <VStack space={4}>
              <Input
                placeholder="Nome"
                value={formData.name}
                onChangeText={(text) =>
                  setFormData({ ...formData, name: text })
                }
              />
              <Input
                placeholder="Email"
                value={formData.email}
                onChangeText={(text) =>
                  setFormData({ ...formData, email: text })
                }
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <Input
                placeholder="Senha"
                value={formData.password}
                onChangeText={(text) =>
                  setFormData({ ...formData, password: text })
                }
                secureTextEntry
              />
              <Input
                placeholder="Data de Nascimento (YYYY-MM-DD)"
                value={formData.birth_date}
                onChangeText={(text) =>
                  setFormData({ ...formData, birth_date: text })
                }
              />
              <Select
                placeholder="Role"
                selectedValue={formData.role}
                onValueChange={(value) =>
                  setFormData({ ...formData, role: value })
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
            <Button.Group space={2}>
              <Button variant="ghost" onPress={() => setShowCreateModal(false)}>
                <Text>Cancelar</Text>
              </Button>
              <Button onPress={handleCreateUser}>
                <Text>Criar</Text>
              </Button>
            </Button.Group>
          </Modal.Footer>
        </Modal.Content>
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)}>
        <Modal.Content maxWidth="400px">
          <Modal.CloseButton />
          <Modal.Header>Editar Usuário</Modal.Header>
          <Modal.Body>
            <VStack space={4}>
              <Input
                placeholder="Nome"
                value={formData.name}
                onChangeText={(text) =>
                  setFormData({ ...formData, name: text })
                }
              />
              <Input
                placeholder="Email"
                value={formData.email}
                onChangeText={(text) =>
                  setFormData({ ...formData, email: text })
                }
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <Input
                placeholder="Senha (deixe em branco para manter)"
                value={formData.password}
                onChangeText={(text) =>
                  setFormData({ ...formData, password: text })
                }
                secureTextEntry
              />
              <Input
                placeholder="Data de Nascimento (YYYY-MM-DD)"
                value={formData.birth_date}
                onChangeText={(text) =>
                  setFormData({ ...formData, birth_date: text })
                }
              />
              <Select
                placeholder="Role"
                selectedValue={formData.role}
                onValueChange={(value) =>
                  setFormData({ ...formData, role: value })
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
            <Button.Group space={2}>
              <Button variant="ghost" onPress={() => setShowEditModal(false)}>
                <Text>Cancelar</Text>
              </Button>
              <Button onPress={handleUpdateUser}>
                <Text>Atualizar</Text>
              </Button>
            </Button.Group>
          </Modal.Footer>
        </Modal.Content>
      </Modal>
    </Box>
  );
}
