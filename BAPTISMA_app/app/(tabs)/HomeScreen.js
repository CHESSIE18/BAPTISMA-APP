import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView
} from 'react-native';

export default function HomeScreen() {
  const [search, setSearch] = useState('');

  // BUTTON ACTIONS (Alert required)
  const handleShop = () => {
    Alert.alert("Shop", "Welcome to the store!");
  };

  const handleOffer = () => {
    Alert.alert("Offer", "You got 20% discount!");
  };

  const handleCategory = () => {
    Alert.alert("Category", "Viewing categories");
  };

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerText}>My Store</Text>
        <Text style={styles.subText}>Best deals everyday</Text>
      </View>

      {/* TEXTINPUT (REQUIRED) */}
      <TextInput
        style={styles.input}
        placeholder="Search products..."
        value={search}
        onChangeText={setSearch}
      />

      {/* FEATURED SECTION */}
      <View style={styles.section}>
        <Text style={styles.title}>Featured Products</Text>

        <View style={styles.row}>
          <View style={styles.card}>
            <Text>Headphones</Text>
            <Text>$50</Text>
          </View>

          <View style={styles.card}>
            <Text>Smart Watch</Text>
            <Text>$80</Text>
          </View>
        </View>
      </View>

      {/* CATEGORIES */}
      <View style={styles.section}>
        <Text style={styles.title}>Categories</Text>

        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={handleCategory}>
            <Text style={styles.buttonText}>Electronics</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={handleCategory}>
            <Text style={styles.buttonText}>Clothing</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* SPECIAL OFFERS */}
      <View style={styles.section}>
        <Text style={styles.title}>Special Offers</Text>
        <Text>🔥 Up to 50% OFF!</Text>

        <TouchableOpacity style={styles.offerButton} onPress={handleOffer}>
          <Text style={styles.buttonText}>View Offer</Text>
        </TouchableOpacity>
      </View>

      {/* SHOP BUTTON */}
      <TouchableOpacity style={styles.shopButton} onPress={handleShop}>
        <Text style={styles.buttonText}>Shop Now</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
    padding: 15,
  },

  header: {
    backgroundColor: '#273c75',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },

  headerText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },

  subText: {
    color: '#dcdde1',
  },

  input: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
  },

  section: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  card: {
    backgroundColor: '#dcdde1',
    padding: 10,
    borderRadius: 8,
    width: '48%',
  },

  button: {
    backgroundColor: '#44bd32',
    padding: 10,
    borderRadius: 8,
    width: '48%',
    alignItems: 'center',
  },

  offerButton: {
    backgroundColor: '#e84118',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },

  shopButton: {
    backgroundColor: '#0097e6',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});