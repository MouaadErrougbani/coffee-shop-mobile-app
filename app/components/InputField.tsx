import React from 'react';
import useThemeColors from '../hooks/useThemeColors';
import { TextInput, View, StyleSheet, TextInputProps } from 'react-native';

// Déclarez les types des props
interface InputFieldProps extends TextInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad' | 'url'; // Ajoutez keyboardType comme optionnel
}

const InputField: React.FC<InputFieldProps> = ({
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default', // Valeur par défaut
  ...rest // Permet de passer toutes les autres props de TextInput
}) => {
  const colors = useThemeColors();
  const styles = StyleSheet.create({
    container: {
      marginBottom: 16,
    },
    input: {
      color: colors.white,
      width: 300,
      borderBottomWidth: 1,
      marginLeft: 10,
      borderColor: colors.graieLight,
      padding: 8,
      borderRadius: 4,
    },
  });

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.white}
        keyboardType={keyboardType} // Utilisez la prop keyboardType
        {...rest} // Passez toutes les autres props à TextInput
      />
    </View>
  );
};

export default InputField;