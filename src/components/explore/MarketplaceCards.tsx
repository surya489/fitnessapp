import { useState } from 'react';
import { Image } from 'expo-image';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import type { ExploreBanner, ExploreCategory, MarketplaceListing, TopService } from '@/data/exploreData';

const palette = {
  accent: '#F2692E',
  text: '#20201F',
  muted: '#777774',
  border: '#ECEBE8',
  soft: '#FFF7F1',
  white: '#FFFFFF',
};

export function CategoryShortcuts({
  categories,
  selected,
  onSelect,
}: {
  categories: ExploreCategory[];
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.categoryRow}
    >
      {categories.map((category) => {
        const active = selected === category.id;
        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            key={category.id}
            onPress={() => onSelect(category.id)}
            style={styles.categoryItem}
          >
            <View style={[styles.categoryIcon, active && styles.categoryIconActive]}>
              <Image
                source={category.image}
                contentFit="contain"
                style={styles.categoryImage}
              />
            </View>
            <Text numberOfLines={1} style={[styles.categoryLabel, active && styles.categoryLabelActive]}>
              {category.title}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

export function QuickActionCard({
  title,
  subtitle,
  icon,
  onPress,
}: {
  title: string;
  subtitle: string;
  icon?: 'map-marker-radius-outline' | 'account-tie-outline';
  onPress: () => void;
}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.quickCard}>
      <View style={styles.quickTopRow}>
        {icon && (
          <View style={styles.quickIcon}>
            <MaterialCommunityIcons name={icon} size={22} color={palette.accent} />
          </View>
        )}
        <View style={styles.arrowCircle}>
          <Ionicons name="arrow-forward" size={15} color={palette.white} />
        </View>
      </View>
      <View style={styles.quickCopy}>
        <Text numberOfLines={1} style={styles.quickTitle}>{title}</Text>
        <Text numberOfLines={2} style={styles.quickSubtitle}>{subtitle}</Text>
      </View>
    </Pressable>
  );
}

export function BannerCarousel({
  banners,
  width,
}: {
  banners: ExploreBanner[];
  width: number;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const onScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / (width + 12));
    setActiveIndex(Math.min(index, banners.length - 1));
  };

  return (
    <View>
      <ScrollView
        horizontal
        decelerationRate="fast"
        onMomentumScrollEnd={onScrollEnd}
        showsHorizontalScrollIndicator={false}
        snapToInterval={width + 12}
        contentContainerStyle={styles.bannerScrollContent}
      >
        {banners.map((banner) => (
          <View key={banner.id} style={[styles.banner, { width }]}>
            <Image source={banner.image} contentFit="cover" style={StyleSheet.absoluteFill} />
            <View style={styles.bannerShade} />
            <View style={styles.bannerCopy}>
              <Text style={styles.bannerEyebrow}>MOVE YOUR WAY</Text>
              <Text style={styles.bannerTitle}>{banner.title}</Text>
              <View style={styles.levelRow}>
                {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                  <View key={level} style={styles.levelPill}>
                    <Text style={styles.levelText}>{level}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={styles.dots}>
        {banners.map((banner, index) => (
          <View key={banner.id} style={[styles.dot, index === activeIndex && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

export function TopServiceCard({
  service,
  width,
  onPress,
}: {
  service: TopService;
  width: number;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.topServiceCard, { width }]}
    >
      <Text numberOfLines={2} style={styles.topServiceTitle}>{service.title}</Text>
      <Image source={service.image} contentFit="cover" style={styles.topServiceImage} />
    </Pressable>
  );
}

export function FitnessPromoCard({
  item,
  width,
  onBook,
}: {
  item: TopService;
  width: number;
  onBook: () => void;
}) {
  return (
    <View style={[styles.promoCard, { width }]}>
      <Image source={item.image} contentFit="cover" style={StyleSheet.absoluteFill} />
      <View style={styles.promoShade} />
      <View style={styles.promoCopy}>
        <Text numberOfLines={2} style={styles.promoTitle}>{item.title}</Text>
        <Pressable accessibilityRole="button" onPress={onBook} style={styles.bookButton}>
          <Text style={styles.bookButtonText}>Book Now</Text>
          <Ionicons name="arrow-forward" size={14} color={palette.accent} />
        </Pressable>
      </View>
    </View>
  );
}

export function RatingBadge({ rating }: { rating: number }) {
  return (
    <View style={styles.ratingBadge}>
      <Ionicons name="star" size={11} color="#E9A12B" />
      <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
    </View>
  );
}

export function FavoriteButton({
  selected,
  onPress,
}: {
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={selected ? 'Remove from favorites' : 'Add to favorites'}
      accessibilityState={{ selected }}
      hitSlop={8}
      onPress={onPress}
      style={styles.favoriteButton}
    >
      <Ionicons name={selected ? 'heart' : 'heart-outline'} size={18} color={selected ? palette.accent : palette.text} />
    </Pressable>
  );
}

export function MarketplaceListingCard({
  listing,
  favorite,
  badge,
  onFavorite,
}: {
  listing: MarketplaceListing;
  favorite: boolean;
  badge?: string;
  onFavorite: () => void;
}) {
  return (
    <View style={styles.listingCard}>
      <View style={styles.listingImageWrap}>
        <Image source={listing.image} contentFit="cover" style={styles.listingImage} />
        <RatingBadge rating={listing.rating} />
        <FavoriteButton selected={favorite} onPress={onFavorite} />
        {badge ? (
          <View style={styles.doorstepBadge}>
            <MaterialCommunityIcons name="home-heart" size={12} color={palette.accent} />
            <Text style={styles.doorstepText}>{badge}</Text>
          </View>
        ) : null}
      </View>
      <View style={styles.listingCopy}>
        <Text numberOfLines={1} style={styles.listingName}>{listing.name}</Text>
        <Text numberOfLines={1} style={styles.listingDescription}>{listing.description}</Text>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={13} color={palette.muted} />
          <Text numberOfLines={1} style={styles.locationText}>{listing.location}</Text>
        </View>
        <Text style={styles.priceText}>
          From <Text style={styles.priceValue}>₹{listing.price}</Text>
          <Text style={styles.priceUnit}> / {listing.priceUnit}</Text>
        </Text>
      </View>
    </View>
  );
}

export function TrainerMarketplaceCard({
  listing,
  favorite,
  onFavorite,
}: {
  listing: MarketplaceListing;
  favorite: boolean;
  onFavorite: () => void;
}) {
  return (
    <View style={styles.trainerCard}>
      <View style={styles.trainerImageWrap}>
        <Image source={listing.image} contentFit="cover" style={styles.trainerImage} />
        <RatingBadge rating={listing.rating} />
        <FavoriteButton selected={favorite} onPress={onFavorite} />
      </View>
      <View style={styles.trainerCopy}>
        <View style={styles.onlineBadge}>
          <View style={styles.onlineDot} />
          <Text style={styles.onlineText}>Online</Text>
        </View>
        <Text numberOfLines={1} style={styles.trainerName}>{listing.name}</Text>
        <Text numberOfLines={1} style={styles.trainerDescription}>{listing.description}</Text>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={13} color={palette.muted} />
          <Text numberOfLines={1} style={styles.locationText}>{listing.location}</Text>
        </View>
        <Text style={styles.priceText}>
          Starts from <Text style={styles.priceValue}>₹{listing.price}</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  categoryRow: {
    gap: 14,
    paddingHorizontal: 20,
    paddingTop: 1,
  },
  categoryItem: {
    alignItems: 'center',
    width: 62,
  },
  categoryIcon: {
    alignItems: 'center',
    backgroundColor: '#F7F6F4',
    borderColor: palette.border,
    borderRadius: 22,
    borderWidth: 1,
    height: 58,
    justifyContent: 'center',
    width: 58,
  },
  categoryIconActive: {
    backgroundColor: palette.soft,
    borderColor: '#F4C7A9',
  },
  categoryImage: {
    height: 42,
    width: 42,
  },
  categoryLabel: {
    color: palette.muted,
    fontSize: 10,
    fontWeight: '600',
    marginTop: 7,
    textAlign: 'center',
  },
  categoryLabelActive: {
    color: palette.accent,
  },
  quickCard: {
    alignItems: 'stretch',
    backgroundColor: palette.white,
    borderColor: palette.border,
    borderRadius: 18,
    borderWidth: 1,
    flex: 1,
    minHeight: 126,
    padding: 12,
  },
  quickTopRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickIcon: {
    alignItems: 'center',
    backgroundColor: palette.soft,
    borderRadius: 14,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  quickCopy: {
    minWidth: 0,
    marginTop: 9,
  },
  quickTitle: {
    color: palette.text,
    fontSize: 12,
    fontWeight: '800',
  },
  quickSubtitle: {
    color: palette.muted,
    fontSize: 10,
    lineHeight: 14,
    marginTop: 4,
  },
  arrowCircle: {
    alignItems: 'center',
    backgroundColor: palette.accent,
    borderRadius: 13,
    height: 26,
    justifyContent: 'center',
    marginLeft: 5,
    width: 26,
  },
  bannerScrollContent: {
    gap: 12,
    paddingHorizontal: 20,
  },
  banner: {
    borderRadius: 22,
    height: 188,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  bannerShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(20, 19, 17, 0.44)',
  },
  bannerCopy: {
    padding: 18,
  },
  bannerEyebrow: {
    color: '#FFE0C9',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.4,
    marginBottom: 5,
  },
  bannerTitle: {
    color: palette.white,
    fontSize: 21,
    fontWeight: '900',
    letterSpacing: 0.3,
    lineHeight: 25,
    maxWidth: 260,
  },
  levelRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12,
  },
  levelPill: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderColor: 'rgba(255,255,255,0.55)',
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  levelText: {
    color: palette.white,
    fontSize: 9,
    fontWeight: '700',
  },
  dots: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5,
    justifyContent: 'center',
    marginTop: 11,
  },
  dot: {
    backgroundColor: '#DDD9D4',
    borderRadius: 4,
    height: 5,
    width: 5,
  },
  dotActive: {
    backgroundColor: palette.accent,
    width: 17,
  },
  topServiceCard: {
    backgroundColor: palette.white,
    borderColor: palette.border,
    borderRadius: 17,
    borderWidth: 1,
    height: 154,
    overflow: 'hidden',
  },
  topServiceTitle: {
    color: palette.text,
    fontSize: 12,
    fontWeight: '800',
    paddingHorizontal: 11,
    lineHeight: 14,
    paddingTop: 9,
  },
  topServiceImage: {
    borderTopLeftRadius: 11,
    borderTopRightRadius: 11,
    bottom: 0,
    height: 100,
    left: 0,
    position: 'absolute',
    right: 0,
    width: '100%',
  },
  promoCard: {
    borderRadius: 19,
    height: 230,
    justifyContent: 'flex-end',
    marginRight: 12,
    overflow: 'hidden',
  },
  promoShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(18, 19, 18, 0.24)',
  },
  promoCopy: {
    backgroundColor: 'rgba(18, 19, 18, 0.58)',
    padding: 15,
  },
  promoTitle: {
    color: palette.white,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 12,
  },
  bookButton: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: palette.white,
    borderRadius: 20,
    flexDirection: 'row',
    gap: 7,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  bookButtonText: {
    color: palette.text,
    fontSize: 11,
    fontWeight: '800',
  },
  ratingBadge: {
    alignItems: 'center',
    backgroundColor: palette.white,
    borderRadius: 12,
    flexDirection: 'row',
    gap: 3,
    left: 9,
    paddingHorizontal: 7,
    paddingVertical: 5,
    position: 'absolute',
    top: 9,
  },
  ratingText: {
    color: palette.text,
    fontSize: 10,
    fontWeight: '800',
  },
  favoriteButton: {
    alignItems: 'center',
    backgroundColor: palette.white,
    borderRadius: 16,
    height: 32,
    justifyContent: 'center',
    position: 'absolute',
    right: 9,
    top: 9,
    width: 32,
  },
  listingCard: {
    backgroundColor: palette.white,
    borderColor: palette.border,
    borderRadius: 18,
    borderWidth: 1,
    marginRight: 12,
    overflow: 'hidden',
    width: 232,
  },
  trainerCard: {
    backgroundColor: palette.white,
    borderColor: palette.border,
    borderRadius: 18,
    borderWidth: 1,
    marginRight: 12,
    overflow: 'hidden',
    width: 232,
  },
  trainerImageWrap: {
    height: 148,
    position: 'relative',
  },
  trainerImage: {
    height: '100%',
    width: '100%',
  },
  trainerCopy: {
    paddingHorizontal: 11,
    paddingBottom: 12,
    paddingTop: 10,
  },
  trainerName: {
    color: palette.text,
    fontSize: 13,
    fontWeight: '800',
  },
  trainerDescription: {
    color: palette.muted,
    fontSize: 10,
    marginTop: 4,
  },
  onlineBadge: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#EFF3FF',
    borderRadius: 10,
    flexDirection: 'row',
    gap: 4,
    marginBottom: 8,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  onlineDot: {
    backgroundColor: '#5A74B8',
    borderRadius: 3,
    height: 6,
    width: 6,
  },
  onlineText: {
    color: '#5A74B8',
    fontSize: 9,
    fontWeight: '800',
  },
  listingImageWrap: {
    height: 136,
    position: 'relative',
  },
  listingImage: {
    height: '100%',
    width: '100%',
  },
  doorstepBadge: {
    alignItems: 'center',
    backgroundColor: palette.white,
    borderRadius: 11,
    bottom: 8,
    flexDirection: 'row',
    gap: 3,
    left: 8,
    paddingHorizontal: 7,
    paddingVertical: 4,
    position: 'absolute',
  },
  doorstepText: {
    color: palette.accent,
    fontSize: 9,
    fontWeight: '800',
  },
  listingCopy: {
    paddingHorizontal: 11,
    paddingBottom: 12,
    paddingTop: 10,
  },
  listingName: {
    color: palette.text,
    fontSize: 13,
    fontWeight: '800',
  },
  listingDescription: {
    color: palette.muted,
    fontSize: 10,
    marginTop: 4,
  },
  locationRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 3,
    marginTop: 8,
  },
  locationText: {
    color: palette.muted,
    flex: 1,
    fontSize: 10,
  },
  priceText: {
    color: palette.muted,
    fontSize: 10,
    marginTop: 8,
  },
  priceValue: {
    color: palette.accent,
    fontSize: 13,
    fontWeight: '900',
  },
  priceUnit: {
    color: palette.muted,
    fontSize: 10,
  },
});
