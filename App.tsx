import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (

    <View>
      <Text>Mi agenda</Text>
      <Text>Erick Guaillas</Text>
      <Button title="Clases"
      onPress={() => Alert.alert('Clases', 'Matematica, Programacion, Quimica')}/>
       <Button title="Actividades"
      onPress={() => Alert.alert('Actividades', 'Insumo1, Insumo2, Insumo3')}/>
       <Button title="Recordatorios"
      onPress={() => Alert.alert('Recordatorios', 'No hay recordaotrios')}/>
  </View>
    
  );
}

