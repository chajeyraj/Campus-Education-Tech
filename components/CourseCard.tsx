import { Image } from 'expo-image';
import Feather from '@expo/vector-icons/Feather';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { CourseItem } from '@/store/slices/coursesSlice';
import { ThemeMode } from '@/store/slices/themeSlice';

type Props = {
  course: CourseItem;
  onPress: () => void;
  onToggleFavourite: () => void;
  isFavourite: boolean;
  mode: ThemeMode;
};

export function CourseCard({ course, onPress, onToggleFavourite, isFavourite, mode }: Props) {
  const palette = Colors[mode];
  const statusStyles: Record<CourseItem['status'], { bg: string; color: string }> = {
    Popular: { bg: palette.badge, color: palette.tint },
    New: { bg: palette.secondary, color: '#fff' },
    Recommended: { bg: palette.accent, color: '#fff' },
  };
  const badgeStyle = statusStyles[course.status] ?? statusStyles.Popular;

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: palette.card,
          borderColor: palette.overlay,
          shadowColor: mode === 'dark' ? '#000' : palette.tint,
        },
      ]}>
      <View style={styles.imageWrapper}>
        {course.image ? (
          <Image source={{ uri: course.image }} style={styles.image} contentFit="cover" />
        ) : (
          <View style={[styles.placeholder, { backgroundColor: palette.badge }]}>
            <Feather name="book-open" size={32} color={palette.tint} />
          </View>
        )}
        <View style={[styles.badge, { backgroundColor: badgeStyle.bg }]}>
          <Text style={[styles.badgeText, { color: badgeStyle.color }]}>{course.status}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={[styles.title, { color: palette.text }]} numberOfLines={2}>
            {course.title}
          </Text>
          <Pressable
            onPress={onToggleFavourite}
            hitSlop={8}
            style={[
              styles.favButton,
              { backgroundColor: isFavourite ? palette.overlay : 'transparent' },
            ]}>
            <Feather
              name={isFavourite ? 'bookmark' : 'bookmark'}
              size={22}
              color={isFavourite ? palette.tint : palette.tabIconDefault}
            />
          </Pressable>
        </View>
        <Text style={[styles.meta, { color: palette.muted }]} numberOfLines={1}>
          {course.author} • {course.published}
        </Text>
        <Text style={[styles.description, { color: palette.muted }]} numberOfLines={3}>
          {course.description}
        </Text>

        <View style={styles.footerRow}>
          <View style={[styles.tag, { backgroundColor: palette.badge }]}>
            <Feather name="clock" size={14} color={palette.tint} />
            <Text style={[styles.tagText, { color: palette.tint }]}>On-demand</Text>
          </View>
          <View style={[styles.tag, { backgroundColor: palette.overlay }]}>
            <Feather name="award" size={14} color={palette.secondary} />
            <Text style={[styles.tagText, { color: palette.secondary }]}>Certified</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
    borderWidth: 1,
  },
  imageWrapper: {
    position: 'relative',
    height: 170,
    backgroundColor: '#e2e8f0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: 12,
    left: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    padding: 14,
    gap: 6,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
  },
  meta: {
    fontSize: 12,
    fontWeight: '600',
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
  },
  favButton: {
    padding: 6,
    borderRadius: 10,
  },
  footerRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 2,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
