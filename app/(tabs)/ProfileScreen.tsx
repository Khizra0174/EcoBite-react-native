import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  ImageBackground,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function ProfileScreen() {
  const router = useRouter();

  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [name, setName] = useState('Bilbo Baggins');
  const [email, setEmail] = useState('bilbo.baggins@hobbits.shire.me.com');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('JazzCash');


  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [address, setAddress] = useState('Bag End, Hobbiton, The Shire');
  const [cardNumber, setCardNumber] = useState('**** **** **** 1234');

  const handleEditName = () => {
    if (isEditingName) showAlert('Name Updated', name);
    setIsEditingName(!isEditingName);
  };

  const handleEditEmail = () => {
    if (isEditingEmail) showAlert('Email Updated', email);
    setIsEditingEmail(!isEditingEmail);
  };

  const showAlert = (title, message) => {
    Platform.OS === 'web'
      ? alert(`${title}\n${message}`)
      : Alert.alert(title, message);
  };

  const handleMenuPress = (label) => {
    switch (label) {
      case 'Saved Addresses':
        setShowAddressModal(true);
        break;
      case 'Payment Methods':
        setShowPaymentModal(true);
        break;
      case 'Favourites':
        router.push('/favourite');
        break;
    }
  };

  const handleLogout = () => {
    router.replace('/');
  };

  return (
    <ImageBackground
      source={require('../../assets/images/profile-background.jpg')}
      style={styles.bgImage}
    >
      <ScrollView style={styles.container}>
        <View style={styles.profileHeader}>
          <Image
            source={require('../../assets/images/profilePic.jpg')}
            style={styles.profileImage}
          />

          <View style={styles.nameRow}>
            {isEditingName ? (
              <TextInput
                style={[styles.name, styles.input]}
                value={name}
                onChangeText={setName}
              />
            ) : (
              <Text style={styles.name}>{name}</Text>
            )}
            <TouchableOpacity onPress={handleEditName}>
              <Icon
                name={isEditingName ? 'check' : 'edit'}
                size={22}
                color="green"
                style={{ marginLeft: 10 }}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.nameRow}>
            {isEditingEmail ? (
              <TextInput
                style={[styles.email, styles.input]}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
              />
            ) : (
              <Text style={styles.email}>{email}</Text>
            )}
            <TouchableOpacity onPress={handleEditEmail}>
              <Icon
                name={isEditingEmail ? 'check' : 'edit'}
                size={20}
                color="green"
                style={{ marginLeft: 10 }}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.menuList}>
          <MenuItem icon="inventory" label="My Orders" onPress={handleMenuPress} />
          <MenuItem icon="favorite-border" label="Favourites" onPress={handleMenuPress} />
          <MenuItem icon="location-on" label="Saved Addresses" onPress={handleMenuPress} />
          <MenuItem icon="credit-card" label="Payment Methods" onPress={handleMenuPress} />
          <MenuItem icon="settings" label="Settings" onPress={() => {}} />
        </View>

        <View style={styles.logoutContainer}>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Icon name="logout" size={24} color="red" style={{ marginRight: 10 }} />
            <Text style={[styles.menuLabel, { color: 'red' }]}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Modal: Saved Address */}
        <Modal visible={showAddressModal} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Edit Address</Text>
              <TextInput
                value={address}
                onChangeText={setAddress}
                style={styles.modalInput}
              />
              <TouchableOpacity
                style={styles.updateBtn}
                onPress={() => setShowAddressModal(false)}
              >
                <Text style={styles.updateBtnText}>Update</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>


        {/* Modal: Payment Method */}
      <Modal visible={showPaymentModal} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Select Payment Method</Text>

              {['JazzCash', 'COD'].map((method) => (
                <TouchableOpacity
                  key={method}
                  style={styles.paymentOption}
                  onPress={() => setSelectedPaymentMethod(method)}
                >
                  <Text style={styles.paymentText}>{method}</Text>
                  {selectedPaymentMethod === method && (
                    <Icon name="check-circle" size={22} color="green" />
                  )}
                </TouchableOpacity>
              ))}

              <TouchableOpacity
                style={styles.updateBtn}
                onPress={() => setShowPaymentModal(false)}
              >
                <Text style={styles.updateBtnText}>Update</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </ImageBackground>
  );
}

function MenuItem({ icon, label, color = '#333', onPress }) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={() => onPress(label)}>
      <Icon name={icon} size={24} color={color} style={{ marginRight: 15 }} />
      <Text style={[styles.menuLabel, { color }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bgImage: {
    flex: 1,
    resizeMode: 'cover',
    height: 'auto',
    width: 'auto'
  },
  container: {
    backgroundColor: 'rgba(250,250,250,0.5)',
  },
  profileHeader: {
    alignItems: 'center',
    marginTop: 40,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  input: {
    borderBottomWidth: 1,
    borderColor: '#ccc',
    padding: 2,
    width: 200,
  },
  email: {
    fontSize: 16,
    color: '#555',
  },
  menuList: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 1,
  },
  menuLabel: {
    fontSize: 16,
  },
  logoutContainer: {
    marginTop: 40,
    alignItems: 'center',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: 'red',
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalInput: {
    borderBottomWidth: 1,
    borderColor: '#aaa',
    marginBottom: 20,
    fontSize: 16,
    padding: 5,
  },
  closeText: {
    color: 'blue',
    fontSize: 16,
    textAlign: 'right',
  },
  paymentOption: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingVertical: 12,
  paddingHorizontal: 10,
  borderBottomWidth: 1,
  borderColor: '#ddd',
},
paymentText: {
  fontSize: 16,
},
updateBtn: {
  marginTop: 20,
  backgroundColor: 'green',
  paddingVertical: 10,
  borderRadius: 8,
  alignItems: 'center',
},
updateBtnText: {
  color: 'white',
  fontSize: 16,
  fontWeight: 'bold',
}

});
