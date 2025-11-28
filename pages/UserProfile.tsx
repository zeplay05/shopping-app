import { View, Text, Image, ScrollView, TouchableOpacity } from "react-native";
import React from "react";

const Profile = () => {
  return (
    <ScrollView className="flex-1 bg-gray-50">
      
      {/* Header */}
      <View className="bg-indigo-600 pt-20 pb-10 rounded-b-3xl items-center shadow">
        <Image
          className="w-32 h-32 rounded-full border-4 border-white shadow-lg"
          source={{
            uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVXkTbByzEOg2Mc68T4J9IRQjMMCxxejdTYg&s",
          }}
        />
        <Text className="text-white text-3xl font-bold mt-4">Your Profile</Text>
        <Text className="text-indigo-200 mt-1">ข้อมูลของคุณ</Text>
      </View>

      {/* Information Card */}
      <View className="px-5 mt-8">
        <View className="bg-white p-5 rounded-2xl shadow-lg">
          <Text className="text-xl font-semibold mb-4 text-indigo-700">ข้อมูลส่วนตัว</Text>

          <View className="mb-4">
            <Text className="text-gray-500 text-sm">Username</Text>
            <Text className="text-lg font-medium">Mewie</Text>
          </View>

          <View className="mb-4">
            <Text className="text-gray-500 text-sm">Full name</Text>
            <Text className="text-lg font-medium">Jiraphat Phrutthalikhit</Text>
          </View>

          <View className="mb-4">
            <Text className="text-gray-500 text-sm">Email</Text>
            <Text className="text-lg font-medium">music132548@gmail.com </Text>
          </View>

          <View>
            <Text className="text-gray-500 text-sm">Address</Text>
            <Text className="text-lg font-medium">
              4/149 ม.5 ต.สนามจันทร์ อ.เมือง จ.นครปฐม
            </Text>
          </View>
        </View>

        {/* Buttons */}
        <View className="mt-6 space-y-3">
          <TouchableOpacity className="bg-indigo-600 py-3 rounded-xl shadow">
            <Text className="text-white text-center text-lg font-semibold">Edit Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity className="bg-red-500 py-3 rounded-xl shadow">
            <Text className="text-white text-center text-lg font-semibold">Logout</Text>
          </TouchableOpacity>
        </View>
      </View>

    </ScrollView>
  );
};

export default Profile;
