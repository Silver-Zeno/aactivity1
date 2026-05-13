import { Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";

export default function Cart() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-white px-5 pt-14">
      <Text className="text-xl font-semibold text-neutral-900">Cart</Text>
      <Text className="mt-1 text-sm text-neutral-500">Empty</Text>

      <Pressable
        onPress={() => router.back()}
        className="mt-8 self-start border border-neutral-300 py-2 px-4 active:bg-neutral-50"
      >
        <Text className="text-neutral-900">Back</Text>
      </Pressable>
    </View>
  );
}
