import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
function HomeScreen() {
    return (
        <SafeAreaView>
            <View className="flex-1 items-center justify-center bg-white">
                <Text className="text-xl font-bold text-blue-500">
                    Welcome to Nativewind!
                </Text>
            </View>
        </SafeAreaView>
    );
}

export default HomeScreen

const styles = StyleSheet.create({

});
