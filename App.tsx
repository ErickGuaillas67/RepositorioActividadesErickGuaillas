import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (

    <View>
      <Text>Presiona el boton para recibir un saludo</Text>
     
      <Button title="SALUDAR"
      onPress={() => Alert.alert('Hola', 'Bienvenido a mi aplicación')}/>
  </View>
    
  );
}

