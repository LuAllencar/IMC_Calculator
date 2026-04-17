import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import AboutScreen from "../screens/AboutScreen";
import EsqueciSenha from "../screens/EsqueciSenhaScreen";
import RedefinirSenha from "../screens/RedefinirSenha";

const Stack = createNativeStackNavigator();

export default function AuthRoutes() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Login" component={LoginScreen} options={{
                title: ""
            }} />
            <Stack.Screen name="Cadastro" component={RegisterScreen} options={{
                title: ""
            }} />
            <Stack.Screen name="Sobre" component={AboutScreen} options={{
                title: ""
            }} />
            <Stack.Screen name="Redefinir Senha" component={RedefinirSenha} options={{
                title: ""
            }} />
            <Stack.Screen name="Esqueci Senha" component={EsqueciSenha} options={{
                title: ""
            }} />
        </Stack.Navigator>
    );
}