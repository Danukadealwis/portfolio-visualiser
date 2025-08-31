import { Stack } from "expo-router";
import {View} from "react-native";

export default function RootLayout() {
  return (
      <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
          <Stack>
            <Stack.Screen
                name="index"
                options={{
                  headerShown: false // This removes the default header
                }}
            />
            <Stack.Screen
                name="add-stock"
                options={{
                  headerShown: false // This removes the default header
                }}
            />
          </Stack>
      </View>
  );
}
