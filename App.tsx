import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (

    <View>
      <Text>UETS</Text>
      <Text>Bienvenido a la web de la UETS</Text>
      <Button title="Oferta Academica"
      onPress={() => Alert.alert('Oferta', '10MO 9NO 8VO')}/>
       <Button title="Horarios"
      onPress={() => Alert.alert('Horarios', 'Aqui estaran tus horarios')}/>
       <Button title="Contacto"
      onPress={() => Alert.alert('Contacto', 'Telefono:067996954')}/>
  </View>
    
  );
}

