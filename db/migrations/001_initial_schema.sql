CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TYPE listing_kind AS ENUM ('service', 'job', 'course', 'request');
CREATE TYPE listing_status AS ENUM ('draft', 'published', 'archived');

CREATE TABLE cities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  state char(2) NOT NULL DEFAULT 'BA',
  slug text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name text NOT NULL,
  phone text,
  bio text,
  city_id uuid REFERENCES cities(id),
  is_verified boolean NOT NULL DEFAULT false,
  reputation_score numeric(3,2) NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE listings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  city_id uuid NOT NULL REFERENCES cities(id),
  kind listing_kind NOT NULL,
  status listing_status NOT NULL DEFAULT 'draft',
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  neighborhood text,
  contact_whatsapp text,
  is_featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz
);

CREATE INDEX listings_discovery_idx ON listings (city_id, kind, status, is_featured DESC, published_at DESC);
