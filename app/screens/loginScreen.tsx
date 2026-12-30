import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Alert, Image } from 'react-native';
import InputField from '../components/InputField';
import useThemeColors from '../hooks/useThemeColors';
import { useUserContext } from '../contexts/contextUser';
import { Switch } from 'react-native';

const LogoImage = require('./img.jpg');

type Props = {
  setConnect: (isConnect: boolean) => void;
  setAffich: (affich: string) => void;
};

const LoginScreen = ({ setConnect, setAffich }: Props) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const userContext = useUserContext();
  const colors = useThemeColors();

  // Vérifier si l'utilisateur est déjà connecté
  useEffect(() => {
    if (userContext.estConnecte()) {
      setAffich('');
      setConnect(true);
    }
  }, []);

  // Gestion de la connexion
  const loginHandler = async () => {
    if (!username || !password) {
      Alert.alert('Erreur', 'Veuillez saisir des champs corrects.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(username)) {
      Alert.alert('Erreur', 'Veuillez entrer un email valide.');
      return;
    }

    try {
      const user =   await userContext.verifierUser(username, password);
      if(user != null){
        Alert.alert('Bienvenue', 'Vous êtes connecté avec succès.');
        userContext.user = user;
        setConnect(true);
        setAffich('');
        return;
      }else {
        if(user == null){
          Alert.alert('Incorect', 'user ou mot de passe n\'est pas connect');
          return;
        }else {
          Alert.alert('Error', 'Veuillez esayer autre fois');
          return;
        }
      }
    } catch (error) {
      Alert.alert('Erreur', 'Identifiants incorrects ou compte inexistant.');
    }
  };

  // Redirection vers la page d'inscription
  const navigateToSignup = () => {
    setAffich('Signup');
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
      width: '80%',
      borderRadius: 20,
      alignItems: 'center',
      marginVertical: 10,
    },
    buttonText: {
      color: colors.graieLight,
      fontSize: 16,
    },
    link: {
      marginTop: 20,
      alignItems: 'center',
    },
    linkText: {
      color: '#007BFF',
      fontSize: 16,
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
      <Image source={LogoImage} style={styles.logo} />
      <Text style={styles.title}>Bienvenue sur Coffee Shop</Text>
      <InputField placeholder="Email" value={username} onChangeText={setUsername} />
      <InputField placeholder="Mot de passe" value={password} onChangeText={setPassword} secureTextEntry />
      <View style={styles.checkboxContainer}>
        <Switch value={isAdmin} onValueChange={setIsAdmin} />
        <Text style={styles.checkboxText}>Admin</Text>
      </View>
      <TouchableOpacity onPress={loginHandler} style={styles.button}>
        <Text style={styles.buttonText}>Se connecter</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={navigateToSignup} style={styles.link}>
        <Text style={styles.linkText}>Créer un compte</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;
