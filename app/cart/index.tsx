import { useState } from "react";
import {
  FlatList,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../uti-theme";

type CartItem = {
  id: number;
  name: string;
  price: string;
  priceNum: number;
  qty: number;
};

const mockCartItems: CartItem[] = [
  {
    id: 1,
    name: "Capacete Fechado Rino RX-7",
    price: "R$ 899,90",
    priceNum: 899.9,
    qty: 1,
  },
  {
    id: 5,
    name: "Viseira Antifumo Colorida",
    price: "R$ 89,90",
    priceNum: 89.9,
    qty: 2,
  },
  {
    id: 8,
    name: "Balaclava Térmica Premium",
    price: "R$ 34,90",
    priceNum: 34.9,
    qty: 1,
  },
];

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>(mockCartItems);

  const updateQty = (id: number, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const total = items.reduce((acc, item) => acc + item.priceNum * item.qty, 0);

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
          🛒 Meu Carrinho
        </Text>
        <Text
          style={{
            color: colors.neutral.white,
            fontSize: 22,
            fontWeight: "800",
          }}
        >
          {items.length} {items.length === 1 ? "item" : "itens"}
        </Text>
      </View>

      {items.length === 0 ? (
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
          }}
        >
          <Text style={{ fontSize: 60 }}>🛒</Text>
          <Text
            style={{
              color: colors.neutral.textSecondary,
              fontSize: 16,
              fontWeight: "600",
            }}
          >
            Carrinho vazio
          </Text>
          <Text
            style={{
              color: colors.neutral.textMuted,
              fontSize: 13,
            }}
          >
            Adicione produtos na aba Loja
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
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
                    width: 50,
                    height: 50,
                    backgroundColor: colors.neutral.lightGray,
                    borderRadius: 10,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ fontSize: 24 }}>🪖</Text>
                </View>

                {/* Info */}
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      color: colors.neutral.white,
                      fontSize: 13,
                      fontWeight: "700",
                      marginBottom: 2,
                    }}
                    numberOfLines={2}
                  >
                    {item.name}
                  </Text>
                  <Text
                    style={{
                      color: colors.brand.redLight,
                      fontSize: 15,
                      fontWeight: "800",
                    }}
                  >
                    {item.price}
                  </Text>
                </View>

                {/* Qty controls */}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <TouchableOpacity
                    onPress={() => updateQty(item.id, -1)}
                    style={{
                      width: 30,
                      height: 30,
                      backgroundColor:
                        item.qty === 1 ? "#3a1a1a" : colors.brand.redDark,
                      borderRadius: 6,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    activeOpacity={0.75}
                  >
                    <Text
                      style={{
                        color: colors.neutral.white,
                        fontSize: 16,
                        fontWeight: "700",
                      }}
                    >
                      {item.qty === 1 ? "🗑" : "−"}
                    </Text>
                  </TouchableOpacity>

                  <Text
                    style={{
                      color: colors.neutral.white,
                      fontSize: 16,
                      fontWeight: "700",
                      minWidth: 20,
                      textAlign: "center",
                    }}
                  >
                    {item.qty}
                  </Text>

                  <TouchableOpacity
                    onPress={() => updateQty(item.id, 1)}
                    style={{
                      width: 30,
                      height: 30,
                      backgroundColor: colors.brand.red,
                      borderRadius: 6,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    activeOpacity={0.75}
                  >
                    <Text
                      style={{
                        color: colors.neutral.white,
                        fontSize: 16,
                        fontWeight: "700",
                      }}
                    >
                      +
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />

          {/* Rodapé com total */}
          <View
            style={{
              padding: 2000,
              borderTopWidth: 1,
              borderTopColor: colors.neutral.border,
              backgroundColor: colors.neutral.darkGray,
              gap: 16,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  color: colors.neutral.textSecondary,
                  fontSize: 14,
                  fontWeight: "600",
                }}
              >
                Subtotal
              </Text>
              <Text
                style={{
                  color: colors.neutral.white,
                  fontSize: 22,
                  fontWeight: "800",
                  letterSpacing: -0.5,
                }}
              >
                R$ {total.toFixed(2).replace(".", ",")}
              </Text>
            </View>

            <TouchableOpacity
              style={{
                backgroundColor: colors.brand.red,
                borderRadius: 12,
                paddingVertical: 16,
                alignItems: "center",
              }}
              activeOpacity={0.8}
            >
              <Text
                style={{
                  color: colors.neutral.white,
                  fontSize: 15,
                  fontWeight: "800",
                  letterSpacing: 0.5,
                  textTransform: "uppercase",
                }}
              >
                Finalizar Pedido
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}
