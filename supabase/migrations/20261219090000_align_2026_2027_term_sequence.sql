-- The 2026/2027 session starts with Christmas Term.
-- Keep Trinity 2025/2026 as historical data and prepare all three terms for
-- the new session in the correct Christmas -> Lent -> Trinity sequence.
UPDATE public.terms
SET is_active = false
WHERE academic_year = '2026/2027';

UPDATE public.terms
SET is_active = true
WHERE name = 'Christmas Term'
  AND academic_year = '2026/2027';

INSERT INTO public.terms (name, academic_year, is_active)
SELECT 'Trinity Term', '2026/2027', false
WHERE NOT EXISTS (
  SELECT 1
  FROM public.terms
  WHERE name = 'Trinity Term'
    AND academic_year = '2026/2027'
);
