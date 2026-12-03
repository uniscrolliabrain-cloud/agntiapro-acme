# Mini auditoría y campaña de instalación — agntiapro-acme
Fecha 2026-12-03. Auditoría documental inicial; sin tests ni despliegues ejecutados.

## Evidencia preliminar
Laboratorio de fixtures sintéticos, no vertical productiva. Contrastar con código real y SHA antes de afirmar certificación.

## Brecha específica
Preparar dataset/fixture package y generador idempotente sin crear tenant ni efectos externos.

## Patchsets de la campaña en ESTE repositorio
- P0 AUDIT: inventariar árbol, ramas exclusivas, package manifests, SDK, API, tests, CI, dependencias, contratos, secretos y proveedores. Leer agente SOLO en modo lectura. Registrar SHAs, archivos y hunks concretos.
- P1 MANIFEST: declarar dominios, ontología, capacidades, SOPs y estados DECLARED/INSTALLED/CONNECTED/VERIFIED/ENABLED; lo no probado permanece deshabilitado.
- P2 INSTALL: reparar o crear paquete/SDK/adaptador consumible e instalador idempotente con dry-run, healthcheck y rollback, sin modificar el padre.
- P3 CONNECT: matriz por capacidad Composio/MCP/API directa, scopes, cuentas manuales, secretos y pruebas; integraciones opt-in sin credenciales en git.
- P4 CERT: build/typecheck/tests, instalación en consumidor temporal, aislamiento multitenant, autorización fail-closed, simulación separada de efectos reales, GO/NO_GO y evidencia.

## Prompt Codex
Trabaja SOLO en agntiapro-acme. Antes de programar audita ramas y código real, evita duplicaciones y enumera hunks/patchsets con rutas. Ejecuta únicamente cambios locales seguros, sin desplegar ni habilitar efectos reales. El kernel, identidad, runtime, autorizaciones y auditoría siguen siendo autoridad de agente; nunca lo edites. Si hace falta cambiar agente, documenta contrato mínimo y bloqueo. Entrega instrucciones exactas para instalar, verificar y revertir.

## Macroturno de código · 2026-12-03

- Base inspeccionada: `151c2ea7ee6ba182c7896416d9e2fc8960342896`.
- Paquete declarativo: `@agntia-install/agntiapro-acme`, en `integration/agente-module`. Expone el manifiesto y calcula huellas de artefactos previamente construidos. El host conserva registro, identidad, permisos, auditoría y ejecución.
- Fuentes reutilizadas: `docs/02-CONTRATOS-INGESTA.md`, `docs/03-TIEMPO-Y-ESCENARIOS.md`.
- Estado: DECLARED. Pendientes las pruebas en consumidor aislado, la certificación y la decisión GO/NO_GO.
- Pendiente de integración: Entregar solo fixtures sintéticos para consumidor de laboratorio. Vincular cualquier ingesta a un entorno autorizado fuera de este paquete.

### Conectores y acciones manuales

- Esta entrega no configura cuentas ni conectores.

### Empaquetado y rollback

Construir el paquete declarativo con `npm pack ./integration/agente-module --ignore-scripts`. En el macroturno de verificación, instalar el tarball en un consumidor temporal e importar `@agntia-install/agntiapro-acme`. Para revertir el ensayo, quitar la dependencia y restaurar el lockfile desde el punto de partida del consumidor. Los artefactos de servicio usan sus mecanismos nativos. La huella SHA-256 identifica bytes y requiere cotejo con procedencia fiable antes de instalar.

La fixture `lead-airtable-001` reutiliza el escenario sintético de `feat/acme-scaffold-upstream-audit@a0c395e`, con proveedor `mock` y sin adaptador de ingesta.

## Macroturno de verificación · 2026-12-03

- **GO · laboratorio sintético.** Paquete de fixture instalado en consumidor aislado. Se comprobó igualdad entre generaciones, copia independiente y proveedor mock.
- Base de campaña en GitHub: `4992b5bb526fd0419934ec14980ff4e75f85a4b7`.
- Evidencia común: Empaquetado npm del módulo declarativo, instalación offline en un consumidor temporal, importación ESM, estados deshabilitados, huellas reproducibles con ficheros sintéticos, rechazo de entradas inválidas y retirada del paquete comprobados.
- Pendiente: Mantener limitado a laboratorio. Cualquier futura ingesta requiere contrato del host y entorno de laboratorio autorizado.
- La calificación corresponde al alcance indicado. La integración con el registro y las autorizaciones de agente queda pendiente. Sin cambios de estado en el host, conectores reales ni despliegue.
