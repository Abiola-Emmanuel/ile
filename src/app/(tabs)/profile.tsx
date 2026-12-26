import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/aupabase";
import { useState } from "react";
import { ActivityIndicator, Alert, Keyboard, Pressable, Text, TextInput, View } from "react-native";

export default function Profile() {
  const { session, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<"signIn" | "signUp">("signIn");

  const run = async (action: "signIn" | "signUp") => {
    setBusy(true);
    const { error } =
      action === "signIn"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });
    setBusy(false);
    if (error) Alert.alert("Something went wrong", error.message);
  };

  if (loading) return <ActivityIndicator className="mt-20" />;

  if (session) {
    return (
      <View className="flex-1 justify-center p-6 gap-4">
        <Text className="text-2xl font-bold">You're signed in</Text>
        <Text className="text-gray-500">{session.user.email}</Text>
        <Pressable
          onPress={() => supabase.auth.signOut()}
          className="bg-black rounded-full py-4 items-center"
        >
          <Text className="text-white font-semibold">Sign out</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <Pressable onPress={Keyboard.dismiss} accessible={false} className="flex-1 justify-center p-6 gap-3">
      <View className="flex-1 justify-center p-6 gap-3">
        <Text className="text-2xl font-bold mb-2">Welcome to Ilé</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          className="border border-gray-300 rounded-xl px-4 py-3"
        />
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Password"
          secureTextEntry
          autoComplete="password"
          className="border border-gray-300 rounded-xl px-4 py-3"
        />
        <Pressable
          disabled={busy}
          onPress={() => run(mode)}
          className="bg-black rounded-full py-4 items-center mt-2"
        >
          <Text className="text-white font-semibold">
            {busy ? "Please wait..." : mode === "signIn" ? "Sign in" : "Create account"}
          </Text>
        </Pressable>

        <Pressable onPress={() => setMode(mode === "signIn" ? "signUp" : "signIn")} className="py-3 items-center">
          <Text className="text-gray-600">
            {mode === "signIn" ? "New here? Create an account" : "Already have an account? Sign in"}
          </Text>
        </Pressable>
      </View>
    </Pressable>
  );
}