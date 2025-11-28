import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import products from '../data/items'

const MainPage = ({ navigation }: any) => {
  return (
    <ScrollView className="flex-1 bg-white">
      
      {/* Header */}
      <View className="p-6 mb-4">
        <Text className="text-3xl font-bold text-gray-900">ร้านค้า</Text>
        <Text className="text-base text-gray-500 mt-1">
          เลือกดูสินค้าที่คุณสนใจ
        </Text>
      </View>

      {/* Recommended */}
      <View className="px-6 mb-6">
        <View className="bg-gray-100 rounded-2xl p-4">
          <Text className="text-gray-900 text-lg font-semibold mb-1">
            สินค้าแนะนำ
          </Text>
          <Text className="text-gray-500 text-sm">
            รายการสินค้าคัดพิเศษสำหรับคุณ
          </Text>
        </View>
      </View>

      {/* Products */}
      <View className="px-6 flex-row flex-wrap justify-between">
        {products.map((p) => (
          <TouchableOpacity
            key={p.id}
            className="w-[48%] mb-6 bg-gray-50 rounded-2xl border border-gray-200"
            onPress={() =>
              navigation.navigate('ProductDetail', { product: p })
            }
          >
            {/* Product Image */}
            <View className="h-40 rounded-t-2xl bg-gray-100 overflow-hidden">
              <Image
                source={{ uri: p.image }}
                className="w-full h-full"
                resizeMode="cover"
              />
            </View>

            {/* Product Info */}
            <View className="p-3">
              <Text
                className="text-gray-900 text-base font-semibold mb-1"
                numberOfLines={1}
              >
                {p.name}
              </Text>

              <Text className="text-gray-700 text-base font-medium mb-1">
                ฿{p.price.toLocaleString()}
              </Text>

              <Text
                className="text-gray-400 text-xs"
                numberOfLines={2}
              >
                {p.description}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  )
}

export default MainPage
