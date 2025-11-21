import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

export type CourseItem = {
  id: string;
  title: string;
  description: string;
  status: 'Popular' | 'New' | 'Recommended';
  image: string | null;
  author: string;
  published: string;
};

export type CourseDetail = CourseItem & {
  subjects?: string[];
  pages?: string;
};

type CoursesState = {
  items: CourseItem[];
  selected: CourseDetail | null;
  loading: boolean;
  detailLoading: boolean;
  error: string | null;
};

const initialState: CoursesState = {
  items: [],
  selected: null,
  loading: false,
  detailLoading: false,
  error: null,
};

const STATUSES: CourseItem['status'][] = ['Popular', 'New', 'Recommended'];

export const fetchCourses = createAsyncThunk('courses/fetch', async (_, { rejectWithValue }) => {
  try {
    const response = await fetch('https://openlibrary.org/subjects/education.json?limit=20');
    if (!response.ok) {
      return rejectWithValue('Failed to load courses');
    }
    const data = await response.json();

    const mapped: CourseItem[] = (data.works ?? []).map((work: any, index: number) => {
      const description =
        typeof work.description === 'string'
          ? work.description
          : work.description?.value ??
            (Array.isArray(work.subject)
              ? work.subject.slice(0, 3).join(', ')
              : 'No description available.');
      return {
        id: String(work.key).replace('/works/', ''),
        title: work.title ?? 'Untitled',
        description,
        status: STATUSES[index % STATUSES.length],
        image: work.cover_id
          ? `https://covers.openlibrary.org/b/id/${work.cover_id}-L.jpg`
          : null,
        author: work.authors?.[0]?.name ?? 'Unknown instructor',
        published: work.first_publish_year ? String(work.first_publish_year) : 'N/A',
      };
    });

    return mapped;
  } catch (error) {
    return rejectWithValue('Unable to fetch courses.');
  }
});

export const fetchCourseDetails = createAsyncThunk(
  'courses/details',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`https://openlibrary.org/works/${id}.json`);
      if (!response.ok) {
        return rejectWithValue('Course not found');
      }
      const work = await response.json();
      const description =
        typeof work.description === 'string'
          ? work.description
          : work.description?.value ?? 'No description available.';

      const mapped: CourseDetail = {
        id,
        title: work.title ?? 'Untitled',
        description,
        status: 'Recommended',
        image: work.covers?.length
          ? `https://covers.openlibrary.org/b/id/${work.covers[0]}-L.jpg`
          : null,
        author: work?.authors?.[0]?.name ?? 'Unknown instructor',
        published: work.created?.value ?? 'Unknown',
        subjects: work.subjects ?? [],
        pages: work.pagination ?? undefined,
      };
      return mapped;
    } catch (error) {
      return rejectWithValue('Unable to load course details.');
    }
  }
);

const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    clearCourseSelection(state) {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action: PayloadAction<CourseItem[]>) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || 'Failed to fetch courses';
      })
      .addCase(fetchCourseDetails.pending, (state) => {
        state.detailLoading = true;
        state.error = null;
      })
      .addCase(fetchCourseDetails.fulfilled, (state, action: PayloadAction<CourseDetail>) => {
        state.detailLoading = false;
        state.selected = action.payload;
      })
      .addCase(fetchCourseDetails.rejected, (state, action) => {
        state.detailLoading = false;
        state.error = (action.payload as string) || 'Failed to fetch course details';
      });
  },
});

export const { clearCourseSelection } = coursesSlice.actions;
export default coursesSlice.reducer;
