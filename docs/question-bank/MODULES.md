# SC-300 question bank — module checklist

Authoring plan for the SC-300 study bank. We build questions **per module**,
~**20 per module**, mixing single-answer **MCQ** and **multi-select** items
(scenario-styled, since SC-300 is scenario-heavy). Drag-and-drop is deferred.

Each item is tagged so the app groups it correctly:

- `topic` = the module title (exactly as below)
- `domain` = the skill area slug
- `tags`: `module:<slug>`, `path:<path-id>`, `primary-path:<path-id>`,
  `order:<n>` (consecutive across the whole bank — drives module ordering and
  the path-section headers), and `level-<difficulty>`

Question types both use `type: "mcq"`; a **multi-select** item is just an MCQ
whose `correct` is an array of 2+ letters (set-equality grading).

**Exam format note:** Microsoft does not publish a fixed question count for
SC-300; the study guide confirms only the **pass score of 700/1000**. The
"~20 per module" target is ours.

Legend: `[ ]` not started · `[~]` in progress · `[x]` done (count authored)

---

## Path: Implement an identity management solution  (`idmgmt`) → `user-identities`

| ✓ | order | Module (`topic`) | module slug | target | done |
|---|---|---|---|---|---|
| [ ] | 1 | Implement initial configuration of Microsoft Entra ID | `implement-initial-configuration-of-azure-active-directory` | 20 | 0 |
| [ ] | 2 | Create, configure, and manage identities | `create-configure-manage-identities` | 20 | 0 |
| [ ] | 3 | Implement and manage external identities | `implement-manage-external-identities` | 20 | 0 |
| [ ] | 4 | Implement and manage hybrid identity | `implement-manage-hybrid-identity` | 20 | 0 |

## Path: Implement an authentication and access management solution  (`authaccess`) → `authentication-access`

| ✓ | order | Module (`topic`) | module slug | target | done |
|---|---|---|---|---|---|
| [ ] | 5 | Secure Microsoft Entra users with multifactor authentication | `secure-aad-users-with-mfa` | 20 | 0 |
| [ ] | 6 | Manage user authentication | `manage-user-authentication` | 20 | 0 |
| [ ] | 7 | Plan, implement, and administer Conditional Access | `plan-implement-administer-conditional-access` | 20 | 0 |
| [ ] | 8 | Manage Microsoft Entra Identity Protection | `manage-azure-active-directory-identity-protection` | 20 | 0 |
| [ ] | 9 | Implement access management for Azure resources | `implement-access-management-for-azure-resources` | 20 | 0 |
| [ ] | 10 | Deploy and configure Microsoft Entra Global Secure Access | `deploy-configure-microsoft-entra-global-secure-access` | 20 | 0 |

## Path: Implement access management for apps  (`appaccess`) → `workload-identities`

| ✓ | order | Module (`topic`) | module slug | target | done |
|---|---|---|---|---|---|
| [ ] | 11 | Plan and design the integration of enterprise apps for SSO | `plan-design-integration-of-enterprise-apps-for-sso` | 20 | 0 |
| [ ] | 12 | Implement and monitor the integration of enterprise apps for SSO | `implement-monitor-integration-of-enterprise-apps-for-sso` | 20 | 0 |
| [ ] | 13 | Implement app registration | `implement-app-registration` | 20 | 0 |
| [ ] | 14 | Register apps using Microsoft Entra ID | `register-apps-use-microsoft-entra-id` | 20 | 0 |

## Path: Plan and implement an identity governance strategy  (`governance`) → `identity-governance`

| ✓ | order | Module (`topic`) | module slug | target | done |
|---|---|---|---|---|---|
| [ ] | 15 | Plan and implement entitlement management | `plan-implement-entitlement-management` | 20 | 0 |
| [ ] | 16 | Plan, implement, and manage access review | `plan-implement-manage-access-review` | 20 | 0 |
| [ ] | 17 | Plan and implement privileged access | `plan-implement-privileged-access` | 20 | 0 |
| [ ] | 18 | Monitor and maintain Microsoft Entra ID | `monitor-maintain-azure-active-directory` | 20 | 0 |

---

**Totals:** 18 modules · target ~360 items · **0 authored**. All four domains
empty — authoring the question bank is the main remaining task.

Module titles and slugs are taken from the SC-300-aligned learning paths on
Microsoft Learn. Verify each module's units with the Learn MCP before authoring
its batch, since Microsoft updates module content periodically.
