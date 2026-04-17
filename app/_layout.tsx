import { Tabs } from "expo-router";
import { Text, View } from "react-native";
import { colors } from "../uti-theme";

function TabIcon({
  focused,
  label,
  icon,
}: {
  focused: boolean;
  label: string;
  icon: string;
}) {
  return (
    <View
      style={{
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
        paddingTop: 4,
      }}
    >
      <Text style={{ fontSize: 20 }}>{icon}</Text>
      <Text
        style={{
          fontSize: 10,
          fontWeight: focused ? "700" : "400",
          color: focused ? colors.brand.red : colors.neutral.textMuted,
          letterSpacing: 0.5,
          textTransform: "uppercase",
        }}
      >
        {label}
      </Text>
    </View>
  );
}

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.neutral.darkGray,
          borderTopColor: colors.neutral.border,
          borderTopWidth: 1,
          height: 70,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: colors.brand.red,
        tabBarInactiveTintColor: colors.neutral.textMuted,
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} label="Loja" icon="🪖" />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} label="Salvos" icon="♡" />
          ),
        }}
      />
      <Tabs.Screen
        name="cart/index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} label="Carrinho" icon="🛒" />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} label="Perfil" icon="👤" />
          ),
        }}
      />
    </Tabs>
  );
}
