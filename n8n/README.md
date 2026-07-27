# Guía de Configuración de n8n para CMR_AGENT_SEGURITY

## Puertos
- n8n de Seguros corre en: **http://localhost:5679**
- n8n de Cobranza corre en: http://localhost:5678 (independiente)

---

## 1. Levantar n8n con Docker

Desde la raíz del proyecto `CMR_AGENT_SEGURITY/`:
```bash
docker-compose up -d n8n
```

Accede en: **http://localhost:5679**

---

## 2. Crear Credencial de Supabase en n8n

Antes de importar los workflows debes crear la conexión a tu Supabase:

1. En n8n ve a: **Credentials → New → Supabase**
2. Configura:
   - **Host**: `https://ajzpcnyzwsawkpguwddb.supabase.co`
   - **Service Role Secret**: `eyJhbGci...` (la misma del `.env`)
3. Guarda y copia el **ID de la credencial**
4. Abre los archivos JSON de los workflows y reemplaza `REEMPLAZAR_CON_ID_CREDENCIAL_SUPABASE_SEGUROS` con ese ID

---

## 3. Importar los Workflows

Para cada archivo JSON en esta carpeta:

1. En n8n ve a: **Workflows → New → (icono de importar)**
2. Pega el contenido del archivo JSON con `Ctrl+V`
3. Guarda y activa el workflow

### Workflows disponibles:

| Archivo | Función |
|---|---|
| `workflow_policy_renewal.json` | Recibe batch de pólizas, itera, envía WhatsApp por Meta API, loguea en `seg_notifications_sent` |
| `workflow_delivery_callback.json` | Recibe callbacks de Meta (delivered/read/failed), actualiza `seg_notifications_sent` |

---

## 4. Configurar Variables en `workflow_policy_renewal.json`

En el nodo **"Enviar WhatsApp (Meta API)"** reemplaza:

| Placeholder | Valor real |
|---|---|
| `{{YOUR_PHONE_NUMBER_ID}}` | ID del teléfono en Meta Developers |
| `{{YOUR_META_ACCESS_TOKEN}}` | Token de acceso de Meta Cloud API |
| `{{YOUR_RENEWAL_TEMPLATE_NAME}}` | Nombre de la plantilla aprobada en Meta |

---

## 5. Configurar el Webhook de Meta para Callbacks

Meta requiere una URL pública HTTPS para enviar callbacks de entrega.
En desarrollo local usa **ngrok**:

```bash
ngrok http 5679
```

Copia la URL generada (ej: `https://abc123.ngrok-free.app`) y configúrala en:
- Meta Developers → WhatsApp → Configuration → Webhook URL:
  ```
  https://abc123.ngrok-free.app/webhook/meta-callback-seguros
  ```

---

## 6. Flujo completo

```
Backend (Cron 9AM)
  → BullMQ → renewalWorker
  → POST http://localhost:5679/webhook/policy-renewal
      { campaign_id, recipients: [...] }

n8n (workflow_policy_renewal)
  → Itera cada póliza del batch
  → Meta WhatsApp API → Envía mensaje
  → INSERT en seg_notifications_sent (sent/failed)

Meta WhatsApp API
  → Callback HTTPS → ngrok → localhost:5679/webhook/meta-callback-seguros

n8n (workflow_delivery_callback)
  → UPDATE seg_notifications_sent SET status = 'delivered'/'read'/'failed'
```
