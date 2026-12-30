import React, { useState } from 'react';
import { Alert, StyleSheet, Text, View, TouchableOpacity, Image, ScrollView, Switch } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import InputField from '../components/InputField';
import { useNavigation } from '@react-navigation/native';
import useThemeColors from '../hooks/useThemeColors';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParam, User } from '../styles/types';
import { useUserContext } from '../contexts/contextUser';

type Props = {
  setConnect: (isConnect: boolean) => void;
  setAffich: (affich: string) => void;
};

const SignupScreen = ({ setAffich , setConnect}: Props) => {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('');
  const [telephone, setTelephone] = useState('');
  const [adress, setAdress] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const userContext = useUserContext();
  const colors = useThemeColors();

  
  // Fonction pour sélectionner et encoder l'image
  const pickImage = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 1,
        maxWidth: 1024,
        maxHeight: 1024,
        includeBase64: true, // Important pour récupérer l'image en base64
      },
      (response) => {
        if (response.didCancel) {
          console.log('Sélection d\'image annulée');
        } else if (response.errorCode) {
          console.log('Erreur ImagePicker : ', response.errorMessage);
        } else {
          const base64Image = response.assets?.[0]?.base64 || null;
          setImage(base64Image);
        }
      }
    );
  };

  const signupHandler = async (): Promise<void> => {
    const nomTrim = nom.trim();
    const prenomTrim = prenom.trim();
    const emailTrim = email.trim();
    const pwdTrim = pwd.trim();

    if (!nomTrim || !prenomTrim || !emailTrim || !pwdTrim) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(emailTrim)) {
      Alert.alert('Erreur', 'Veuillez entrer un email valide');
      return;
    }

    if (pwdTrim.length < 6) {
      Alert.alert('Erreur', 'Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    try {
      const newUser: User = {
        id:-1, // Générer un ID unique
        nom: nomTrim ?? "",
        prenom: prenomTrim ?? "",
        email: emailTrim,
        pwd: pwdTrim ?? "",
        type: isAdmin ? true : false,
        telephone: telephone.trim() ?? "" ,
        adress: adress.trim() ?? "",
        image  ,
      };
        const createdUser = await userContext.ajouterUser(newUser);
      if (createdUser) {
        userContext.changerEtatConnexion(true);
        Alert.alert('Succès', 'Compte créé avec succès');
        userContext.user =  createdUser;
        setConnect(true);
        setAffich("");
        return;
      } else {
        Alert.alert('Erreur', 'Échec de la création du compte');
      }
    } catch (error) {
      console.error('Erreur lors de l\'inscription :', error);
      Alert.alert('Erreur', 'Une erreur inattendue est survenue');
    }
  };

  const navigateToLogin = () => {
    setAffich('login');
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.black,
      justifyContent: 'center',
      alignItems: 'center',
    },
    logo: {
      width: 150,
      height: 150,
      alignSelf: 'center',
      marginBottom: 20,
      borderRadius: 75,
      backgroundColor: colors.graieLight,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      textAlign: 'center',
      color: colors.graieLight,
      marginBottom: 30,
    },
    button: {
      backgroundColor: colors.orange,
      padding: 15,
      width: '90%',
      borderRadius: 10,
      alignItems: 'center',
      marginVertical: 10,
    },
    buttonText: {
      color: colors.graieLight,
      fontSize: 16,
      fontWeight: '600',
    },
    link: {
      marginTop: 20,
      alignItems: 'center',
    },
    textLink: {
      fontSize: 16,
      color: '#007BFF',
      fontWeight: 'bold',
    },
    checkboxContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 10,
    },
    checkboxText: {
      fontSize: 16,
      color: colors.graieLight,
    },
  });

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center' }}>
        {image ? (
          <Image source={{ uri: image }} style={styles.logo} />
        ) : (
          <View style={[styles.logo, { justifyContent: 'center', alignItems: 'center' }]}>
            <Text style={{ color: colors.graieLight }}>Aucune image</Text>
          </View>
        )}
        <Text style={styles.title}>Créez votre Compte</Text>
        <InputField onChangeText={setNom} value={nom} placeholder="Nom" />
        <InputField onChangeText={setPrenom} value={prenom} placeholder="Prénom" />
        <InputField onChangeText={setEmail} value={email} placeholder="Email" keyboardType="email-address" />
        <InputField onChangeText={setPwd} value={pwd} placeholder="Mot de passe" secureTextEntry />
        <InputField onChangeText={setTelephone} value={telephone} placeholder="Téléphone (optionnel)" keyboardType="phone-pad" />
        <InputField onChangeText={setAdress} value={adress} placeholder="Adresse (optionnel)" />

        <TouchableOpacity onPress={pickImage} style={styles.button}>
          <Text style={styles.buttonText}>Sélectionner une image</Text>
        </TouchableOpacity>

        <View style={styles.checkboxContainer}>
          <Switch value={isAdmin} onValueChange={setIsAdmin} />
          <Text style={styles.checkboxText}>Admin</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={signupHandler}>
          <Text style={styles.buttonText}>S'inscrire</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.link} onPress={navigateToLogin}>
          <Text style={styles.textLink}>Se connecter</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default SignupScreen;
