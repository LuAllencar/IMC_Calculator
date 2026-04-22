import { createDrawerNavigator } from "@react-navigation/drawer";
import HomeScreen from "../screens/HomeScreen";
import DashboardScreen from "../screens/DashboardScreen";
import IMCScreen from "../screens/IMCScreen";
import Historico from "../screens/HistoricoScreen";
import Objetivo from "../screens/ObjetivoScreen";
import Recomendacao from "../screens/RecomendacaoScreen";

const Drawer = createDrawerNavigator();

export default function DrawerRoutes() {
    return (
        <Drawer.Navigator>
            <Drawer.Screen name="Home" component={HomeScreen} />
            <Drawer.Screen name="Dashboard" component={DashboardScreen} />
            <Drawer.Screen name="IMC Calculator" component={IMCScreen} />
            <Drawer.Screen name="Historico" component={Historico} />
            <Drawer.Screen name="Objetivo" component={Objetivo} />
            <Drawer.Screen name="Recomendacao" component={Recomendacao} />
        </Drawer.Navigator>
    );
}