import Feather from '@expo/vector-icons/Feather';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';

import { Colors } from '@/constants/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { CourseItem, fetchCourseDetails, clearCourseSelection } from '@/store/slices/coursesSlice';
import { addFavourite, removeFavourite } from '@/store/slices/favouritesSlice';

export default function DetailsScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { selected, detailLoading, items } = useAppSelector((state) => state.courses);
  const favs = useAppSelector((state) => state.favourites.items);
  const { mode } = useAppSelector((state) => state.theme);
  const palette = Colors[mode];

  const fallbackCourse: CourseItem | undefined = items.find((c) => c.id === id);

  useEffect(() => {
    if (id) {
      dispatch(clearCourseSelection());
      dispatch(fetchCourseDetails(id));
    }
  }, [dispatch, id]);

  const course = selected ?? fallbackCourse;

  if (!id) {
    return (
      <View style={[styles.center, { backgroundColor: palette.background }]}>
        <Text style={{ color: palette.text }}>No course selected.</Text>
      </View>
    );
  }

  const isFavourite = favs.some((c) => c.id === id);
  const handleToggleFavourite = () => {
    if (!course) return;
    if (isFavourite) {
      dispatch(removeFavourite(course.id));
    } else {
      dispatch(addFavourite(course));
    }
  };

  if (detailLoading && !course) {
    return (
      <View style={[styles.center, { backgroundColor: palette.background }]}>
        <ActivityIndicator size="large" color={palette.tint} />
      </View>
    );
  }

  if (!course) {
    return (
      <View style={[styles.center, { backgroundColor: palette.background }]}>
        <Text style={{ color: palette.text }}>Course not found.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={styles.imageContainer}>
          {course.image ? (
            <Image source={{ uri: course.image }} style={styles.image} contentFit="cover" />
          ) : (
            <View style={[styles.placeholder, { backgroundColor: palette.badge }]}>
              <Feather name="image" size={30} color={palette.tint} />
            </View>
          )}
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Feather name="arrow-left" size={22} color="#0f172a" />
          </TouchableOpacity>
        </View>

        <View style={[styles.content, { backgroundColor: palette.card }]}>
          <View style={styles.titleRow}>
            <View style={[styles.statusPill, { backgroundColor: palette.badge }]}>
              <Text style={[styles.statusText, { color: palette.tint }]}>{course.status}</Text>
            </View>
            <Text style={[styles.published, { color: palette.muted }]}>
              Published {course.published}
            </Text>
          </View>
          <Text style={[styles.title, { color: palette.text }]}>{course.title}</Text>
          <Text style={[styles.author, { color: palette.muted }]}>
            By {course.author ?? 'Organizer'}
          </Text>

          <TouchableOpacity
            style={[
              styles.favButton,
              { backgroundColor: isFavourite ? palette.badge : palette.tint },
            ]}
            onPress={handleToggleFavourite}>
            <Feather
              name={isFavourite ? 'bookmark' : 'bookmark'}
              size={18}
              color={isFavourite ? palette.tint : '#fff'}
            />
            <Text
              style={[
                styles.favText,
                { color: isFavourite ? palette.tint : '#fff' },
              ]}>
              {isFavourite ? 'Remove from Favourites' : 'Add to Favourites'}
            </Text>
          </TouchableOpacity>

          <Text style={[styles.sectionTitle, { color: palette.text }]}>Summary</Text>
          <Text style={[styles.description, { color: palette.muted }]}>{course.description}</Text>

          {selected?.subjects?.length ? (
            <>
              <Text style={[styles.sectionTitle, { color: palette.text }]}>Topics</Text>
              <View style={styles.subjects}>
                {selected.subjects.slice(0, 6).map((subject) => (
                  <View
                    key={subject}
                    style={[styles.subjectPill, { backgroundColor: palette.badge }]}>
                    <Text style={{ color: palette.tint, fontWeight: '700' }}>{subject}</Text>
                  </View>
                ))}
              </View>
            </>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    height: 260,
    position: 'relative',
  },
  image: {
    height: '100%',
    width: '100%',
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 18,
    left: 16,
    padding: 10,
    backgroundColor: 'rgba(255,255,255,0.94)',
    borderRadius: 12,
  },
  content: {
    marginTop: -20,
    marginHorizontal: 16,
    padding: 18,
    borderRadius: 16,
    gap: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  published: {
    fontSize: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
  },
  author: {
    fontSize: 14,
    fontWeight: '600',
  },
  favButton: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
  },
  favText: {
    fontWeight: '700',
    fontSize: 14,
  },
  sectionTitle: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: '800',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  subjects: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  subjectPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
});
