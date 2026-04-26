import { router } from "expo-router";
import {
  FlatList,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../uti-theme";
import { useStore } from "./_layout";

const MENU_ITEMS = [
  { icon: "📦", label: "Meus Pedidos", sub: "Acompanhe seus pedidos" },
  { icon: "📍", label: "Endereços", sub: "Gerencie seus endereços" },
  { icon: "💳", label: "Pagamentos", sub: "Cartões e formas de pagamento" },
  { icon: "🔔", label: "Notificações", sub: "Alertas e promoções" },
  { icon: "❓", label: "Ajuda", sub: "Suporte e FAQ" },
];

export default function ProfilePage() {
  const { cartItems, favorites } = useStore();

  const totalSpent = cartItems
    .reduce((acc, item) => acc + item.priceNum * item.qty, 0)
    .toFixed(2)
    .replace(".", ",");

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: colors.neutral.black }}
      edges={["top"]}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor={colors.neutral.black}
      />

      {/* Header com botão voltar */}
      <View
        style={{
          paddingHorizontal: 16,
          paddingTop: 8,
          paddingBottom: 16,
          borderBottomWidth: 1,
          borderBottomColor: colors.neutral.border,
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
        }}
      >
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.75}>
          <Text style={{ color: colors.brand.red, fontSize: 22 }}>‹</Text>
        </TouchableOpacity>
        <View>
          <Text
            style={{
              color: colors.brand.red,
              fontSize: 11,
              fontWeight: "700",
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            👤 Minha Conta
          </Text>
          <Text
            style={{
              color: colors.neutral.white,
              fontSize: 22,
              fontWeight: "800",
            }}
          >
            Perfil
          </Text>
        </View>
      </View>

      <FlatList
        data={MENU_ITEMS}
        keyExtractor={(item) => item.label}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListHeaderComponent={
          <>
            {/* Avatar */}
            <View
              style={{
                alignItems: "center",
                paddingVertical: 28,
                borderBottomWidth: 1,
                borderBottomColor: colors.neutral.border,
              }}
            >
              <View
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 40,
                  backgroundColor: colors.brand.redDark,
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 12,
                  borderWidth: 3,
                  borderColor: colors.brand.red,
                }}
              >
                <Text style={{ fontSize: 36 }}>👤</Text>
              </View>
              <Text
                style={{
                  color: colors.neutral.white,
                  fontSize: 18,
                  fontWeight: "700",
                  marginBottom: 4,
                }}
              >
                Mototista da Silva
              </Text>
              <Text style={{ color: colors.neutral.textMuted, fontSize: 13 }}>
                moto@email.com
              </Text>
              <TouchableOpacity
                style={{
                  marginTop: 14,
                  borderWidth: 1,
                  borderColor: colors.brand.red,
                  paddingHorizontal: 20,
                  paddingVertical: 7,
                  borderRadius: 20,
                }}
                activeOpacity={0.75}
              >
                <Text
                  style={{
                    color: colors.brand.red,
                    fontSize: 13,
                    fontWeight: "700",
                  }}
                >
                  Editar Perfil
                </Text>
              </TouchableOpacity>
            </View>

            {/* Stats dinâmicos */}
            <View
              style={{
                flexDirection: "row",
                padding: 16,
                gap: 10,
                borderBottomWidth: 1,
                borderBottomColor: colors.neutral.border,
              }}
            >
              {[
                { value: cartItems.length.toString(), label: "No carrinho" },
                { value: favorites.length.toString(), label: "Favoritos" },
                { value: `R$ ${totalSpent}`, label: "Em compras" },
              ].map((stat) => (
                <View
                  key={stat.label}
                  style={{
                    flex: 1,
                    backgroundColor: colors.neutral.medGray,
                    borderRadius: 10,
                    padding: 12,
                    alignItems: "center",
                    borderWidth: 1,
                    borderColor: colors.neutral.border,
                  }}
                >
                  <Text
                    style={{
                      color: colors.brand.redLight,
                      fontSize: 16,
                      fontWeight: "800",
                      marginBottom: 2,
                    }}
                  >
                    {stat.value}
                  </Text>
                  <Text
                    style={{
                      color: colors.neutral.textMuted,
                      fontSize: 10,
                      fontWeight: "600",
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                      textAlign: "center",
                    }}
                  >
                    {stat.label}
                  </Text>
                </View>
              ))}
            </View>
          </>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              backgroundColor: colors.neutral.medGray,
              borderRadius: 12,
              padding: 14,
              flexDirection: "row",
              alignItems: "center",
              gap: 14,
              borderWidth: 1,
              borderColor: colors.neutral.border,
              marginHorizontal: 16,
              marginTop: 8,
            }}
            activeOpacity={0.75}
          >
            <Text style={{ fontSize: 22 }}>{item.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  color: colors.neutral.white,
                  fontSize: 14,
                  fontWeight: "600",
                  marginBottom: 2,
                }}
              >
                {item.label}
              </Text>
              <Text style={{ color: colors.neutral.textMuted, fontSize: 12 }}>
                {item.sub}
              </Text>
            </View>
            <Text style={{ color: colors.neutral.textMuted, fontSize: 16 }}>
              ›
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
