-- Supabase Schema for Tariq al-Arabiyya

-- Alphabet table
CREATE TABLE alphabet (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    letter TEXT NOT NULL,
    name_az TEXT NOT NULL,
    name_ar TEXT NOT NULL,
    makhraj_az TEXT NOT NULL,
    audio_url TEXT,
    isolated TEXT,
    initial TEXT,
    medial TEXT,
    final TEXT,
    order_index INTEGER UNIQUE
);

-- Tajweed Rules table
CREATE TABLE tajweed_rules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name_az TEXT NOT NULL,
    description_az TEXT NOT NULL,
    visual_scheme_url TEXT,
    examples JSONB, -- Array of { ayah_text: string, surah_name: string, ayah_number: number }
    order_index INTEGER UNIQUE
);

-- Lessons table
CREATE TABLE lessons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title_az TEXT NOT NULL,
    content_az TEXT NOT NULL,
    module_type TEXT CHECK (module_type IN ('alphabet', 'tajweed', 'quran')),
    order_index INTEGER
);

-- User Progress table
CREATE TABLE user_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    lesson_id UUID REFERENCES lessons(id),
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, lesson_id)
);

-- Bookmarks table
CREATE TABLE bookmarks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    surah_number INTEGER NOT NULL,
    ayah_number INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
