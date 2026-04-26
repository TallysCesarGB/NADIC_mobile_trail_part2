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

export default function FavoritesPage() {
  const { favorites, toggleFavorite, addToCart, isInCart } = useStore();

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: colors.neutral.black }}
      edges={["top"]}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor={colors.neutral.black}
      />

      {/* Header */}
      <View
        style={{
          paddingHorizontal: 16,
          paddingTop: 8,
          paddingBottom: 16,
          borderBottomWidth: 1,
          borderBottomColor: colors.neutral.border,
        }}
      >
        <Text
          style={{
            color: colors.brand.red,
            fontSize: 11,
            fontWeight: "700",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          ♡ Favoritos
        </Text>
        <Text
          style={{
            color: colors.neutral.white,
            fontSize: 22,
            fontWeight: "800",
          }}
        >
          Lista de Desejos
        </Text>
      </View>

      {favorites.length === 0 ? (
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
          }}
        >
          <Text style={{ fontSize: 60 }}>♡</Text>
          <Text
            style={{
              color: colors.neutral.textSecondary,
              fontSize: 16,
              fontWeight: "600",
            }}
          >
            Nenhum favorito ainda
          </Text>
          <Text style={{ color: colors.neutral.textMuted, fontSize: 13 }}>
            Salve produtos que você curtiu
          </Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ padding: 16, gap: 12 }}
          renderItem={({ item }) => (
            <View
              style={{
                backgroundColor: colors.neutral.medGray,
                borderRadius: 12,
                padding: 14,
                borderWidth: 1,
                borderColor: colors.neutral.border,
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
              }}
            >
              {/* Ícone */}
              <View
                style={{
                  width: 52,
                  height: 52,
                  backgroundColor: colors.neutral.lightGray,
                  borderRadius: 10,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 26 }}>🪖</Text>
              </View>

              {/* Info */}
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    color: colors.neutral.textMuted,
                    fontSize: 10,
                    fontWeight: "700",
                    letterSpacing: 1,
                    textTransform: "uppercase",
                    marginBottom: 3,
                  }}
                >
                  {item.category}
                </Text>
                <Text
                  style={{
                    color: colors.neutral.white,
                    fontSize: 14,
                    fontWeight: "700",
                    marginBottom: 4,
                  }}
                  numberOfLines={2}
                >
                  {item.name}
                </Text>
                <Text
                  style={{
                    color: colors.brand.redLight,
                    fontSize: 16,
                    fontWeight: "800",
                  }}
                >
                  {item.price}
                </Text>
              </View>

              {/* Ações */}
              <View style={{ gap: 8 }}>
                <TouchableOpacity
                  onPress={() =>
                    addToCart({
                      id: item.id,
                      name: item.name,
                      price: item.price,
                      priceNum: parseFloat(
                        item.price
                          .replace("R$ ", "")
                          .replace(".", "")
                          .replace(",", "."),
                      ),
                    })
                  }
                  style={{
                    backgroundColor: isInCart(item.id)
                      ? colors.neutral.lightGray
                      : colors.brand.red,
                    paddingHorizontal: 12,
                    paddingVertical: 7,
                    borderRadius: 8,
                    alignItems: "center",
                  }}
                  activeOpacity={0.75}
                >
                  <Text
                    style={{
                      color: colors.neutral.white,
                      fontSize: 11,
                      fontWeight: "700",
                    }}
                  >
                    {isInCart(item.id) ? "✓ No carrinho" : "+ Carrinho"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => toggleFavorite(item)}
                  style={{
                    borderWidth: 1,
                    borderColor: colors.neutral.border,
                    paddingHorizontal: 12,
                    paddingVertical: 7,
                    borderRadius: 8,
                    alignItems: "center",
                  }}
                  activeOpacity={0.75}
                >
                  <Text
                    style={{
                      color: colors.neutral.textMuted,
                      fontSize: 11,
                      fontWeight: "600",
                    }}
                  >
                    Remover
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}
