// import { ScreenContent } from 'components/ScreenContent';
// import { StatusBar } from 'expo-status-bar';

// import './global.css';

// export default function App() {
//   return (
//     <>
//       <ScreenContent title="haha  " path="App.tsx"></ScreenContent>
//       <StatusBar style="auto" />
//     </>
//   );
// }

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import './global.css';

const destinations = [
  {
    id: '1',
    name: 'น้ำตกเอราวัณ',
    location: 'จังหวัดกาญจนบุรี',
    description: 'น้ำตกสีเขียวมรกต 7 ชั้น ที่มีความสวยงามตามธรรมชาติ ล้อมรอบด้วยป่าไม้อันอุดมสมบูรณ์ เหมาะสำหรับการพักผ่อนและเล่นน้ำ',
    image: 'https://i.imgur.com/8Km9tLL.jpg',
    category: 'ธรรมชาติ',
  },
  {
    id: '2',
    name: 'ดอยอินทนนท์',
    location: 'จังหวัดเชียงใหม่',
    description: 'ยอดเขาที่สูงที่สุดในประเทศไทย มีอากาศเย็นสบายตลอดปี เต็มไปด้วยธรรมชาติที่สวยงาม น้ำตก และพระมหาธาตุ',
    image: 'https://i.imgur.com/FZ9Z5zT.jpg',
    category: 'ภูเขา',
  },
  {
    id: '3',
    name: 'พระนครศรีอยุธยา',
    location: 'จังหวัดพระนครศรีอยุธยา',
    description: 'อุทยานประวัติศาสตร์ที่เป็นมรดกโลก เต็มไปด้วยโบราณสถานและวัดวาอารามที่งดงาม สะท้อนความยิ่งใหญ่ในอดีต',
    image: 'https://images.unsplash.com/photo-1563492065567-9c6c8f1e3d58?w=800',
    category: 'ประวัติศาสตร์',
  },
  {
    id: '4',
    name: 'เกาะพีพี',
    location: 'จังหวัดกระบี่',
    description: 'เกาะสวรรค์กลางทะเลอันดามัน มีหาดทรายขาวและน้ำทะเลใสสะอาด เหมาะสำหรับการดำน้ำและพักผ่อน',
    image: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=800',
    category: 'ทะเล',
  },
];

export default function TravelApp() {
  return (
    <View className="flex-1 bg-neutral-100">
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
      {/* Header Top Bar */}
      <View className="bg-black py-2 px-4">
        <View className="flex-row justify-between items-center">
          <View className="flex-row gap-4">
            <Text className="text-neutral-400 text-xs">📞 +66 2 123 4567</Text>
            <Text className="text-neutral-400 text-xs">✉ info@thailandtravel.com</Text>
          </View>
          <View className="flex-row gap-3">
            <Text className="text-neutral-400 text-xs">Facebook</Text>
            <Text className="text-neutral-400 text-xs">Instagram</Text>
          </View>
        </View>
      </View>

      {/* Main Header */}
      <View className="bg-neutral-900 py-5 px-4 shadow-lg">
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-white text-2xl font-bold tracking-wider">
              THAILAND <Text className="text-yellow-600">TRAVEL</Text>
            </Text>
          </View>
          <View className="flex-row gap-6">
            <TouchableOpacity>
              <Text className="text-white font-medium">หน้าแรก</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text className="text-white font-medium">สถานที่</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text className="text-white font-medium">ติดต่อ</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View className="relative">
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1600' }}
            className="w-full h-80"
          />
          <View className="absolute inset-0 bg-black/50 justify-center items-center px-6">
            <Text className="text-white text-4xl font-bold text-center mb-3 tracking-wide">
              ค้นพบความงามของประเทศไทย
            </Text>
            <Text className="text-neutral-200 text-lg text-center mb-6">
              สำรวจสถานที่ท่องเที่ยวที่สวยงามและน่าประทับใจทั่วทุกภูมิภาค
            </Text>
            <TouchableOpacity className="bg-black px-8 py-3 rounded-md border-2 border-black">
              <Text className="text-white font-semibold tracking-wider">
                เริ่มต้นการเดินทาง
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Section Title */}
        <View className="py-12 px-4">
          <View className="items-center mb-8">
            <Text className="text-3xl font-bold text-black mb-3">
              สถานที่ท่องเที่ยวแนะนำ
            </Text>
            <View className="w-20 h-1 bg-black" />
          </View>

          {/* Destinations Grid */}
          <View className="gap-6">
            {destinations.map((destination) => (
              <View
                key={destination.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <Image
                  source={{ uri: destination.image }}
                  className="w-full h-56"
                  resizeMode="cover"
                />
                
                <View className="p-5">
                  {/* Category Badge */}
                  <View className="self-start bg-black px-3 py-1 rounded-full mb-3">
                    <Text className="text-white text-xs font-medium">
                      {destination.category}
                    </Text>
                  </View>

                  <Text className="text-2xl font-semibold text-black mb-2">
                    {destination.name}
                  </Text>
                  
                  <Text className="text-neutral-600 text-sm mb-4">
                    📍 {destination.location}
                  </Text>
                  
                  <Text className="text-neutral-700 leading-6 mb-5">
                    {destination.description}
                  </Text>
                  
                  <TouchableOpacity className="bg-black py-3 rounded-md">
                    <Text className="text-white text-center font-medium tracking-wide">
                      ดูรายละเอียด
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Features Section */}
        <View className="bg-neutral-900 py-12 px-4 mt-8">
          <Text className="text-white text-2xl font-bold text-center mb-8">
            ทำไมต้องเลือกเรา
          </Text>
          
          <View className="gap-6">
            <View className="bg-neutral-800 p-6 rounded-lg">
              <Text className="text-yellow-600 text-4xl mb-3">🏆</Text>
              <Text className="text-white text-lg font-semibold mb-2">
                มืออาชีพและน่าเชื่อถือ
              </Text>
              <Text className="text-neutral-300 leading-6">
                ทีมงานมีประสบการณ์กว่า 15 ปี ในการให้บริการท่องเที่ยว
              </Text>
            </View>

            <View className="bg-neutral-800 p-6 rounded-lg">
              <Text className="text-yellow-600 text-4xl mb-3">💎</Text>
              <Text className="text-white text-lg font-semibold mb-2">
                คุณภาพระดับพรีเมียม
              </Text>
              <Text className="text-neutral-300 leading-6">
                คัดสรรสถานที่ท่องเที่ยวคุณภาพสูงทั่วประเทศไทย
              </Text>
            </View>

            <View className="bg-neutral-800 p-6 rounded-lg">
              <Text className="text-yellow-600 text-4xl mb-3">🎯</Text>
              <Text className="text-white text-lg font-semibold mb-2">
                บริการครบวงจร
              </Text>
              <Text className="text-neutral-300 leading-6">
                จัดการทุกรายละเอียดของการเดินทางอย่างมืออาชีพ
              </Text>
            </View>
          </View>
        </View>

        {/* Footer */}
        <View className="bg-black py-10 px-4">
          <View className="mb-8">
            <Text className="text-white text-2xl font-bold mb-2 tracking-wider">
              THAILAND <Text className="text-yellow-600">TRAVEL</Text>
            </Text>
            <Text className="text-neutral-400 leading-6">
              แหล่งรวมข้อมูลสถานที่ท่องเที่ยวที่ดีที่สุดในประเทศไทย
              พร้อมบริการจัดทริปท่องเที่ยวครบวงจร
            </Text>
          </View>

          <View className="mb-8">
            <Text className="text-yellow-600 text-lg font-semibold mb-4">
              ติดต่อเรา
            </Text>
            <Text className="text-neutral-400 mb-2">📞 โทร: +66 2 123 4567</Text>
            <Text className="text-neutral-400 mb-2">✉ อีเมล: info@thailandtravel.com</Text>
            <Text className="text-neutral-400">📍 ที่อยู่: กรุงเทพมหานคร ประเทศไทย</Text>
          </View>

          <View className="mb-8">
            <Text className="text-yellow-600 text-lg font-semibold mb-4">
              ติดตามเรา
            </Text>
            <View className="flex-row gap-4">
              <TouchableOpacity className="bg-neutral-800 px-4 py-2 rounded">
                <Text className="text-white">Facebook</Text>
              </TouchableOpacity>
              <TouchableOpacity className="bg-neutral-800 px-4 py-2 rounded">
                <Text className="text-white">Instagram</Text>
              </TouchableOpacity>
              <TouchableOpacity className="bg-neutral-800 px-4 py-2 rounded">
                <Text className="text-white">Twitter</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View className="border-t border-neutral-800 pt-6">
            <Text className="text-neutral-500 text-center text-sm">
              © 2024 Thailand Travel. All rights reserved.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}