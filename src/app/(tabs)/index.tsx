import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
interface Country {
  codes: {
    alpha_3: string;
  };
  names: {
    common: string;
  };
  flag: {
    url_png: string;
  };
}
interface Destination {
  id: string;
  name: string;
  country: string;
  pricePerDay: string;
  image: string;
  featured: boolean;
}
const DESTINATIONS: Destination[] = [
  {
    id: "dest-1",
    name: "Kyoto Temples",
    country: "Japan",
    pricePerDay: "$85/day",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
    featured: true,
  },
  {
    id: "dest-2",
    name: "Santorini Cliffs",
    country: "Greece",
    pricePerDay: "$120/day",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800",
    featured: true,
  },
  {
    id: "dest-3",
    name: "Banff Lakes",
    country: "Canada",
    pricePerDay: "$95/day",
    image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=800",
    featured: true,
  },
  {
    id: "dest-4",
    name: "Amalfi Coast",
    country: "Italy",
    pricePerDay: "$110/day",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800",
    featured: true,
  },
];
interface CategoryItem {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
}
// 1.Array of objects holding the 6 quick-access categories
const CATEGORIES: CategoryItem[] = [
  {
    id: "1",
    title: "Countries",
    subtitle: "195 places",
    icon: "globe-outline",
  },
  {
    id: "2",
    title: "Destinations",
    subtitle: "Curated cities",
    icon: "map-outline",
  },
  { id: "3", title: "Beaches", subtitle: "Sun & coast", icon: "sunny-outline" },
  {
    id: "4",
    title: "Culture",
    subtitle: "Heritage & art",
    icon: "compass-outline",
  },
  {
    id: "5",
    title: "Budget picks",
    subtitle: "Under $30/day",
    icon: "wallet-outline",
  },
  {
    id: "6",
    title: "Saved places",
    subtitle: "Your wishlist",
    icon: "heart-outline",
  },
];
export default function HomeScreen() {
  const [countries, setCountries] = useState<Country[]>([]);
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch(
          "https://api.restcountries.com/countries/v5?limit=12&response_fields=codes.alpha_3,names.common,flag.url_png",
          {
            headers: {
              Authorization: `Bearer ${process.env.EXPO_PUBLIC_RESTCOUNTRIES_KEY}`,
            },
          },
        );
        const result = await response.json();
        setCountries(result.data.objects);
      } catch (error) {
        console.log("Error fetching countries:", error);
      }
    };
    fetchCountries();
  }, []);
  const [saveIds, setSavedIds] = useState<string[]>([]);
  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };
  return (
    // ScrollView lets the entire Home Screen scroll vertically
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ImageBackground
        source={{
          uri: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1000",
        }}
        style={styles.heroBanner}
        imageStyle={styles.heroImage}
      >
        <View style={styles.overlay}>
          <Text style={styles.heroTag}>FEATURED ESCAPE</Text>
          <Text style={styles.heroTitle}>
            Somewhere new.{"\n"}Something you.
          </Text>
          <Text style={styles.heroSubtitle}>
            Curated journeys, hidden beaches , and unforgettable cultures.
          </Text>
          <TouchableOpacity style={styles.heroButton}>
            <Text style={styles.heroButtonText}>Discover Bali</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
      <View style={styles.searchBar}>
        <Ionicons
          name="search-outline"
          size={20}
          color={Colors.textSecondary}
        />
        <TextInput
          placeholder="Search countries, cities ,or vibes... "
          placeholderTextColor={Colors.textSecondary}
          style={styles.searchInput}
        />
      </View>
      <View style={styles.grid}>
        {CATEGORIES.map((item) => (
          <TouchableOpacity key={item.id} style={styles.categoryCard}>
            <View style={styles.iconCircle}>
              <Ionicons name={item.icon} size={20} color={Colors.accent} />
            </View>
            <Text style={styles.categoryTitle}>{item.title}</Text>
            <Text style={styles.categorySubtitle}>{item.subtitle} </Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.sectionTitle}>Explore Countries </Text>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ height: 105, flexGrow: 0 }}
        data={countries}
        keyExtractor={(item) => item.codes.alpha_3}
        contentContainerStyle={styles.countryList}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.countryItem}>
            <Image
              source={{ uri: item.flag.url_png }}
              style={styles.countryCircle}
            />
            <Text style={styles.countryName} numberOfLines={1}>
              {item.names.common}
            </Text>
          </TouchableOpacity>
        )}
      />
      <Text style={styles.sectionTitle}> Worth exploring</Text>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ height: 240, flexGrow: 0 }}
        data={DESTINATIONS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.destList}
        renderItem={({ item }) => {
          const isSaved = saveIds.includes(item.id);

          return (
            <TouchableOpacity
              style={styles.destCard}
              activeOpacity={0.9}
              onPress={() =>
                router.push({
                  pathname: "/destination/[id]",
                  params: {
                    id: item.id,
                    name: item.name,
                    country: item.country,
                    pricePerDay: item.pricePerDay,
                    image: item.image,
                  },
                })
              }
            >
              <View style={styles.destImageWrapper}>
                <Image source={{ uri: item.image }} style={styles.destImage} />
                {item.featured && (
                  <View style={styles.featuredBadge}>
                    <Text style={styles.featuredText}> Featured</Text>
                  </View>
                )}
                <TouchableOpacity
                  style={styles.heartButton}
                  onPress={() => toggleSave(item.id)}
                >
                  <Ionicons
                    name={isSaved ? "heart" : "heart-outline"}
                    size={18}
                    color={isSaved ? "#FF5A5F" : "#FFFFFF"}
                  />
                </TouchableOpacity>
              </View>
              <View style={styles.destInfo}>
                <Text style={styles.destName}>{item.name}</Text>
                <View style={styles.destMetaRow}>
                  <Text style={styles.destCountry}>{item.country}</Text>
                  <Text style={styles.destPrice}>{item.pricePerDay}</Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingBottom: 40,
  },
  content: {
    padding: 16,
    paddingTop: 54, //leaves safe space below the phone's top status bar
    paddingBottom: 100,
  },
  heroBanner: {
    height: 340,
    justifyContent: "flex-end", // pushes the text and button to the bottom of the photo
  },
  heroImage: {
    borderRadius: 20,
  },
  overlay: {
    backgroundColor: "rgba(17,24,32,0.55)", // semi-transparent dark tint
    padding: 20,
    borderRadius: 20,
    height: "100%",
    justifyContent: "flex-end",
  },
  heroTag: {
    color: Colors.accent,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  heroTitle: {
    color: Colors.textPrimary,
    fontSize: 38,
    fontWeight: "bold",
    lineHeight: 34,
    marginBottom: 8,
  },
  heroSubtitle: {
    color: Colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  heroButton: {
    backgroundColor: Colors.accent,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignSelf: "flex-start", // shrinks the button width to fit the text instead of stretching full width
  },
  heroButtonText: {
    color: Colors.accentDark,
    fontSize: 15,
    fontWeight: "700",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginTop: 18,
    marginBottom: 18,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: 15,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  categoryCard: {
    width: "48%",
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: 16,
    padding: 14,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "rgba(155,184,158,0.14)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  categoryTitle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 2,
  },
  categorySubtitle: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: 19,
    fontWeight: "bold",
    marginTop: 28,
    marginBottom: 14,
  },
  countryList: {
    gap: 16,
    paddingRight: 16,
    paddingVertical: 4,
    minHeight: 105,
  },
  countryItem: {
    alignItems: "center",
    width: 74,
  },
  countryCircle: {
    width: 66,
    height: 66,
    borderRadius: 33, // half of width/height makes a perfect circle!
    borderWidth: 2,
    borderColor: Colors.cardBorder,
    marginBottom: 8,
  },
  countryName: {
    color: Colors.textPrimary,
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  destList: {
    gap: 14,
    paddingRight: 16,
    paddingBottom: 24,
  },
  destCard: {
    width: 220,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: 18,
    overflow: "hidden",
  },
  destImageWrapper: {
    position: "relative",
    width: "100%",
    height: "100%",
  },
  destImage: {
    width: "100%",
    height: "100%",
  },
  featuredBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: Colors.accent,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  featuredText: {
    color: Colors.accentDark,
    fontSize: 11,
    fontWeight: "700",
  },
  heartButton: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "rgba(17,24,32,0.65)",
    justifyContent: "center",
    alignItems: "center",
  },
  destInfo: {
    padding: 12,
  },
  destName: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
  },
  destMetaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  destCountry: {
    color: Colors.textSecondary,
    fontSize: 13,
  },
  destPrice: {
    color: Colors.accent,
    fontSize: 13,
    fontWeight: "700",
  },
});
