-- Which rewrites of packed (KB) firms have reached the catalog.
-- A firm already seeded keeps its rows; when its packed rules are rewritten, the
-- new rules are copied in once per revision, and only over the untouched old text.
create table if not exists refreshed_firms (
  firm_id     text not null,
  rev         text not null,
  refreshed_at timestamptz not null default now(),
  primary key (firm_id, rev)
);
