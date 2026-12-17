CREATE EXTENSION IF NOT EXISTS vector;

CREATE TYPE item_kind AS ENUM ('tender', 'project', 'news', 'trade');
CREATE TYPE feedback_label AS ENUM ('relevant', 'not_relevant', 'won', 'lost');

CREATE TABLE sources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text NOT NULL UNIQUE,
  name text NOT NULL,
  kind item_kind NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE raw_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id uuid NOT NULL REFERENCES sources (id),
  hash text NOT NULL,
  external_id text NOT NULL,
  payload jsonb NOT NULL,
  fetched_at timestamptz NOT NULL
);

CREATE UNIQUE INDEX raw_items_source_hash ON raw_items (source_id, hash);

CREATE TABLE items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id uuid NOT NULL REFERENCES sources (id),
  external_id text NOT NULL,
  kind item_kind NOT NULL,
  title text NOT NULL,
  body text NOT NULL,
  state text,
  closing_at timestamptz,
  published_at timestamptz NOT NULL,
  value_inr_crore numeric(14, 4),
  source_value text,
  stage text,
  raw_json jsonb NOT NULL,
  content_hash text NOT NULL,
  embedding vector(1536),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX items_source_external_id ON items (source_id, external_id);
CREATE INDEX items_kind_idx ON items (kind);
CREATE INDEX items_closing_at_idx ON items (closing_at);

CREATE TABLE enrichments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  item_id uuid NOT NULL REFERENCES items (id),
  taxonomy_version text NOT NULL,
  model_version text,
  application_group_id text,
  pump_type_id text,
  rule_score numeric(6, 2),
  llm_relevance numeric(6, 2),
  final_score numeric(6, 2),
  value_band text,
  status text NOT NULL,
  detail jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE entities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  kind text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX entities_kind_name ON entities (kind, name);

CREATE TABLE item_entities (
  item_id uuid NOT NULL REFERENCES items (id),
  entity_id uuid NOT NULL REFERENCES entities (id),
  relation text NOT NULL DEFAULT 'mentioned',
  PRIMARY KEY (item_id, entity_id, relation)
);

CREATE TABLE watchlists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text NOT NULL UNIQUE,
  name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE watchlist_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  watchlist_id uuid NOT NULL REFERENCES watchlists (id),
  name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX watchlist_entries_list_name ON watchlist_entries (watchlist_id, name);

CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE territories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE briefs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  territory_id uuid REFERENCES territories (id),
  week_of timestamptz NOT NULL,
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  item_id uuid NOT NULL REFERENCES items (id),
  user_id uuid REFERENCES users (id),
  label feedback_label NOT NULL,
  taxonomy_version text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
