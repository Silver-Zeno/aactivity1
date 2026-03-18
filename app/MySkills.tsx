import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'

const MySkills = () => {
  const router = useRouter();

  return (
    <View className="flex-1 p-5 bg-white">

      <Pressable onPress={() => router.dismissTo("/Home")}>
        <Text className="mb-2">Back to Home</Text>
      </Pressable>

      <Text className="text-xl font-bold mb-4">My Skills</Text>

      <View className="gap-3">  
        <Text className="bg-gray-200 p-3 rounded">HTML</Text>
        <Text className="bg-gray-200 p-3 rounded">CSS</Text>
        <Text className="bg-gray-200 p-3 rounded">JavaScript</Text>
        <Text className="bg-gray-200 p-3 rounded">React</Text>
        <Text className="bg-gray-200 p-3 rounded">Node.js</Text>
      </View>

    </View>
  )
}

export default MySkills