import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { Buffer } from 'buffer'; // Import explicite de Buffer

type ProduitProps = {
  image: Uint8Array | null;
};

const ProduitComponent: React.FC<ProduitProps> = ({ image }) => {
  return (
    <View style={styles.container}>
      {image ? (
        <Image
          source={{ uri: `data:image/png;base64,${Buffer.from(image).toString('base64')}` }}
          style={styles.image}
          resizeMode="contain"
        />
      ) : (
        <View style={styles.placeholder}>
          <Image source={require('@/app/assets/images/imageCoffeTest.png')} style={styles.image} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  image: {
    width: 100,
    height: 100,
  },
  placeholder: {
    width: 100,
    height: 100,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ProduitComponent;

