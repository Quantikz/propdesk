-- Which packed (KB) firms have been copied into the catalog once.
-- Lets new KB firms reach an existing database without bringing back a firm
-- that an admin deleted on purpose.
create table if not exists seeded_firms (
  firm_id    text primary key,
  seeded_at  timestamptz not null default now()
);

-- A catalog that already exists was seeded with the first ten KB firms.
insert into seeded_firms (firm_id)
select v.id
from (values
  ('ftmo'), ('fundednext'), ('the5ers'), ('fundingpips'), ('e8'),
  ('goat'), ('acg'), ('apex'), ('topstep'), ('instant')
) as v(id)
where exists (select 1 from firms)
on conflict (firm_id) do nothing;
