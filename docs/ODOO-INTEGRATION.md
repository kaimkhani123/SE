# Odoo Integration — DeliveryPilot

## Overview

DeliveryPilot integrates with Odoo to synchronize project and task data for ERP implementation management. The integration uses an adapter-based architecture.

## Current Status

**Not implemented.** No existing Odoo integration code exists in the repository. This document defines the target specification.

## Supported Odoo Versions

- Target: Odoo 16+ (Community or Enterprise)
- API: XML-RPC (`/xmlrpc/2/`) or JSON-RPC (`/jsonrpc`)
- Verify actual Odoo instance version before implementation.

## Authentication

- **Method:** API key or username/password via XML-RPC `authenticate`.
- **Credentials:** Stored as environment variables on the backend.
- **Dedicated account:** Use a dedicated integration user with minimum necessary permissions.
- **Never** expose credentials in frontend code, logs, or documentation.

```
ODOO_URL=https://your-instance.odoo.com
ODOO_DB=your_database
ODOO_USER=integration_user
ODOO_API_KEY=your_api_key
```

## Data Mapping

### Projects

| Odoo Field | DeliveryPilot Field | Direction | Notes |
|-----------|-------------------|-----------|-------|
| `project.project.name` | `Project.name` | Odoo → DP | |
| `project.project.date_start` | `Project.startDate` | Odoo → DP | |
| `project.project.date` | `Project.endDate` | Odoo → DP | |
| `project.project.stage_id` | `Project.status` | Odoo → DP | Requires stage mapping |

### Tasks

| Odoo Field | DeliveryPilot Field | Direction | Notes |
|-----------|-------------------|-----------|-------|
| `project.task.name` | `Task.title` | Odoo → DP | |
| `project.task.user_ids` | `Task.assignee` | Odoo → DP | Requires user mapping |
| `project.task.date_deadline` | `Task.dueDate` | Odoo → DP | |
| `project.task.stage_id` | `Task.status` | Odoo → DP | Requires stage mapping |
| `project.task.priority` | `Task.priority` | Odoo → DP | |

### Users

| Odoo Field | DeliveryPilot Field | Notes |
|-----------|-------------------|-------|
| `res.users.name` | `User.name` | |
| `res.users.email` | `User.email` | Match by email |

## Synchronization Strategy

### Phase 1: Read-Only Sync

1. Fetch projects from Odoo → create/update in DeliveryPilot.
2. Fetch tasks from Odoo → create/update in DeliveryPilot.
3. Map Odoo users to DeliveryPilot users by email.
4. Map Odoo stages to DeliveryPilot statuses.
5. Record sync timestamp and results.

### Phase 2: Controlled Write-Back (Requires Approval)

1. Task status updates from DeliveryPilot → Odoo.
2. New task creation from DeliveryPilot → Odoo.
3. Every write operation requires PM approval.

## Duplicate Prevention

- Use Odoo record ID as the unique identifier (`odooId` field in DeliveryPilot).
- On sync: if `odooId` exists, update; otherwise, create.
- Never create duplicate records for the same Odoo entity.

## Error Handling

- Log all sync operations (success, failure, skipped) in `SyncLog` table.
- Retry transient failures (network timeout, rate limit) up to 3 times with exponential backoff.
- Do not retry on authentication failures — alert the PM.
- Surface sync errors in the Integration Settings page.

## Health Monitoring

- Track last successful sync timestamp.
- Track consecutive failure count.
- Show connection status (connected, disconnected, error) on Integration Settings page.
- Alert on sync failures exceeding threshold.

## Integration Settings Page

Display:
- Odoo connection status (connected / disconnected / error).
- Connected Odoo instance URL (not credentials).
- Last successful sync timestamp.
- Recent sync errors.
- Manual sync trigger button.
- Disconnect button.

## Permissions

- Only Admin and PM roles can configure Odoo integration.
- Sync data is visible based on project permissions.
- Write-back operations require PM approval regardless of role.

## Architecture

```
DeliveryPilot Backend
    └── Integration Service
        └── Odoo Adapter (implements IntegrationAdapter interface)
            ├── OdooAuth — connection and authentication
            ├── OdooProjectSync — project data synchronization
            ├── OdooTaskSync — task data synchronization
            ├── OdooUserMapper — user identity mapping
            └── OdooSyncLogger — operation logging
```
