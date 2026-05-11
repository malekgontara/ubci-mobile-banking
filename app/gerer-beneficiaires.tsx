import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TextInput,
  TouchableOpacity, Alert, Modal, ScrollView, ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useBeneficiariesViewModel, Beneficiary } from '../viewmodels/useBeneficiariesViewModel';

export default function GererBeneficiaires() {
  const { list, loading, add, remove } = useBeneficiariesViewModel();
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newB, setNewB] = useState({
    name: '', email: '', accountNumber: '', type: 'Interne'
  });

  const filtered = list.filter(b =>
    b.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = async () => {
    if (!newB.name || !newB.email || !newB.accountNumber) {
      return Alert.alert('Tous les champs sont requis');
    }
    try {
      await add(newB);
      setShowModal(false);
      setNewB({ name:'',email:'',accountNumber:'',type:'Interne' });
    } catch {
      Alert.alert('Erreur', 'Ajout impossible');
    }
  };

  if (loading) {
    return <ActivityIndicator style={{flex:1}} size="large" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gérer mes bénéficiaires</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Rechercher..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item)=>item._id}
        renderItem={({item}) => (
          <View style={styles.beneficiaryCard}>
            <Text style={styles.beneficiaryText}>
              {item.name} ({item.type})
            </Text>
            <TouchableOpacity onPress={()=> remove(item._id)}>
              <Ionicons name="trash-outline" size={20} color="red" />
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity style={styles.addBtn} onPress={()=>setShowModal(true)}>
        <Ionicons name="person-add-outline" size={20} color="#fff" />
        <Text style={styles.addBtnText}>Ajouter un bénéficiaire</Text>
      </TouchableOpacity>

      {/* Modal d’ajout */}
      <Modal visible={showModal} animationType="slide">
        <ScrollView contentContainerStyle={styles.modalContent}>
          <Text style={styles.modalTitle}>Ajouter un bénéficiaire</Text>

          {['name','email','accountNumber','type'].map((field) => (
            <TextInput
              key={field}
              style={styles.input}
              placeholder={field === 'type' ? 'Interne / Domestique' : field.charAt(0).toUpperCase()+field.slice(1)}
              value={(newB as any)[field]}
              onChangeText={(val)=> setNewB((prev)=> ({...prev,[field]:val}))}
            />
          ))}

          <TouchableOpacity style={styles.submitBtn} onPress={handleAdd}>
            <Text style={styles.submitText}>Soumettre</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={()=>setShowModal(false)}>
            <Text style={{color:'gray',marginTop:10}}>Annuler</Text>
          </TouchableOpacity>
        </ScrollView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20 },
  title: { fontSize:22,fontWeight:'bold',marginBottom:12 },
  searchInput: {
    padding:10, backgroundColor:'#f0f0f0', borderRadius:8, marginBottom:10
  },
  beneficiaryCard: {
    flexDirection:'row',justifyContent:'space-between',
    padding:12,backgroundColor:'#f9f9f9',
    borderRadius:8, marginBottom:8, borderWidth:1,borderColor:'#ddd'
  },
  beneficiaryText: { fontSize:16 },
  addBtn: {
    flexDirection:'row',alignItems:'center',justifyContent:'center',
    backgroundColor:'#126b4a', padding:12,borderRadius:8,marginTop:16
  },
  addBtnText:{ color:'#fff',marginLeft:6 },
  modalContent:{ padding:20 },
  modalTitle:{ fontSize:20,fontWeight:'bold',marginBottom:16 },
  input: {
    borderWidth:1,borderColor:'#ccc',borderRadius:8,
    padding:10,marginBottom:12
  },
  submitBtn:{
    backgroundColor:'#126b4a',padding:12,borderRadius:8
  },
  submitText:{ color:'#fff',textAlign:'center' }
});
