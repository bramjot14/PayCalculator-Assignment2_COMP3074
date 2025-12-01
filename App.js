
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  Modal,
  Pressable,
} from 'react-native';

export default function App() {
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  const [pay, setPay] = useState(null);
  const [overtimePay, setOvertimePay] = useState(null);
  const [totalPay, setTotalPay] = useState(null);
  const [tax, setTax] = useState(null);

  const [aboutVisible, setAboutVisible] = useState(false);

  const parsePositiveNumber = (value) => {
    const n = parseFloat(value);
    if (isNaN(n) || n < 0) {
      return null;
    }
    return n;
  };

  const formatMoney = (value) => {
    if (value === null) {
      return '-';
    }
    return '$' + value.toFixed(2);
  };

  const handleCalculate = () => {
    const h = parsePositiveNumber(hours);
    const r = parsePositiveNumber(rate);
    const t = parsePositiveNumber(taxRate);

    if (h === null || r === null || t === null) {
      Alert.alert('Invalid input', 'Please enter positive numbers for hours, rate and tax rate.');
      return;
    }

    const baseHours = Math.min(h, 40);
    const overtimeHours = Math.max(h - 40, 0);

    const basePay = baseHours * r;
    const overtime = overtimeHours * r * 1.5;
    const total = basePay + overtime; // Assignment 2 instruction

    const taxAmount = total * t; // Assignment 2 instructions

    setPay(basePay);
    setOvertimePay(overtime);
    setTotalPay(total);
    setTax(taxAmount);
  };

  const handleClear = () => {
    setHours('');
    setRate('');
    setTaxRate('');
    setPay(null);
    setOvertimePay(null);
    setTotalPay(null);
    setTax(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Pay Calculator</Text>

        <TextInput
          style={styles.input}
          placeholder="Hours worked (e.g. 42)"
          keyboardType="numeric"
          value={hours}
          onChangeText={setHours}
        />

        <TextInput
          style={styles.input}
          placeholder="Hourly rate (e.g. 20.5)"
          keyboardType="numeric"
          value={rate}
          onChangeText={setRate}
        />

        <TextInput
          style={styles.input}
          placeholder="Tax rate (e.g. 0.20)"
          keyboardType="numeric"
          value={taxRate}
          onChangeText={setTaxRate}
        />

        <View style={styles.buttonRow}>
          <Button title="Calculate" onPress={handleCalculate} />
        </View>

        <View style={styles.buttonRow}>
          <Button title="Clear" color="#666666" onPress={handleClear} />
        </View>

        <Text style={styles.resultText}>Pay: {formatMoney(pay)}</Text>
        <Text style={styles.resultText}>Overtime Pay: {formatMoney(overtimePay)}</Text>
        <Text style={styles.resultText}>Total Pay: {formatMoney(totalPay)}</Text>
        <Text style={styles.resultText}>Tax: {formatMoney(tax)}</Text>

        <View style={styles.aboutButton}>
          <Button title="About" onPress={() => setAboutVisible(true)} />
        </View>

        <Modal
          visible={aboutVisible}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setAboutVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.aboutTitle}>About</Text>
              <Text style={styles.aboutText}>
                Simple pay calculator created for COMP3074 Assignment 2 using React Native.
              </Text>
              <Text style={styles.aboutText}>Student: Bramjot Singh</Text>
              <Text style={styles.aboutText}>Student ID: 101511990</Text>

              <Pressable style={styles.closeButton} onPress={() => setAboutVisible(false)}>
                <Text style={styles.closeButtonText}>Close</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContent: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 12,
    fontSize: 16,
  },
  buttonRow: {
    marginTop: 4,
    marginBottom: 4,
  },
  resultText: {
    fontSize: 16,
    marginTop: 8,
  },
  aboutButton: {
    marginTop: 24,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 8,
    width: '80%',
    elevation: 4,
  },
  aboutTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  aboutText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 4,
  },
  closeButton: {
    marginTop: 16,
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    borderRadius: 4,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
