-- ============================================
-- Movlix Database Schema + Seed Data
-- Run this in the Supabase SQL Editor
-- ============================================

-- 1. Genres table
CREATE TABLE IF NOT EXISTS genres (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

-- 2. Movies table
CREATE TABLE IF NOT EXISTS movies (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  overview TEXT,
  poster_url TEXT,
  backdrop_url TEXT,
  release_date DATE,
  rating NUMERIC(3,1),
  vote_count INTEGER DEFAULT 0,
  genre_ids INTEGER[],
  runtime INTEGER,
  language TEXT DEFAULT 'en',
  status TEXT DEFAULT 'Released',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  movie_id INTEGER REFERENCES movies(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  rating INTEGER CHECK (rating BETWEEN 1 AND 10),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Watchlist table
CREATE TABLE IF NOT EXISTS watchlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  movie_id INTEGER REFERENCES movies(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, movie_id)
);

-- Enable Row Level Security
ALTER TABLE movies ENABLE ROW LEVEL SECURITY;
ALTER TABLE genres ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE watchlist ENABLE ROW LEVEL SECURITY;

-- Public read access for movies and genres
CREATE POLICY "Public read movies" ON movies FOR SELECT USING (true);
CREATE POLICY "Public read genres" ON genres FOR SELECT USING (true);

-- Authenticated users can manage their watchlist
CREATE POLICY "Users manage own watchlist" ON watchlist
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Authenticated users can read all reviews and manage their own
CREATE POLICY "Public read reviews" ON reviews FOR SELECT USING (true);
CREATE POLICY "Users manage own reviews" ON reviews
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ============================================
-- SEED DATA
-- ============================================

-- Genres
INSERT INTO genres (name) VALUES
  ('Action'), ('Adventure'), ('Animation'), ('Comedy'),
  ('Crime'), ('Drama'), ('Fantasy'), ('Horror'),
  ('Mystery'), ('Romance'), ('Sci-Fi'), ('Thriller')
ON CONFLICT (name) DO NOTHING;

-- Movies (using TMDB-style poster URLs as placeholders)
INSERT INTO movies (title, overview, poster_url, backdrop_url, release_date, rating, vote_count, genre_ids, runtime, language, status) VALUES
(
  'The Dark Knight',
  'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
  'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
  'https://image.tmdb.org/t/p/w1280/hkBaDkMWbLaf8B1lsWsw9b3O3MB.jpg',
  '2008-07-18', 9.0, 2500000, ARRAY[1, 5], 152, 'en', 'Released'
),
(
  'Inception',
  'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
  'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
  'https://image.tmdb.org/t/p/w1280/s3TBrRGB1iav7gFOCNx3H31MoES.jpg',
  '2010-07-16', 8.8, 2100000, ARRAY[11, 12, 1], 148, 'en', 'Released'
),
(
  'Interstellar',
  'A team of explorers travel through a wormhole in space in an attempt to ensure humanity''s survival.',
  'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
  'https://image.tmdb.org/t/p/w1280/pbrkL804c8yAv3zBZR4QPEafpAR.jpg',
  '2014-11-07', 8.6, 1700000, ARRAY[2, 6, 11], 169, 'en', 'Released'
),
(
  'The Shawshank Redemption',
  'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
  'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
  'https://image.tmdb.org/t/p/w1280/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg',
  '1994-09-23', 9.3, 2600000, ARRAY[6], 142, 'en', 'Released'
),
(
  'Pulp Fiction',
  'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
  'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
  'https://image.tmdb.org/t/p/w1280/4cDFJr4HnXN5AdPw4AKrmLlMWdO.jpg',
  '1994-10-14', 8.9, 2000000, ARRAY[5, 6, 12], 154, 'en', 'Released'
),
(
  'The Lord of the Rings: The Return of the King',
  'Gandalf and Aragorn lead the World of Men against Sauron''s army to draw his gaze from Frodo and Sam as they approach Mount Doom with the One Ring.',
  'https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg',
  'https://image.tmdb.org/t/p/w1280/tV7dwZe5KHm9bHSSH51aE4V1uJG.jpg',
  '2003-12-17', 9.0, 1800000, ARRAY[1, 2, 7], 201, 'en', 'Released'
),
(
  'Forrest Gump',
  'The presidencies of Kennedy and Johnson, the events of Vietnam, Watergate and other historical events unfold through the perspective of an Alabama man with an IQ of 75.',
  'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg',
  'https://image.tmdb.org/t/p/w1280/qdIMHd4sEoP9QSYpXbfQHtWYFkD.jpg',
  '1994-07-06', 8.8, 2200000, ARRAY[6, 4, 10], 142, 'en', 'Released'
),
(
  'Fight Club',
  'An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much, much more.',
  'https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
  'https://image.tmdb.org/t/p/w1280/mMZRKb3NVo5ZeSPEIaNW9buLWQ0.jpg',
  '1999-10-15', 8.8, 2100000, ARRAY[6, 12, 5], 139, 'en', 'Released'
),
(
  'Goodfellas',
  'The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners over several decades.',
  'https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg',
  'https://image.tmdb.org/t/p/w1280/sw7mordbZxgITU877yTpZCud90M.jpg',
  '1990-09-19', 8.7, 1100000, ARRAY[5, 6], 146, 'en', 'Released'
),
(
  'The Matrix',
  'When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth – the life he knows is the elaborate deception of an evil cyber-intelligence.',
  'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
  'https://image.tmdb.org/t/p/w1280/ncEsesgEY2CqCBOr9bSagCFkzB8.jpg',
  '1999-03-31', 8.7, 1900000, ARRAY[1, 11], 136, 'en', 'Released'
),
(
  'Avengers: Endgame',
  'After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos'' actions.',
  'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
  'https://image.tmdb.org/t/p/w1280/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg',
  '2019-04-26', 8.4, 1000000, ARRAY[1, 2, 11], 181, 'en', 'Released'
),
(
  'Parasite',
  'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
  'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
  'https://image.tmdb.org/t/p/w1280/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg',
  '2019-05-30', 8.5, 800000, ARRAY[6, 12, 5], 132, 'ko', 'Released'
),
(
  'Spirited Away',
  'During her family''s move to the suburbs, a sulky 10-year-old girl wanders into a world ruled by gods, witches, and spirits, where humans are changed into beasts.',
  'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
  'https://image.tmdb.org/t/p/w1280/AbRYRqzMDMHv1GIQnbFzNOERJpY.jpg',
  '2001-07-20', 8.6, 700000, ARRAY[3, 2, 7], 125, 'ja', 'Released'
),
(
  'The Godfather',
  'An organized crime dynasty''s aging patriarch transfers control of his clandestine empire to his reluctant son.',
  'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLMdL73rAFQH.jpg',
  'https://image.tmdb.org/t/p/w1280/tmU7GeKVybMWFbgGwkGW2m7l4kA.jpg',
  '1972-03-24', 9.2, 1700000, ARRAY[5, 6], 175, 'en', 'Released'
),
(
  'Joker',
  'In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society. He then embarks on a downward spiral of revolution and bloody crime.',
  'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg',
  'https://image.tmdb.org/t/p/w1280/n6bUvigpRFqSwmPp1ZOrwnHP1c4.jpg',
  '2019-10-04', 8.4, 1100000, ARRAY[5, 12, 6], 122, 'en', 'Released'
),
(
  'Dune: Part Two',
  'Follow the mythic journey of Paul Atreides as he unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.',
  'https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg',
  'https://image.tmdb.org/t/p/w1280/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',
  '2024-03-01', 8.5, 450000, ARRAY[1, 2, 11], 167, 'en', 'Released'
),
(
  'Oppenheimer',
  'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
  'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
  'https://image.tmdb.org/t/p/w1280/rLb2cwF3Pazuxaj0sRXQ037tGI1.jpg',
  '2023-07-21', 8.3, 700000, ARRAY[6, 12], 180, 'en', 'Released'
),
(
  'Deadpool & Wolverine',
  'Deadpool is offered a chance to join the Time Variance Authority. He instead recruits the reluctant Wolverine to save his universe from an existential threat.',
  'https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg',
  'https://image.tmdb.org/t/p/w1280/yDm5IOC9LKBH3cKRxXg2tyBXFyg.jpg',
  '2024-07-26', 7.8, 320000, ARRAY[1, 4], 128, 'en', 'Released'
),
(
  'Inside Out 2',
  'Joy, Sadness, Anger, Disgust and Fear must welcome a new emotion as Anxiety shows up unexpectedly.',
  'https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg',
  'https://image.tmdb.org/t/p/w1280/xg27NrXi7VXCGUr7MG75UqLl6Vg.jpg',
  '2024-06-14', 7.7, 280000, ARRAY[3, 4, 6], 100, 'en', 'Released'
),
(
  'Gladiator II',
  'Years after witnessing the death of the revered hero Maximus at the hands of the corrupt Emperor Commodus, Lucius is forced to enter the Colosseum.',
  'https://image.tmdb.org/t/p/w500/2cxhvwyEwRlysAmRH4iodkvo0z5.jpg',
  'https://image.tmdb.org/t/p/w1280/euYIwmwkmz95mnXvufEJpKGTj9a.jpg',
  '2024-11-15', 7.2, 150000, ARRAY[1, 2, 6], 148, 'en', 'Released'
);
