-- 1. Crear la tabla para guardar todo
CREATE TABLE couples_data (
  id text PRIMARY KEY DEFAULT 'main',
  adventures jsonb DEFAULT '[]',
  gallery jsonb DEFAULT '[]',
  last_updated timestamptz DEFAULT now(),
  updated_by text
);

-- 2. Crear la fila inicial vacía
INSERT INTO couples_data (id) VALUES ('main') ON CONFLICT (id) DO NOTHING;

-- 3. Activar "Realtime" para que se actualice sola la página
ALTER PUBLICATION supabase_realtime ADD TABLE couples_data;

-- 4. Permitir que cualquiera pueda leer/escribir (Modo público simple)
-- IMPORTANTE: Para una app real necesitarías autenticación, pero para empezar rápido esto funciona.
ALTER TABLE couples_data ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public Access" ON couples_data FOR ALL USING (true) WITH CHECK (true);
