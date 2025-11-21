import Feather from '@expo/vector-icons/Feather';
import { useRouter } from 'expo-router';
import { useEffect, useMemo } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CourseCard } from '@/components/CourseCard';
import { Colors } from '@/constants/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchCourses, CourseItem } from '@/store/slices/coursesSlice';
import { addFavourite, removeFavourite } from '@/store/slices/favouritesSlice';

export default function HomeScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((state) => state.courses);
  const favs = useAppSelector((state) => state.favourites.items);
  const { user } = useAppSelector((state) => state.auth);
  const { mode } = useAppSelector((state) => state.theme);
  const palette = Colors[mode];

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  const isFavourite = (id: string) => favs.some((item) => item.id === id);

  const handleToggleFavourite = (course: CourseItem) => {
    const exists = isFavourite(course.id);
    if (exists) {
      dispatch(removeFavourite(course.id));
    } else {
      dispatch(addFavourite(course));
    }
  };

  const header = useMemo(
    () => (
      <View
        style={[
          styles.header,
          {
            backgroundColor: mode === 'dark' ? palette.card : '#e0ecff',
            borderColor: palette.border,
            borderWidth: 1,
          },
        ]}>
        <View style={[styles.blob, { backgroundColor: palette.secondary, opacity: 0.16 }]} />
        <View style={[styles.blobAlt, { backgroundColor: palette.accent, opacity: 0.12 }]} />
        <View>
          <Text style={[styles.greeting, { color: palette.muted }]}>Hello,</Text>
          <Text style={[styles.name, { color: palette.text }]}>{user?.name ?? 'Learner'}</Text>
          <Text style={[styles.subtitle, { color: palette.muted }]}>
            Discover curated education courses and campus events.
          </Text>
        </View>
        <View style={[styles.badge, { backgroundColor: palette.tint }]}>
          <Feather name="calendar" color="#fff" size={20} />
          <Text style={[styles.badgeText, { color: '#fff' }]}>CampusHub</Text>
        </View>
      </View>
    ),
    [mode, palette, user?.name]
  );

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.safeArea, { backgroundColor: palette.background }]}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <CourseCard
            course={item}
            onPress={() => router.push(`/details?id=${item.id}`)}
            onToggleFavourite={() => handleToggleFavourite(item)}
            isFavourite={isFavourite(item.id)}
            mode={mode}
          />
        )}
        ListHeaderComponent={header}
        ListEmptyComponent={
          loading ? (
            <View style={styles.empty}>
              <ActivityIndicator color={palette.tint} size="large" />
              <Text style={[styles.emptyText, { color: palette.muted }]}>Loading courses...</Text>
            </View>
          ) : (
            <View style={styles.empty}>
              <Feather name="inbox" size={28} color={palette.muted} />
              <Text style={[styles.emptyText, { color: palette.muted }]}>
                {error || 'No courses yet. Pull to refresh.'}
              </Text>
            </View>
          )
        }
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={() => dispatch(fetchCourses())} />
        }
      />
      {error ? (
        <View style={styles.errorBar}>
          <Text style={[styles.errorText, { color: '#fff' }]}>{error}</Text>
          <TouchableOpacity onPress={() => dispatch(fetchCourses())}>
            <Text style={styles.retry}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  list: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 30,
  },
  header: {
    marginBottom: 16,
    padding: 18,
    borderRadius: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 120,
    right: -40,
    top: -50,
  },
  blobAlt: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 100,
    left: -30,
    bottom: -50,
  },
  greeting: {
    fontSize: 14,
    fontWeight: '600',
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    lineHeight: 18,
  },
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 12,
  },
  badgeText: {
    fontWeight: '700',
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  emptyText: {
    fontSize: 14,
  },
  errorBar: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    backgroundColor: '#ef4444',
    padding: 12,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 14,
    fontWeight: '600',
  },
  retry: {
    color: '#fff',
    fontWeight: '700',
  },
});
