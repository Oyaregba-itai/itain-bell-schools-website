-- Discoverers follow the same score + comments report layout as Noble.
UPDATE public.classes
SET report_format = 'hybrid'
WHERE upper(name) = 'DISCOVERERS';
