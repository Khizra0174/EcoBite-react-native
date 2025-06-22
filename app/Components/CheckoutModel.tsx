
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';

export default function CheckoutModal({
  isVisible,
  onClose,
  total,
  onPlaceOrder,
}: {
  isVisible: boolean;
  onClose: () => void;
  total: number;
  onPlaceOrder: () => void;
}) {
  return (
    <Modal
      isVisible={isVisible}
      swipeDirection="down"
      onSwipeComplete={onClose}
      style={styles.modal}
    >
      <View style={styles.modalContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Checkout</Text>
          <TouchableOpacity onPress={onClose}>
            <MaterialIcons name="close" size={24} color="black" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.row}>
          <Text style={styles.label}>Delivery</Text>
          <Text style={styles.value}>Select Method</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.row}>
          <Text style={styles.label}>Payment</Text>
          <MaterialIcons name="payment" size={20} color="#4F4F4F" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.row}>
          <Text style={styles.label}>Promo Code</Text>
          <Text style={styles.value}>Pick discount</Text>
        </TouchableOpacity>

        <View style={styles.row}>
          <Text style={styles.label}>Total Cost</Text>
          <Text style={styles.value}>${total.toFixed(2)}</Text>
        </View>

        <Text style={styles.termsText}>
          By placing an order you agree to our <Text style={styles.bold}>Terms</Text> And <Text style={styles.bold}>Conditions</Text>
        </Text>

        <TouchableOpacity style={styles.placeOrderBtn} onPress={onPlaceOrder}>
          <Text style={styles.placeOrderText}>Place Order</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modal: { justifyContent: 'flex-end', margin: 0 },
  modalContainer: {
    backgroundColor: 'white',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingHorizontal: 25,
    paddingTop: 20,
    paddingBottom: 30,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  title: { 
    fontSize: 22, 
    fontWeight: '700' 
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderColor: '#E2E2E2',
  },
  label: { 
    fontSize: 16, 
    color: '#7C7C7C' 
  },
  value: { 
    fontSize: 16, 
    fontWeight: '600' 
  },
  termsText: { 
    marginTop: 20, 
    textAlign:'left',
    fontSize:14, 
    color: '#7C7C7C' 
  },
  bold: { 
    color: 'black', 
    fontWeight: 'bold' 
  },
  placeOrderBtn: {
    marginTop: 25,
    backgroundColor: '#53B175',
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: 'center',
  },
  placeOrderText: { 
    color: 'white', 
    fontSize: 16, 
    fontWeight: 'bold' 
  },
});
