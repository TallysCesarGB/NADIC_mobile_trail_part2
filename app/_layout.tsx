import { Tabs } from "expo-router";
import { createContext, useContext, useState } from "react";
import { Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { colors } from "../uti-theme";

// ─── Types ───────────────────────────────────────────────────────────────────

export type CartItem = {
  id: number;
  name: string;
  price: string;
  priceNum: number;
  qty: number;
};

export type FavoriteItem = {
  id: number;
  name: string;
  price: string;
  category: string;
};

// ─── Context ─────────────────────────────────────────────────────────────────

type StoreCtx = {
  cartItems: CartItem[];
  addToCart: (item: Omit<CartItem, "qty">) => void;
  updateQty: (id: number, delta: number) => void;
  isInCart: (id: number) => boolean;
  cartCount: number;

  favorites: FavoriteItem[];
  toggleFavorite: (item: FavoriteItem) => void;
  isFavorite: (id: number) => boolean;
};

export const StoreContext = createContext<StoreCtx>({} as StoreCtx);
export const useStore = () => useContext(StoreContext);

// ─── Icons ───────────────────────────────────────────────────────────────────

function IconStore({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3 9l1.5-6h15L21 9"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M3 9h18v11a1 1 0 01-1 1H4a1 1 0 01-1-1V9z"
        stroke={color}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <Path
        d="M9 21V12h6v9"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function IconHeart({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function IconCart({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M3 6h18"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <Path
        d="M16 10a4 4 0 01-8 0"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// ─── Tab Icon ─────────────────────────────────────────────────────────────────

function TabIcon({
  focused,
  label,
  icon,
  badge,
}: {
  focused: boolean;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}) {
  return (
    <View
      style={{
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        paddingTop: 32,
        width: 64,
      }}
    >
      <View>
        {icon}
        {!!badge && badge > 0 && (
          <View
            style={{
              position: "absolute",
              top: -4,
              right: -6,
              backgroundColor: colors.brand.red,
              borderRadius: 8,
              minWidth: 16,
              height: 16,
              alignItems: "center",
              justifyContent: "center",
              paddingHorizontal: 3,
            }}
          >
            <Text style={{ color: "#fff", fontSize: 9, fontWeight: "800" }}>
              {badge > 99 ? "99+" : badge}
            </Text>
          </View>
        )}
      </View>
      <Text
        style={{
          fontSize: 8,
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

// ─── Root Layout ──────────────────────────────────────────────────────────────

export default function RootLayout() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  const addToCart = (item: Omit<CartItem, "qty">) => {
    setCartItems((prev) => {
      const exists = prev.find((c) => c.id === item.id);
      if (exists)
        return prev.map((c) =>
          c.id === item.id ? { ...c, qty: c.qty + 1 } : c,
        );
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const isInCart = (id: number) => cartItems.some((c) => c.id === id);
  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const toggleFavorite = (item: FavoriteItem) => {
    setFavorites((prev) =>
      prev.some((f) => f.id === item.id)
        ? prev.filter((f) => f.id !== item.id)
        : [...prev, item],
    );
  };

  const isFavorite = (id: number) => favorites.some((f) => f.id === id);

  return (
    <StoreContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQty,
        isInCart,
        cartCount,
        favorites,
        toggleFavorite,
        isFavorite,
      }}
    >
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: colors.neutral.darkGray,
            borderTopColor: colors.neutral.border,
            borderTopWidth: 1,
            height: 72,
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
              <TabIcon
                focused={focused}
                label="Loja"
                icon={
                  <IconStore
                    color={
                      focused ? colors.brand.red : colors.neutral.textMuted
                    }
                  />
                }
              />
            ),
          }}
        />
        <Tabs.Screen
          name="favorites"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon
                focused={focused}
                label="Salvos"
                icon={
                  <IconHeart
                    color={
                      focused ? colors.brand.red : colors.neutral.textMuted
                    }
                  />
                }
                badge={favorites.length || undefined}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="cart"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon
                focused={focused}
                label="Carrinho"
                icon={
                  <IconCart
                    color={
                      focused ? colors.brand.red : colors.neutral.textMuted
                    }
                  />
                }
                badge={cartCount || undefined}
              />
            ),
          }}
        />
        {/* Oculta a aba de perfil */}
        <Tabs.Screen name="profile" options={{ href: null }} />
      </Tabs>
    </StoreContext.Provider>
  );
}
