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
            placeholder="Digite algo aqui..."
            value={mensagem}
            onChangeText={setMensagem}
            />

            <Text>{mensagem === ('') ? 'Nada digitado ainda...' : `Você digitou: ${mensagem}`}</Text>
            {/* if else reduzido */}
            <Button onPress={limpar} title="Limpar"></Button>  
        </View>
    );
}

export default Capturar;