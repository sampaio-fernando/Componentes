import  React, {useState} from "react";
import { View, Text, TextInput, Button} from "react-native";

function Capturar(){
    const [mensagem, setMensagem] = useState('');
    const limpar = () =>{
        setMensagem('');
    } 
    return(
        <View>
            <TextInput 
            placeholder="Digite aqui..."
            value={mensagem}
            onChangeText={setMensagem}
            />

            <Text>Você digitou: {mensagem}</Text>
            <Button onPress={limpar} title="Limpar"></Button>  
        </View>
    );
}

export default Capturar;