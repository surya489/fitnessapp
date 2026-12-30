import { useMemo, useRef, useState } from 'react';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type LayoutChangeEvent,
  type ScrollViewInstance,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '@/hooks/useApp';
import { services } from '@/data/services';
import {
  doorstepTrainers,
  exploreBanners,
  exploreCategories,
  meetOurTrainers,
  nearbyStudios,
  onlineTrainers,
  topServices,
  worldwideFitness,
  yogaStudios,
  zumbaStudios,
} from '@/data/exploreData';
import type { MarketplaceListing } from '@/data/exploreData';
import {
  BannerCarousel,
  CategoryShortcuts,
  FitnessPromoCard,
  MarketplaceListingCard,
  QuickActionCard,
  TopServiceCard,
  TrainerMarketplaceCard,
} from '@/components/explore/MarketplaceCards';

const accent = '#F2692E';
const textColor = '#20201F';
const mutedColor = '#777774';
const borderColor = '#ECEBE8';

function SectionTitle({ title, action }: { title: string; action?: string }) {
  return (
    <View style={styles.sectionTitleRow}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action ? <Text style={styles.sectionAction}>{action}</Text> : null}
    </View>
  );
}

function ListingRail({
  title,
  listings,
  favorites,
  onFavorite,
  badge,
  query,
  onLayout,
}: {
  title: string;
  listings: MarketplaceListing[];
  favorites: string[];
  onFavorite: (id: string) => void;
  badge?: string;
  query?: string;
  onLayout?: (event: LayoutChangeEvent) => void;
}) {
  const filtered = query
    ? listings.filter((listing) =>
        `${listing.name} ${listing.description} ${listing.location}`.toLowerCase().includes(query.toLowerCase()),
      )
    : listings;

  return (
    <View onLayout={onLayout} style={styles.section}>
      <SectionTitle title={title} action="See all" />
      {filtered.length ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.rail}>
          {filtered.map((listing) => (
            <MarketplaceListingCard
              key={listing.id}
              listing={listing}
              favorite={favorites.includes(listing.id)}
              badge={badge}
              onFavorite={() => onFavorite(listing.id)}
            />
          ))}
        </ScrollView>
      ) : (
        <Text style={styles.emptySearch}>No results found. Try another search.</Text>
      )}
    </View>
  );
}

export default function ExploreScreen() {
  const { width } = useWindowDimensions();
  const { favorites, toggleFavorite, addToCart } = useApp();
  const scrollRef = useRef<ScrollViewInstance | null>(null);
  const studiosOffset = useRef(0);
  const trainersOffset = useRef(0);
  const [query, setQuery] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('fitness');
  const contentWidth = width - 40;
  const tileWidth = (contentWidth - 12) / 2;
  const normalizedQuery = query.trim().toLowerCase();
  const matchingServices = useMemo(
    () =>
      topServices.filter((service) =>
        service.title.toLowerCase().includes(normalizedQuery),
      ),
    [normalizedQuery],
  );

  const addPromotionToCart = (serviceId: string) => {
    const service = services.find((item) => item.id === serviceId);
    if (service) addToCart(service);
  };

  const scrollToListings = () => {
    setSelectedCategory('fitness');
    scrollRef.current?.scrollTo({ y: studiosOffset.current, animated: true });
  };

  const scrollToTrainers = () => {
    scrollRef.current?.scrollTo({ y: trainersOffset.current, animated: true });
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.locationBlock}>
            <View style={styles.locationIcon}>
              <Ionicons name="location" size={19} color={accent} />
            </View>
            <View>
              <Pressable accessibilityRole="button" onPress={() => Alert.alert('Location', 'Showing services around Coimbatore, Tamil Nadu.')} style={styles.locationTitleRow}>
                <Text style={styles.locationTitle}>Coimbatore</Text>
                <Ionicons name="chevron-down" size={14} color={textColor} />
              </Pressable>
              <Text style={styles.locationAddress}>Tamil Nadu, India</Text>
            </View>
          </View>
          <View style={styles.headerActions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Open favorites"
              onPress={() => router.push('/favorite')}
              style={styles.headerAction}
            >
              <Ionicons name="heart-outline" size={21} color={textColor} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Open cart"
              onPress={() => router.push('/cart')}
              style={styles.headerAction}
            >
              <Ionicons name="cart-outline" size={21} color={textColor} />
            </Pressable>
          </View>
        </View>

        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={19} color={mutedColor} />
          <TextInput
            accessibilityLabel="Search fitness services"
            onChangeText={setQuery}
            placeholder="Search for Cricket Pitch"
            placeholderTextColor="#A09D98"
            returnKeyType="search"
            style={styles.searchInput}
            value={query}
          />
          <Pressable accessibilityRole="button" accessibilityLabel="Voice search" onPress={() => Alert.alert('Voice search', 'Voice search is ready.')} hitSlop={8}>
            <Ionicons name="mic-outline" size={19} color={mutedColor} />
          </Pressable>
        </View>

        <View style={styles.categorySection}>
          <CategoryShortcuts
            categories={exploreCategories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </View>

        <View style={styles.quickActions}>
          <QuickActionCard
            title="Venues Near Me"
            subtitle="Top-rated centres nearby"
            // icon="map-marker-radius-outline"
            onPress={scrollToListings}
          />
          <QuickActionCard
            title="Book a Trainer"
            subtitle="Certified trainers, experts"
            // icon="account-tie-outline"
            onPress={scrollToTrainers}
          />
        </View>

        <View style={styles.section}>
          <BannerCarousel banners={exploreBanners} width={contentWidth} />
        </View>

        <View style={styles.section}>
          <SectionTitle title="Explore Top Services" action="See all" />
          {matchingServices.length ? (
            <>
              <View style={styles.gridRow}>
                {matchingServices.slice(0, 2).map((service) => (
                  <TopServiceCard
                    key={service.id}
                    service={service}
                    width={tileWidth}
                    onPress={scrollToListings}
                  />
                ))}
              </View>
              {matchingServices.length > 2 ? (
                <View style={styles.gridRow}>
                  {matchingServices.slice(2, 4).map((service) => (
                    <TopServiceCard
                      key={service.id}
                      service={service}
                      width={tileWidth}
                      onPress={scrollToListings}
                    />
                  ))}
                </View>
              ) : null}
              {matchingServices[4] ? (
                <TopServiceCard
                  service={matchingServices[4]}
                  width={contentWidth}
                  onPress={scrollToListings}
                />
              ) : null}
            </>
          ) : (
            <Text style={styles.emptySearch}>No top services match “{query}”.</Text>
          )}
        </View>

        <View style={styles.section}>
          <SectionTitle title="Popular Fitness Worldwide" action="See all" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.rail}>
            {worldwideFitness.map((item) => (
              <FitnessPromoCard
                key={item.id}
                item={item}
                width={Math.min(contentWidth * 0.72, 280)}
                onBook={() => addPromotionToCart(item.serviceId)}
              />
            ))}
          </ScrollView>
        </View>

        <ListingRail
          title="Popular Fitness Studios Near You"
          listings={nearbyStudios}
          favorites={favorites}
          onFavorite={toggleFavorite}
          query={query}
          onLayout={(event) => {
            studiosOffset.current = event.nativeEvent.layout.y;
          }}
        />
        <ListingRail
          title="Trainer at Your Doorstep"
          listings={doorstepTrainers}
          favorites={favorites}
          onFavorite={toggleFavorite}
          badge="Doorstep"
          query={query}
          onLayout={(event) => {
            trainersOffset.current = event.nativeEvent.layout.y;
          }}
        />
        <ListingRail
          title="Yoga Studios Near You"
          listings={yogaStudios}
          favorites={favorites}
          onFavorite={toggleFavorite}
          query={query}
        />
        <ListingRail
          title="Find an Online Trainer"
          listings={onlineTrainers}
          favorites={favorites}
          onFavorite={toggleFavorite}
          query={query}
        />
        <View style={styles.section}>
          <SectionTitle title="Meet our Trainers" action="See all" />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.rail}>
            {meetOurTrainers.map((trainer) => (
              <TrainerMarketplaceCard
                key={trainer.id}
                listing={trainer}
                favorite={favorites.includes(trainer.id)}
                onFavorite={() => toggleFavorite(trainer.id)}
              />
            ))}
          </ScrollView>
        </View>
        <ListingRail
          title="Zumba Centre Near You"
          listings={zumbaStudios}
          favorites={favorites}
          onFavorite={toggleFavorite}
          query={query}
        />

        <View style={styles.footer}>
          <View style={styles.footerLinkRow}>
            <Text style={styles.footerLink}>Services</Text>
            <Text style={styles.footerLink}>Discover</Text>
            <Text style={styles.footerLink}>Work With Meyra</Text>
          </View>
          <Text style={styles.footerTitle}>Get touch with us:</Text>
          <View style={styles.subscribeRow}>
            <TextInput
              accessibilityLabel="Email address"
              keyboardType="email-address"
              onChangeText={setEmail}
              placeholder="Your email here"
              placeholderTextColor="#A09D98"
              style={styles.emailInput}
              value={email}
            />
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                if (!email.trim()) {
                  Alert.alert('Email required', 'Enter your email address to subscribe.');
                  return;
                }
                Alert.alert('Subscribed', `Updates will be sent to ${email.trim()}.`);
                setEmail('');
              }}
              style={styles.subscribeButton}
            >
              <Text style={styles.subscribeButtonText}>Subscribe</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  content: {
    paddingBottom: 30,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  locationBlock: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  locationIcon: {
    alignItems: 'center',
    backgroundColor: '#FFF4EB',
    borderRadius: 13,
    height: 39,
    justifyContent: 'center',
    marginRight: 10,
    width: 39,
  },
  locationTitleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5,
  },
  locationTitle: {
    color: textColor,
    fontSize: 16,
    fontWeight: '800',
  },
  locationAddress: {
    color: mutedColor,
    fontSize: 11,
    marginTop: 3,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 9,
  },
  headerAction: {
    alignItems: 'center',
    backgroundColor: '#F7F6F4',
    borderColor,
    borderRadius: 17,
    borderWidth: 1,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  searchBar: {
    alignItems: 'center',
    backgroundColor: '#FAF9F7',
    borderColor,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    height: 49,
    marginHorizontal: 20,
    paddingHorizontal: 14,
  },
  searchInput: {
    color: textColor,
    flex: 1,
    fontSize: 13,
    marginHorizontal: 10,
    paddingVertical: 0,
  },
  categorySection: {
    marginTop: 20,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 10,
    marginHorizontal: 20,
    marginTop: 20,
  },
  section: {
    marginTop: 25,
  },
  sectionTitleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 13,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    color: textColor,
    flex: 1,
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.25,
  },
  sectionAction: {
    color: accent,
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 8,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
    marginHorizontal: 20,
  },
  rail: {
    paddingHorizontal: 20,
  },
  emptySearch: {
    color: mutedColor,
    fontSize: 13,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  footer: {
    borderTopColor: borderColor,
    borderTopWidth: 1,
    marginTop: 28,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  footerLinkRow: {
    flexDirection: 'row',
    gap: 24,
  },
  footerLink: {
    color: accent,
    fontSize: 11,
  },
  footerTitle: {
    color: textColor,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 18,
  },
  subscribeRow: {
    flexDirection: 'row',
    marginTop: 12,
  },
  emailInput: {
    borderBottomLeftRadius: 8,
    borderColor: '#E5E5E5',
    borderTopLeftRadius: 8,
    borderWidth: 1,
    color: textColor,
    flex: 1,
    fontSize: 12,
    height: 44,
    paddingHorizontal: 12,
  },
  subscribeButton: {
    alignItems: 'center',
    backgroundColor: accent,
    borderBottomRightRadius: 8,
    borderTopRightRadius: 8,
    justifyContent: 'center',
    paddingHorizontal: 15,
  },
  subscribeButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
});
