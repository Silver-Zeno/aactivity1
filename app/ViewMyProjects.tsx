import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'

const ViewMyProjects = () => {
  const router = useRouter();

  return (
    <View className="flex-1 p-5">

      <Pressable onPress={() => router.dismissTo("/Home")}>
        <Text className="mb-4">Back to Home</Text>
      </Pressable>

      <Text className="text-2xl font-bold mb-4">
        My Projects
      </Text>

      <View className="gap-3">
        <View className="bg-gray-200 p-3 rounded">
          <Text>Portfolio Website</Text>
        </View>

        <View className="bg-gray-200 p-3 rounded">
          <Text>E-commerce App</Text>
        </View>

        <View className="bg-gray-200 p-3 rounded">
          <Text>Barangay ChatBot</Text>
        </View>
      </View>

    </View>
  )
}

export default ViewMyProjects