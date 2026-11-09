-- Reprice, 2026-11-09.
--
--   monthly     $20  ->  $10   (1 month,  billed $10,       $10.00/month)
--   3 months    $45  ->  $25   (3 months, $8.33/month)
--   annual      $100 ->  $85   (12 months, $7.08/month)
--
-- `public.plans` is the only place a price is written (AGENTS.md): the snapshot
-- frontend/src/lib/plans.generated.ts is regenerated from this table with
-- `node scripts/generate-plans-manifest.cjs`, and the pricing cards, FAQ,
-- Course/Offer JSON-LD, admin console and preview upsell all read it.
--
-- `stripe_price_id` moves with the amount because a Stripe Price is immutable.
-- The three new live Prices were created in the same Stripe account as the old
-- ones (both connected accounts resolve to it) and are 1000, 2500 and 8500 US
-- cents on the same intervals. `billing` refuses to check out when a plan row
-- and its Price disagree, so the row and the id have to land together or sales
-- stop — deliberately, rather than charging the wrong money. The old Prices are
-- archived after this lands, so nothing can quietly sell the old amounts.
--
-- price_monthly is price_total / months (rounded to cents), which the manifest
-- generator verifies: 10/1 = 10.00, 25/3 = 8.33, 85/12 = 7.08.
--
-- No BEGIN/COMMIT here: .freebuff/apply-sql-file.cjs wraps the file in
-- BEGIN … ROLLBACK for the dry run, and an inner COMMIT would make that dry run
-- permanent. Every statement is idempotent.

update public.plans
   set price_total = 10.00,
       price_monthly = 10.00,
       stripe_price_id = 'price_1UZtWSQ3xk2ovSDMq6zDI7A0'
 where id = 'monthly';

update public.plans
   set price_total = 25.00,
       price_monthly = 8.33,
       stripe_price_id = 'price_1UZtWSQ3xk2ovSDMCK8uzoYD'
 where id = 'quarterly';

update public.plans
   set price_total = 85.00,
       price_monthly = 7.08,
       stripe_price_id = 'price_1UZtWSQ3xk2ovSDMDfp45CxS'
 where id = 'annual';

do $$
declare
  bad text;
begin
  select string_agg(id || ' (' || price_total || '/' || months || ' vs ' || price_monthly || '/month)', ', ' order by id)
    into bad
    from public.plans
   where months < 1
      or abs(price_monthly - round(price_total / months, 2)) > 0.01;

  if bad is not null then
    raise exception 'plans rows disagree with their own term: %', bad;
  end if;
end
$$;
