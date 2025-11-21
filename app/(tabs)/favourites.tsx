import Feather from '@expo/vector-icons/Feather';
import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CourseCard } from '@/components/CourseCard';
import { Colors } from '@/constants/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { CourseItem } from '@/store/slices/coursesSlice';
import { removeFavourite } from '@/store/slices/favouritesSlice';

export default function FavouritesScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const favourites = useAppSelector((state) => state.favourites.items);
  const { mode } = useAppSelector((state) => state.theme);
  const palette = Colors[mode];

  const handleRemove = (item: CourseItem) => {
    dispatch(removeFavourite(item.id));
  };

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.container, { backgroundColor: palette.background }]}>
      <FlatList
        data={favourites}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View
            style={[
              styles.header,
              { backgroundColor: palette.hero, borderColor: palette.border, borderWidth: 1 },
            ]}>
            <View style={[styles.headerAccent, { backgroundColor: palette.accent, opacity: 0.1 }]} />
            <Text style={[styles.title, { color: palette.text }]}>Saved courses</Text>
            <Text style={[styles.subtitle, { color: palette.muted }]}>
              Access your bookmarked learning paths anytime.
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Feather name="bookmark" size={26} color={palette.muted} />
            <Text style={[styles.emptyText, { color: palette.muted }]}>
              Nothing saved yet. Explore courses and tap the bookmark icon.
            </Text>
            <TouchableOpacity
              onPress={() => router.replace('/(tabs)')}
              style={[styles.cta, { backgroundColor: palette.tint }]}>
              <Text style={styles.ctaText}>Browse courses</Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item }) => (
          <CourseCard
            course={item}
            onPress={() => router.push(`/details?id=${item.id}`)}
            onToggleFavourite={() => handleRemove(item)}
            isFavourite
            mode={mode}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 28,
  },
  header: {
    marginBottom: 14,
    gap: 6,
    padding: 14,
    borderRadius: 16,
    overflow: 'hidden',
  },
  headerAccent: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 100,
    right: -30,
    top: -60,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 18,
  },
  empty: {
    alignItems: 'center',
    gap: 10,
    paddingVertical: 80,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 14,
  },
  cta: {
    marginTop: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  ctaText: {
    color: '#fff',
    fontWeight: '700',
  },
});
