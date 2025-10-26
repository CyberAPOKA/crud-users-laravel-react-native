import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert } from "react-native";
import {
  Box,
  Button,
  Heading,
  Input,
  Pressable,
  Text,
  VStack,
  ScrollView,
} from "native-base";
import { authApi, storage } from "../services/api";

export default function RegisterScreen() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (
      !form.name ||
      !form.email ||
      !form.password ||
      !form.password_confirmation
    ) {
      Alert.alert("Erro", "Preencha todos os campos");
      return;
    }

    if (form.password !== form.password_confirmation) {
      Alert.alert("Erro", "As senhas não coincidem");
      return;
    }

    setLoading(true);
    try {
      const response = await authApi.register(form);

      // Store token and user data
      await storage.setItem("token", response.data.token);
      await storage.setItem("user", JSON.stringify(response.data.user));

      Alert.alert("Sucesso", "Conta criada com sucesso!");
      router.replace("/");
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Falha ao registrar";
      Alert.alert("Erro", errorMessage);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box flex={1} bg="gray.100">
      <ScrollView>
        <Box px={8} py={12}>
          <VStack space={6} w="100%" alignItems="center">
            <Heading size="2xl" color="primary.600">
              Cadastro
            </Heading>

            <Input
              placeholder="Nome"
              value={form.name}
              onChangeText={(v) => setForm({ ...form, name: v })}
              bg="white"
              size="lg"
              w="100%"
            />

            <Input
              placeholder="E-mail"
              value={form.email}
              onChangeText={(v) => setForm({ ...form, email: v })}
              keyboardType="email-address"
              autoCapitalize="none"
              bg="white"
              size="lg"
              w="100%"
            />

            <Input
              placeholder="Senha"
              value={form.password}
              onChangeText={(v) => setForm({ ...form, password: v })}
              secureTextEntry
              bg="white"
              size="lg"
              w="100%"
            />

            <Input
              placeholder="Confirmar Senha"
              value={form.password_confirmation}
              onChangeText={(v) =>
                setForm({ ...form, password_confirmation: v })
              }
              secureTextEntry
              bg="white"
              size="lg"
              w="100%"
            />

            <Button
              onPress={handleRegister}
              isLoading={loading}
              bg="primary.600"
              size="lg"
              w="100%"
              _hover={{ bg: "primary.700" }}
              _pressed={{ bg: "primary.800" }}
            >
              <Text color="white" fontWeight="bold">
                Registrar
              </Text>
            </Button>

            <Pressable onPress={() => router.push("/login")}>
              <Text color="primary.600" fontSize="md">
                Já tem conta? Fazer login
              </Text>
            </Pressable>
          </VStack>
        </Box>
      </ScrollView>
    </Box>
  );
}
