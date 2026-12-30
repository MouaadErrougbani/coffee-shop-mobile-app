import React, { useState } from 'react';
import { Alert, StyleSheet, Text, View, TouchableOpacity, ScrollView, Image, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import InputField from '../components/InputField'; // Assurez-vous d'avoir ce composant
import { Picker } from '@react-native-picker/picker';
import * as ImagePicker from 'expo-image-picker';
import useThemeColors from '../hooks/useThemeColors';
import { addProduct } from '../data';

const AddProductScreen = () => {
  const [name, setName] = useState('');
  const [descName, setDescName] = useState('');
  const [description, setDescription] = useState('');
  const [stat, setStat] = useState('init');
  const [price, setPrice] = useState('');
  const [origin, setOrigin] = useState('');
  const [quantity, setQuantity] = useState('');
  const [productType, setProductType] = useState('init');1
  const [imageUri, setImageUri] = useState<string | null>(null);
  const colors = useThemeColors();

  const logo = require('../screens/img.jpg');

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    if (!name || !descName || !description || !price || !quantity || !origin || productType!='init' || stat!='init') {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    const productData = {
      name,
      descName,
      description,
      stat,
      price,
      quantity,
      productType,
      imageUri,
      origin,
    };
    addProduct(productData);
    //initAddProduct();
    Alert.alert('Succès', 'Produit ajouté avec succès');
  };

  const initAddProduct=()=>{
    setDescName('');
    setDescription('')
    setImageUri('')
    setName('')
    setOrigin('')
    setPrice('')
    setProductType('')
    setQuantity('')
    setStat('')
  }
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.black,
      paddingHorizontal: 20,
      paddingVertical: 30,
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      textAlign: 'center',
      color: colors.graieLight,
      marginBottom: 20,
    },
    input: {
      borderWidth: 1,
      padding: 12,
      borderRadius: 10,
      marginBottom: 16,
      borderColor: colors.orange,
      color: colors.graieLight,
    },
    label: {
      fontSize: 16,
      color: colors.graieLight,
      marginBottom: 10,
    },
    picker: {
      height: 50,
      width: '100%',
      borderWidth: 1,
      borderColor: colors.orange,
      backgroundColor: colors.blackBleu,
      borderRadius: 10,
      marginBottom: 20,
      color: colors.graieLight,
    },
    button: {
      backgroundColor: colors.orange,
      paddingVertical: 15,
      paddingHorizontal: 20,
      borderRadius: 30,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    },
    buttonText: {
      color: colors.white,
      fontSize: 18,
      fontWeight: '600',
    },
    image: {
      width: 200,
      height: 200,
      borderRadius: 10,
      marginVertical: 20,
      alignSelf: 'center',
    },
    logo: {
      width: 100,
      height: 100,
      borderRadius: 50,
      alignSelf: 'center',
      marginBottom: 20,
    },
  });

  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <Text style={styles.title}>Ajouter un produit</Text>

        <InputField onChangeText={setName} value={name} placeholder="Nom du produit" style={styles.input} />
        <InputField onChangeText={setDescName} value={descName} placeholder="Description courte" style={styles.input} />
        <InputField onChangeText={setDescription} value={description} placeholder="Description détaillée" style={styles.input} />
        <InputField
          onChangeText={setPrice}
          value={price}
          placeholder="Prix"
          keyboardType="numeric"
          style={styles.input}
        />
        <InputField
          onChangeText={setQuantity}
          value={quantity}
          placeholder="Quantité"
          keyboardType="numeric"
          style={styles.input}
        />
        <InputField onChangeText={setOrigin} value={origin} placeholder="Origine" style={styles.input} />

        <Text style={styles.label}>Type de produit</Text>
        <Picker
          selectedValue={productType}
          onValueChange={(itemValue) => setProductType(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Sélectionnez un type de produit" value="init" enabled={false} />
          <Picker.Item label="Type 1" value="Type 1" />
          <Picker.Item label="Type 2" value="Type 2" />
          <Picker.Item label="Type 3" value="Type 3" />
        </Picker>

        <Text style={styles.label}>État du produit</Text>
        <Picker
          selectedValue={stat}
          onValueChange={(itemValue) => setStat(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Sélectionnez un état" value="init" enabled={false} />
          <Picker.Item value="Green coffee beans" label="Green coffee beans" />
          <Picker.Item value="Roasting" label="Roasting" />
          <Picker.Item value="Medium Roast" label="Medium Roast" />
          <Picker.Item value="Dark Roast" label="Dark Roast" />
          <Picker.Item value="Packaging" label="Packaging" />
        </Picker>

        <Button title="Choisir une image" onPress={pickImage} />
        {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Ajouter le produit</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default AddProductScreen;
