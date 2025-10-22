import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View className=" flex flex-1 items-center justify-center bg-red-400">
        <Text className="text-white font-bold text-2xl">HomePage</Text>
      </View>
    </SafeAreaView>
  );
};
export default Home;
