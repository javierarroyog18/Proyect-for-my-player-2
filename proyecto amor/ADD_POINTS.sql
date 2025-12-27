-- 1. Agregar la columna para guardar los puntos
ALTER TABLE couples_data 
ADD COLUMN points integer DEFAULT 0;

-- 2. Calcular los puntos iniciales basados en las aventuras que ya existen (50 ptos x aventura)
-- Esto recupera los puntos que deberían tener
UPDATE couples_data 
SET points = (jsonb_array_length(adventures) * 50)
WHERE id = 'main';
