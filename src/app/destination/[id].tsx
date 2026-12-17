import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { Colors } from "../../constants/theme";
export default function DestinationDetailScreen() {
  const { name, country, pricePerDay, image } = useLocalSearchParams<{
    id: string;
    name: string;
    country: string;
    pricePerDay: string;
    image: string;
  }>();
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.imageWrapper}>
        <Image source={{ uri: image }} style={styles.heroImage} />
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
      <View style={styles.body}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title}>{name}</Text>
            <View style={styles.locationRow}>
              <Ionicons
                name="location-outline"
                size={16}
                color={Colors.textSecondary}
              />
              <Text style={styles.country}>{country} </Text>
            </View>
          </View>
          <View style={styles.priceBadge}>
            <Text style={styles.priceText}> {pricePerDay}</Text>
          </View>
        </View>
        <Text style={styles.sectionTitle}>About this place </Text>
        <Text style={styles.description}>
          Discover {name} in {country}. Explore iconic landmarks ,local cuisine
          , and curated experiences tailored for your trip at around{" "}
          {pricePerDay}.
        </Text>
        <TouchableOpacity style={styles.ctaButton} activeOpacity={0.85}>
          <Ionicons
            name="bookmark-outline"
            size={20}
            color={Colors.accentDark}
          />
          <Text style={styles.ctaText}>Plan a Trip Here</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingBottom: 40,
  },
  imageWrapper: {
    position: "relative",
    width: "100%",
    height: 320,
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(17,24,32,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  body: {
    padding: 20,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 6,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  country: {
    color: Colors.textSecondary,
    fontSize: 15,
  },
  priceBadge: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  priceText: {
    color: Colors.accent,
    fontSize: 14,
    fontWeight: "700",
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  description: {
    color: Colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 28,
  },
  ctaButton: {
    flexDirection: "row",
    backgroundColor: Colors.accent,
    paddingVertical: 15,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  ctaText: {
    color: Colors.accentDark,
    fontSize: 16,
    fontWeight: "700",
  },
});
