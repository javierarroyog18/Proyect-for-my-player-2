-- Permitir acceso total (Subir, Ver, Borrar) a la carpeta "imagenes"
CREATE POLICY "Acceso Publico Total Imagenes"
ON storage.objects FOR ALL
USING ( bucket_id = 'imagenes' )
WITH CHECK ( bucket_id = 'imagenes' );
