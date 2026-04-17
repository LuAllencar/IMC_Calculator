import {View,Text} from "react-native";

function calcularIMC(peso: number, altura: number): number {
    return peso / (altura * altura);
}

export default function IMCScreen(){
    return(
        <View>
            <Text>Tela para calcular seu IMC</Text>
        </View>
    )
}