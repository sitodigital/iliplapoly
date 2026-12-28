export async function onRequestGet({ env }) {
  try {
    const result = await env.DB
      .prepare("UPDATE contador SET visitas = visitas + 1 WHERE id = 'global' RETURNING visitas")
      .first();

    if (!result) {
      return Response.json(
        { error: "No se encontró el contador global. Comprueba que la tabla esté creada." },
        { status: 500 }
      );
    }

    return Response.json(
      { visitas: Number(result.visitas) },
      { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
    );
  } catch (error) {
    return Response.json(
      { error: "No se pudo registrar la visita.", detail: error.message },
      { status: 500 }
    );
  }
}
