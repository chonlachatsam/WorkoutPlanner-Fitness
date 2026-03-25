import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'; // เพิ่มการ Import ไอคอน
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useApp } from '../context/AppContext';

export default function ProfileScreen({ navigation }) {
  const { currentWeek } = useApp();
  
  // State สำหรับข้อมูลผู้ใช้
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('Gym User');
  const [email, setEmail] = useState('user@example.com');
  const [phone, setPhone] = useState('081-234-5678');
  
  // State สำหรับการตั้งค่า
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          {/* Avatar Section */}
          <View style={styles.headerSection}>
            <View style={styles.avatarCircle}>
              <Ionicons name="person" size={50} color="#E63946" />
              <TouchableOpacity style={styles.cameraIcon}>
                <Ionicons name="camera" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
            
            {isEditing ? (
              <TextInput 
                style={styles.nameInput}
                value={name}
                onChangeText={setName}
                autoFocus
              />
            ) : (
              <Text style={styles.userName}>{name}</Text>
            )}
            <Text style={styles.userSub}>สมาชิกสัปดาห์ที่ {currentWeek}</Text>
          </View>

          {/* Info Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>ข้อมูลส่วนตัว</Text>
              <TouchableOpacity onPress={() => setIsEditing(!isEditing)}>
                <Text style={styles.editBtnText}>{isEditing ? 'บันทึก' : 'แก้ไขชื่อ'}</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>อีเมล</Text>
                <TextInput 
                  style={styles.infoValue}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  placeholder="ยังไม่ได้ระบุ"
                  placeholderTextColor="#5a7090"
                />
              </View>
              <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
                <Text style={styles.infoLabel}>เบอร์โทร</Text>
                <TextInput 
                  style={styles.infoValue}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  placeholder="ยังไม่ได้ระบุ"
                  placeholderTextColor="#5a7090"
                />
              </View>
            </View>
          </View>

          {/* Settings Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>การตั้งค่า</Text>
            <View style={styles.infoCard}>
              <View style={styles.switchRow}>
                <View>
                  <Text style={styles.switchLabel}>การแจ้งเตือน</Text>
                  <Text style={styles.switchSub}>รับแจ้งเตือนเมื่อถึงเวลาฝึก</Text>
                </View>
                <Switch 
                  value={notifEnabled}
                  onValueChange={setNotifEnabled}
                  trackColor={{ false: '#1A2535', true: '#E63946' }}
                />
              </View>
              <View style={[styles.switchRow, { borderBottomWidth: 0 }]}>
                <View>
                  <Text style={styles.switchLabel}>เสียงและสั่น</Text>
                </View>
                <Switch 
                  value={soundEnabled}
                  onValueChange={setSoundEnabled}
                  trackColor={{ false: '#1A2535', true: '#E63946' }}
                />
              </View>
            </View>
          </View>

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutBtn}>
            <Text style={styles.logoutText}>ออกจากระบบ</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom Nav - ปรับปรุงใหม่พรีเมียมเหมือนทุกหน้า */}
      <View style={styles.bnav}>
        <TouchableOpacity style={styles.bnavitem} onPress={() => navigation.navigate('Home')}>
          <Ionicons name="home-outline" size={24} color="#5a7090" />
          <Text style={styles.bnavlabel}>หน้าหลัก</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bnavitem} onPress={() => navigation.navigate('ExercisePicker')}>
          <MaterialCommunityIcons name="dumbbell" size={24} color="#5a7090" />
          <Text style={styles.bnavlabel}>ออกกำลัง</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bnavitem} onPress={() => navigation.navigate('Schedule')}>
          <Ionicons name="calendar-outline" size={24} color="#5a7090" />
          <Text style={styles.bnavlabel}>ตาราง</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bnavitem}>
          <Ionicons name="person" size={26} color="#E63946" />
          <Text style={[styles.bnavlabel, { color: '#E63946', fontWeight: '800' }]}>โปรไฟล์</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F1923' },
  scrollContent: { paddingBottom: 120 },
  headerSection: { alignItems: 'center', marginVertical: 30 },
  avatarCircle: { 
    width: 100, 
    height: 100, 
    borderRadius: 50, 
    backgroundColor: '#1A2535', 
    justifyContent: 'center', 
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E63946',
    position: 'relative'
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#E63946',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#0F1923'
  },
  userName: { color: '#fff', fontSize: 24, fontWeight: '800', marginTop: 15 },
  nameInput: { color: '#fff', fontSize: 24, fontWeight: '800', marginTop: 15, borderBottomWidth: 1, borderBottomColor: '#E63946', minWidth: 150, textAlign: 'center' },
  userSub: { color: '#5a7090', fontSize: 14, marginTop: 5 },
  
  section: { paddingHorizontal: 20, marginBottom: 25 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { color: '#5a7090', fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },
  editBtnText: { color: '#E63946', fontWeight: '700', fontSize: 14 },
  
  infoCard: { backgroundColor: '#1A2535', borderRadius: 20, paddingHorizontal: 15 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#2a3a4a' },
  infoLabel: { color: '#5a7090', fontSize: 14 },
  infoValue: { color: '#fff', fontSize: 14, textAlign: 'right', flex: 1, marginLeft: 20 },
  
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#2a3a4a' },
  switchLabel: { color: '#fff', fontSize: 15, fontWeight: '600' },
  switchSub: { color: '#5a7090', fontSize: 12, marginTop: 2 },
  
  logoutBtn: { marginHorizontal: 20, marginTop: 10, padding: 18, borderRadius: 20, backgroundColor: 'rgba(230, 57, 70, 0.1)', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(230, 57, 70, 0.2)' },
  logoutText: { color: '#E63946', fontWeight: '800', fontSize: 16 },

  bnav: { 
    flexDirection: 'row', 
    height: 85, 
    borderTopWidth: 1, 
    borderTopColor: '#1A2535', 
    justifyContent: 'space-around', 
    alignItems: 'center', 
    position: 'absolute', 
    bottom: 0, 
    left: 0, 
    right: 0, 
    backgroundColor: '#0F1923',
    paddingBottom: 20
  },
  bnavitem: { alignItems: 'center', justifyContent: 'center' },
  bnavlabel: { fontSize: 10, color: '#5a7090', fontWeight: '700', marginTop: 4 },
});