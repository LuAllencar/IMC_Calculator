import { ScrollView, Text, StyleSheet, TouchableOpacity, View } from "react-native";
import { useAuth } from '../contexts/AuthContext';

export default function HomeScreen({ navigation }: any) {
    const { user } = useAuth();

    const features = [
        { title: 'Dashboard', description: 'Visualize um resumo das suas atividades, progresso e estatísticas de saúde.', icon: '📊', screen: 'Dashboard' },
        { title: 'Calculadora de IMC', description: 'Calcule seu Índice de Massa Corporal e receba recomendações.', icon: '⚖️', screen: 'IMC Calculator' },
        { title: 'Histórico', description: 'Acompanhe seu histórico de cálculos e progresso.', icon: '📈', screen: 'Historico' },
        { title: 'Objetivos', description: 'Defina e acompanhe seus objetivos de saúde.', icon: '🎯', screen: 'Objetivo' },
        { title: 'Recomendações', description: 'Receba dicas personalizadas para uma vida saudável.', icon: '💡', screen: 'Recomendacao' },
    ];

    const handleFeaturePress = (screen: string | null) => {
        if (screen) {
            navigation.navigate(screen);
        }
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.welcomeTitle}>Bem-vindo de volta, {user?.name || 'Usuário'}!</Text>
                <Text style={styles.subtitle}>Explore as funcionalidades do seu app de saúde</Text>
            </View>

            <View style={styles.featuresContainer}>
                {features.map((feature, index) => (
                    <TouchableOpacity key={index} style={styles.featureCard} onPress={() => handleFeaturePress(feature.screen)}>
                        <Text style={styles.featureIcon}>{feature.icon}</Text>
                        <Text style={styles.featureTitle}>{feature.title}</Text>
                        <Text style={styles.featureDescription}>{feature.description}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.aboutButton} onPress={() => navigation.navigate('Historico')}>
                    <Text style={styles.aboutText}>Ver Histórico</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    header: {
        backgroundColor: '#4CAF50',
        paddingVertical: 40,
        paddingHorizontal: 20,
        alignItems: 'center',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 10,
    },
    welcomeTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 18,
        color: '#e8f5e8',
        textAlign: 'center',
        opacity: 0.9,
    },
    featuresContainer: {
        paddingHorizontal: 20,
        paddingTop: 30,
        paddingBottom: 20,
    },
    featureCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 5,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#e9ecef',
    },
    featureIcon: {
        fontSize: 50,
        marginBottom: 15,
    },
    featureTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
        textAlign: 'center',
    },
    featureDescription: {
        fontSize: 15,
        color: '#666',
        textAlign: 'center',
        lineHeight: 22,
    },
    footer: {
        paddingHorizontal: 20,
        paddingBottom: 40,
        alignItems: 'center',
    },
    aboutButton: {
        backgroundColor: '#2196F3',
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    aboutText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
           