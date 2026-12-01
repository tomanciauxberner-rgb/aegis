-- FRA, Being Black in the EU (2023), lists 13 survey countries, excluding NL.
-- Preserve the record and refresh dependent alerts only if this seed was active.
BEGIN;
DO $$
BEGIN
  UPDATE signals SET is_active = false
  WHERE external_id = 'fra:nl:african-descent:employment:experienced-discrimination-employment:2023'
    AND source_url = 'https://fra.europa.eu/en/publication/2023/being-black-eu'
    AND value_observed = 42 AND is_active;
  IF FOUND THEN
    PERFORM recompute_convergence();
  END IF;
END $$;
COMMIT;
