import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-white px-5 pt-14">
      <Text className="text-xl font-semibold text-neutral-900">Shop</Text>

      <View className="mt-8 gap-2">
        <Pressable
          onPress={() => router.push("/cart")}
          className="border border-neutral-300 py-3 px-3 active:bg-neutral-50"
        >
          <Text className="text-center text-neutral-900">Cart</Text>
        </Pressable>
      </View>
    </View>
  );
}
