import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.welcomeText}>ยินดีต้อนรับ</Text>
        <Text style={styles.subText}>พร้อมสำหรับการฝึกวันนี้แล้วหรือยัง?</Text>
        
        <TouchableOpacity 
          style={styles.bigButton}
          onPress={() => navigation.navigate('ExercisePicker')}
        >
          <Text style={styles.bigButtonText}>ไปที่หน้าออกกำลังกาย</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.aiButton} 
          onPress={() => navigation.navigate('ChatTrainer')}
        >
          <Ionicons name="chatbubble-ellipses" size={24} color="white" />
          <Text style={styles.aiButtonText}>ปรึกษา AI Trainer</Text>
        </TouchableOpacity>

        {/* ปุ่มใหม่: แผนโภชนาการ */}
        <TouchableOpacity 
          style={styles.nutritionButton} 
          onPress={() => navigation.navigate('Nutrition')}
        >
          <Ionicons name="nutrition" size={24} color="white" />
          <Text style={styles.aiButtonText}>แผนโภชนาการ AI</Text>
        </TouchableOpacity>
        <TouchableOpacity
            style={styles.statsButton}
            onPress={() => navigation.navigate('Stats')}
        >
            <Ionicons name="stats-chart" size={24} color="white" />
            <Text style={styles.aiButtonText}>สถิติและความก้าวหน้า</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bnav}>
        <TouchableOpacity style={styles.bnavItem}>
          <Ionicons name="home" size={24} color="#E63946" />
          <Text style={styles.bnavLabelActive}>หน้าหลัก</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bnavItem} onPress={() => navigation.navigate('ExercisePicker')}>
          <MaterialCommunityIcons name="dumbbell" size={24} color="#5a7090" />
          <Text style={styles.bnavLabel}>ออกกำลัง</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bnavItem} onPress={() => navigation.navigate('Schedule')}>
          <Ionicons name="calendar-outline" size={24} color="#5a7090" />
          <Text style={styles.bnavLabel}>ตาราง</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bnavItem} onPress={() => navigation.navigate('Profile')}>
          <Ionicons name="person-outline" size={24} color="#5a7090" />
          <Text style={styles.bnavLabel}>โปรไฟล์</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F1923' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  welcomeText: { fontSize: 32, fontWeight: '800', color: '#fff' },
  subText: { fontSize: 16, color: '#5a7090', marginTop: 10, textAlign: 'center' },
  bigButton: { backgroundColor: '#E63946', paddingVertical: 15, paddingHorizontal: 40, borderRadius: 30, marginTop: 40 },
  bigButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  aiButton: {
    flexDirection: 'row', backgroundColor: '#1A2535',
    paddingVertical: 15, paddingHorizontal: 30, borderRadius: 30,
    marginTop: 15, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: '#E63946',
  },
  nutritionButton: {
    flexDirection: 'row', backgroundColor: '#1A2535',
    paddingVertical: 15, paddingHorizontal: 30, borderRadius: 30,
    marginTop: 15, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: '#2A9D8F',
  },
  aiButtonText: { color: 'white', marginLeft: 10, fontSize: 16, fontWeight: '700' },
  bnav: {
    flexDirection: 'row', backgroundColor: '#0F1923',
    height: 85, alignItems: 'center', paddingBottom: 20,
    borderTopWidth: 1, borderTopColor: '#1A2535'
  },
  bnavItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  bnavLabel: { fontSize: 10, color: '#5a7090', fontWeight: '700', marginTop: 4 },
  bnavLabelActive: { fontSize: 10, color: '#E63946', fontWeight: '800', marginTop: 4 },
  // เพิ่ม style
  statsButton: {
  flexDirection: 'row', backgroundColor: '#1A2535',
  paddingVertical: 15, paddingHorizontal: 30, borderRadius: 30,
  marginTop: 15, alignItems: 'center', justifyContent: 'center',
  borderWidth: 1, borderColor: '#8B5CF6',
},
});