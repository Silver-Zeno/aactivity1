import { Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  return (
    <View className="flex-1 items-center justify-center bg-slate-50 px-6">
      
      <View className="w-full max-w-md bg-white p-8 rounded-2xl">

        <Text className="text-2xl font-bold text-center">
          John Lenard Lorenzo
        </Text>

        <Text className="text-center text-gray-500 mt-2">
          Web Developer
        </Text>

        <View className="mt-6 gap-3">

          <Pressable
            onPress={() => router.push("/ViewMyProjects")}
            className="bg-gray-200 p-3 rounded"
          >
            <Text className="text-black text-center">
              View My Projects
            </Text>
          </Pressable>

          <Pressable
            onPress={() => router.push("/MySkills")}
            className="border border-gray-300 p-3 rounded"
          >
            <Text className="text-indigo-600 text-center">
              My Skills
            </Text>
          </Pressable>

        </View>

      </View>

    </View>
  );
}