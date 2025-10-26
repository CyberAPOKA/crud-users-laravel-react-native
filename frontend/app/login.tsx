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
} from "native-base";
import { authApi, storage } from "../services/api";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email || !password) {
      Alert.alert("Erro", "Preencha todos os campos");
      return;
    }

    setLoading(true);
    try {
      const response = await authApi.login({ email, password });

      // Store token and user data
      await storage.setItem("token", response.data.token);
      await storage.setItem("user", JSON.stringify(response.data.user));

      Alert.alert("Sucesso", "Login realizado com sucesso!");
      router.replace("/");
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || "Falha ao fazer login";
      Alert.alert("Erro", errorMessage);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box flex={1} bg="gray.100" justifyContent="center" px={8}>
      <VStack space={6} w="100%" alignItems="center">
        <Heading size="2xl" color="primary.600">
          Login
        </Heading>

        <Input
          placeholder="E-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          bg="white"
          size="lg"
          w="100%"
        />

        <Input
          placeholder="Senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          bg="white"
          size="lg"
          w="100%"
        />

        <Button
          onPress={handleLogin}
          isLoading={loading}
          bg="primary.600"
          size="lg"
          w="100%"
          _hover={{ bg: "primary.700" }}
          _pressed={{ bg: "primary.800" }}
        >
          <Text color="white" fontWeight="bold">
            Entrar
          </Text>
        </Button>

        <Pressable onPress={() => router.push("/register")}>
          <Text color="primary.600" fontSize="md">
            Não tem conta? Criar cadastro
          </Text>
        </Pressable>
      </VStack>
    </Box>
  );
}
