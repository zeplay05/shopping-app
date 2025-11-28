import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native'
import React from 'react'

const ProductDetail = ({ route, navigation }: any) => {
  const { product } = route.params

  return (
    <ScrollView className="flex-1 bg-white">

      {/* Product Image */}
      <View className="bg-gray-100">
        <Image
          className="w-full h-80"
          source={{ uri: product.image }}
          resizeMode="cover"
        />
      </View>

      {/* Content */}
      <View className="p-6">

        {/* Name */}
        <Text className="text-3xl font-bold text-gray-900 mb-2">
          {product.name}
        </Text>

        {/* Price */}
        <Text className="text-3xl font-semibold text-gray-700 mb-5">
          ฿{product.price.toLocaleString()}
        </Text>

        <View className="border border-gray-200 rounded-xl p-4 mb-8">
          <View className="flex-row items-center">
            <Text className="text-xl mr-2">✔️</Text>
            <View>
              <Text className="text-gray-900 font-semibold text-sm">รายละเอียด</Text>
              <Text className="text-gray-500 text-xs">{product.description}</Text>
            </View>
          </View>
        </View>

        {/* Buttons */}
        <View className="flex-row gap-3 mb-10">

          {/* Add to Cart */}
          <TouchableOpacity
            className="flex-1 bg-gray-900 rounded-xl py-4 items-center justify-center"
            activeOpacity={0.8}
          >
            <Text className="text-white font-semibold text-base">
              เพิ่มในตะกร้า
            </Text>
          </TouchableOpacity>

          {/* Favorite */}
          <TouchableOpacity
            className="bg-gray-100 border border-gray-200 rounded-xl px-6 py-4 items-center justify-center"
            activeOpacity={0.8}
          >
            <Text className="text-xl">♡</Text>
          </TouchableOpacity>
        </View>

        {/* Back Button */}
        <TouchableOpacity
          className="rounded-xl py-3 items-center border border-gray-200"
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
        >
          <Text className="text-gray-600 font-medium text-base">ย้อนกลับ</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  )
}

export default ProductDetail
