import { router } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../uti-theme";
import { useStore } from "./_layout";

type Product = {
  id: number;
  name: string;
  price: string;
  priceNum: number;
  description: string;
  quantity: number;
  category: string;
};

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Capacete Fechado Rino RX-7",
    price: "R$ 899,90",
    priceNum: 899.9,
    description:
      "Capacete aerodinâmico com ventilação ajustável, forro antibacteriano e viseira anti-risco. Certificação INMETRO.",
    quantity: 12,
    category: "Capacetes",
  },
  {
    id: 2,
    name: "Capacete Aberto Urban Pro",
    price: "R$ 459,90",
    priceNum: 459.9,
    description:
      "Ideal para uso urbano, com viseira solar interna, peso leve e acabamento fosco.",
    quantity: 25,
    category: "Capacetes",
  },
  {
    id: 3,
    name: "Capacete Off-Road Enduro X",
    price: "R$ 1.299,90",
    priceNum: 1299.9,
    description:
      "Capacete off-road com queixeira alongada, boa ventilação e preparado para óculos de proteção.",
    quantity: 8,
    category: "Capacetes",
  },
  {
    id: 4,
    name: "Capacete Modular Smart Touring",
    price: "R$ 1.549,90",
    priceNum: 1549.9,
    description:
      "Capacete com queixeira articulada, viseira dupla, preparado para intercomunicador.",
    quantity: 5,
    category: "Capacetes",
  },
  {
    id: 5,
    name: "Viseira Antifumo Colorida",
    price: "R$ 89,90",
    priceNum: 89.9,
    description:
      "Viseira escurecida para capacetes modelo RX-7 e similares, proteção UV400, fácil troca.",
    quantity: 40,
    category: "Acessórios",
  },
  {
    id: 6,
    name: "Forro Interno Antialérgico",
    price: "R$ 49,90",
    priceNum: 49.9,
    description:
      "Forro substituível para capacetes abertos, lavável e respirável, tamanhos P a GG.",
    quantity: 30,
    category: "Acessórios",
  },
  {
    id: 7,
    name: "Kit de Ventilação Traseira",
    price: "R$ 29,90",
    priceNum: 29.9,
    description:
      "Conjunto de entradas e saídas de ar para reposição em capacetes esportivos.",
    quantity: 18,
    category: "Acessórios",
  },
  {
    id: 8,
    name: "Balaclava Térmica Premium",
    price: "R$ 34,90",
    priceNum: 34.9,
    description:
      "Balaclava em poliamida elástica, costura plana, absorve suor e protege contra frio.",
    quantity: 50,
    category: "Acessórios",
  },
  {
    id: 9,
    name: "Comunicador Bluetooth MotoComm HC-05",
    price: "R$ 349,90",
    priceNum: 349.9,
    description:
      "Intercomunicador para até 2 pilotos, alcance de 500m, emparelhamento via smartphone.",
    quantity: 7,
    category: "Tecnologia",
  },
  {
    id: 10,
    name: "Luvas Esportivas Couro Perfurado",
    price: "R$ 149,90",
    priceNum: 149.9,
    description:
      "Luvas com reforço na palma, protetor de metacarpo e fecho de velcro.",
    quantity: 22,
    category: "Proteção",
  },
  {
    id: 11,
    name: "Protetor de Queixo",
    price: "R$ 59,90",
    priceNum: 59.9,
    description:
      "Acessório removível que reduz a entrada de vento e sujeira pela queixeira.",
    quantity: 15,
    category: "Proteção",
  },
  {
    id: 12,
    name: "Pinlock Antiembaçante Universal",
    price: "R$ 99,90",
    priceNum: 99.9,
    description:
      "Lente interna que evita embaçamento da viseira em dias chuvosos ou frios.",
    quantity: 28,
    category: "Acessórios",
  },
  {
    id: 13,
    name: "Adesivo Refletivo para Capacete",
    price: "R$ 19,90",
    priceNum: 19.9,
    description:
      "Kit com 8 tiras refletivas, aumenta a visibilidade noturna, fácil aplicação.",
    quantity: 60,
    category: "Acessórios",
  },
  {
    id: 14,
    name: "Suporte para Câmera de Ação",
    price: "R$ 44,90",
    priceNum: 44.9,
    description:
      "Base adesiva curva com trava de segurança para fixar GoPro ou similar.",
    quantity: 20,
    category: "Tecnologia",
  },
  {
    id: 15,
    name: "Fecho Micrométrico de Reposição",
    price: "R$ 24,90",
    priceNum: 24.9,
    description:
      "Mecanismo de ajuste rápido para jugular, compatível com marcas genéricas e LS2.",
    quantity: 35,
    category: "Acessórios",
  },
];

const CATEGORIES = [
  "Todos",
  "Capacetes",
  "Acessórios",
  "Proteção",
  "Tecnologia",
];

const categoryEmoji: Record<string, string> = {
  Capacetes: "🪖",
  Acessórios: "🔧",
  Proteção: "🛡️",
  Tecnologia: "📡",
};

export default function HomePage() {
  const { addToCart, isInCart, toggleFavorite, isFavorite } = useStore();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filtered = initialProducts.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === "Todos" || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const ProductCard = ({ item }: { item: Product }) => (
    <View
      style={{
        backgroundColor: colors.neutral.medGray,
        borderRadius: 12,
        marginBottom: 12,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: colors.neutral.border,
      }}
    >
      {/* Faixa de categoria */}
      <View
        style={{
          backgroundColor: colors.brand.red,
          paddingHorizontal: 12,
          paddingVertical: 4,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: colors.neutral.white,
            fontSize: 10,
            fontWeight: "700",
            letterSpacing: 1.2,
            textTransform: "uppercase",
          }}
        >
          {categoryEmoji[item.category]} {item.category}
        </Text>
        <Text
          style={{
            color: "rgba(255,255,255,0.8)",
            fontSize: 10,
            fontWeight: "600",
          }}
        >
          {item.quantity} em estoque
        </Text>
      </View>

      {/* Corpo */}
      <View style={{ padding: 14 }}>
        <Text
          style={{
            color: colors.neutral.white,
            fontSize: 15,
            fontWeight: "700",
            marginBottom: 6,
            lineHeight: 20,
          }}
        >
          {item.name}
        </Text>
        <Text
          style={{
            color: colors.neutral.textSecondary,
            fontSize: 12,
            lineHeight: 17,
            marginBottom: 12,
          }}
          numberOfLines={2}
        >
          {item.description}
        </Text>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text
            style={{
              color: colors.brand.redLight,
              fontSize: 20,
              fontWeight: "800",
              letterSpacing: -0.5,
            }}
          >
            {item.price}
          </Text>

          <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
            {/* Favoritar */}
            <TouchableOpacity
              onPress={() =>
                toggleFavorite({
                  id: item.id,
                  name: item.name,
                  price: item.price,
                  category: item.category,
                })
              }
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: isFavorite(item.id)
                  ? colors.brand.red
                  : colors.neutral.border,
                backgroundColor: isFavorite(item.id)
                  ? colors.brand.redDark
                  : "transparent",
                alignItems: "center",
                justifyContent: "center",
              }}
              activeOpacity={0.75}
            >
              <Text style={{ fontSize: 16 }}>
                {isFavorite(item.id) ? "♥" : "♡"}
              </Text>
            </TouchableOpacity>

            {/* Carrinho */}
            <TouchableOpacity
              onPress={() =>
                addToCart({
                  id: item.id,
                  name: item.name,
                  price: item.price,
                  priceNum: item.priceNum,
                })
              }
              style={{
                backgroundColor: isInCart(item.id)
                  ? colors.neutral.lightGray
                  : colors.brand.red,
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 8,
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
              }}
              activeOpacity={0.75}
            >
              <Text
                style={{
                  color: colors.neutral.white,
                  fontSize: 12,
                  fontWeight: "700",
                  letterSpacing: 0.5,
                }}
              >
                {isInCart(item.id) ? "✓ Adicionado" : "+ Carrinho"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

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
          paddingBottom: 12,
          borderBottomWidth: 1,
          borderBottomColor: colors.neutral.border,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 12,
          }}
        >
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
              🛡 UTI dos Capacetes
            </Text>
            <Text
              style={{
                color: colors.neutral.white,
                fontSize: 22,
                fontWeight: "800",
                letterSpacing: -0.5,
              }}
            >
              Catálogo
            </Text>
          </View>

          {/* Avatar → Perfil */}
          <TouchableOpacity
            onPress={() => router.push("/profile")}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: colors.brand.redDark,
              borderWidth: 2,
              borderColor: colors.brand.red,
              alignItems: "center",
              justifyContent: "center",
            }}
            activeOpacity={0.75}
          >
            <Text style={{ fontSize: 20 }}>👤</Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View
          style={{
            backgroundColor: colors.neutral.medGray,
            borderRadius: 10,
            paddingHorizontal: 12,
            paddingVertical: 10,
            flexDirection: "row",
            alignItems: "center",
            borderWidth: 1,
            borderColor: colors.neutral.border,
          }}
        >
          <Text style={{ color: colors.neutral.textMuted, marginRight: 8 }}>
            🔍
          </Text>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Buscar produtos..."
            placeholderTextColor={colors.neutral.textMuted}
            style={{ flex: 1, color: colors.neutral.white, fontSize: 14 }}
          />
        </View>
      </View>

      {/* Categorias */}
      <FlatList
        horizontal
        data={CATEGORIES}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingVertical: 12,
          gap: 8,
          height: 56,
          marginBottom: 16,
        }}
        style={{ flexGrow: 0 }}
        renderItem={({ item: cat }) => (
          <TouchableOpacity
            onPress={() => setActiveCategory(cat)}
            style={{
              backgroundColor:
                activeCategory === cat
                  ? colors.brand.red
                  : colors.neutral.medGray,
              paddingHorizontal: 14,
              paddingVertical: 6,
              borderRadius: 20,
              borderWidth: 1,
              borderColor:
                activeCategory === cat
                  ? colors.brand.red
                  : colors.neutral.border,
            }}
            activeOpacity={0.75}
          >
            <Text
              style={{
                color:
                  activeCategory === cat
                    ? colors.neutral.white
                    : colors.neutral.textSecondary,
                fontSize: 13,
                fontWeight: activeCategory === cat ? "700" : "400",
              }}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Produtos */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
        renderItem={({ item }) => <ProductCard item={item} />}
        ListEmptyComponent={
          <View style={{ alignItems: "center", paddingVertical: 60 }}>
            <Text style={{ fontSize: 40, marginBottom: 12 }}>🔍</Text>
            <Text style={{ color: colors.neutral.textMuted, fontSize: 15 }}>
              Nenhum produto encontrado
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
