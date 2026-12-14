-- Explorers, Discoverers, and Magnificent use Montessori narrative reports.
UPDATE public.classes
SET report_format = 'comment'
WHERE upper(name) IN ('EXPLORERS', 'DISCOVERERS', 'MAGNIFICENT');
