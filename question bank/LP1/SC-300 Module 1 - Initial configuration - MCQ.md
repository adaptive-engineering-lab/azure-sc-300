# SC-300 — Module 1: Implement initial configuration of Microsoft Entra ID

- **Learning path:** [Implement an identity management solution using Microsoft Entra ID](https://learn.microsoft.com/en-us/training/paths/implement-identity-management-solution/)
- **Module:** [implement-initial-configuration-of-azure-active-directory](https://learn.microsoft.com/en-us/training/modules/implement-initial-configuration-of-azure-active-directory/)
- **Units covered:** company branding, roles, administrative units and delegation, role permissions, custom domains, tenant-wide settings
- **Format:** 20 questions, one correct answer each (A×5, B×5, C×5, D×5)
- **Note:** where the module is older than current Microsoft Learn articles, the current article is followed (see the end of the file). The SC-300 study guide was not available to check against.

## Questions

**Q1.** A marketing lead must change the logo and background on your sign-in page. You must grant the least privilege. Which role should you assign?

- A. Global Administrator
- B. Organizational Branding Administrator
- C. User Administrator
- D. Application Administrator

**Q2.** Your tenant has only Microsoft Entra ID Free and no Microsoft 365 or SharePoint subscriptions. You need to add custom sign-in branding. What do you need?

- A. Security defaults turned on in the tenant
- B. The Organizational Branding Administrator role
- C. A verified custom domain in the tenant
- D. A Microsoft Entra ID P1 licence

**Q3.** A designer sends you a 1920x1080 JPG of 900 KB to use as the sign-in background. What should you do?

- A. Compress the image to no more than 300 KB
- B. Convert it to a PNG and keep the same size
- C. Resize the image to 245x36 pixels
- D. Host the image at an external URL

**Q4.** You are a Global Administrator. You can't see an Azure subscription in your tenant and must grant a colleague access to it. What should you do first?

- A. Assign yourself the Privileged Role Administrator role
- B. Assign yourself Owner from Entra Roles & admins
- C. Turn on Access management for Azure resources
- D. Create a custom Entra role for the subscription

**Q5.** An administrator must update the tenant's global privacy contact and privacy statement URL. Which is the least privileged role?

- A. Billing Administrator
- B. Global Reader
- C. User Administrator
- D. Domain Name Administrator

**Q6.** You need to create a custom role that updates credentials on app registrations. Which role and licence are the minimum?

- A. Application Administrator and Entra ID P1
- B. Privileged Role Administrator and Entra ID P1
- C. Privileged Role Administrator and Entra ID Free
- D. User Administrator and Entra ID P2

**Q7.** Engineers must activate an admin role only when they need it. They must not hold it permanently. What should you use?

- A. An active assignment, with Entra ID P1
- B. An administrative unit assignment, with Entra ID P1
- C. A custom role assignment, with Entra ID P1
- D. An eligible assignment in PIM, with Entra ID P2

**Q8.** Regional support staff must reset passwords for non-administrators in the Research department only. What should you do?

- A. Put Research users in a security group and assign Helpdesk Administrator for the tenant
- B. Put Research users in a dynamic group and assign User Administrator for the tenant
- C. Put Research users in an administrative unit and assign Helpdesk Administrator for that unit
- D. Put Research users in an administrative unit and assign Helpdesk Administrator for the tenant

**Q9.** You add the Sales group to an administrative unit. A User Administrator scoped to that unit can't reset the members' passwords. Why?

- A. Scoped password resets need Entra ID P2
- B. The unit holds the group but not its members
- C. Password resets need Authentication Policy Administrator
- D. Administrative units can't contain groups

**Q10.** An administrative unit has assigned membership, 3 scoped administrators and 200 users. What is the minimum licensing for the unit?

- A. P1 for the 3 administrators and Free for the 200 users
- B. P1 for the 3 administrators and P1 for the 200 users
- C. P2 for the 3 administrators and Free for the 200 users
- D. Free for the 3 administrators and P1 for the 200 users

**Q11.** You assign a role over an administrative unit with `New-MgRoleManagementDirectoryRoleAssignment`. Which value should you pass to `-DirectoryScopeId`?

- A. `/`
- B. `/<unit-id>`
- C. `/groups/<unit-id>`
- D. `/administrativeUnits/<unit-id>`

**Q12.** Users must not register applications, except one developer. You must grant the least privilege. What should you do?

- A. Set *Users can register applications* to No and assign Application Administrator
- B. Set *Users can register applications* to Yes and assign Application Developer
- C. Set *Users can register applications* to No and assign Application Developer
- D. Set *Restrict access to the admin portal* to Yes and assign Application Developer

**Q13.** A team must manage all app registrations and enterprise apps, but not Application Proxy. Which role should you assign?

- A. Application Administrator
- B. Application Developer
- C. Cloud Application Administrator
- D. Hybrid Identity Administrator

**Q14.** Megan must manage sign-on settings and user assignments for the Salesforce app only. What should you do?

- A. Add Megan as an owner of the Salesforce enterprise app
- B. Assign Megan Cloud Application Administrator for the tenant
- C. Assign Megan Application Developer for the tenant
- D. Assign Megan Application Administrator for the tenant

**Q15.** You must block non-administrators from Azure management tools, including PowerShell. What should you do?

- A. Set *Restrict access to Microsoft Entra administration portal* to Yes
- B. Create a Conditional Access policy for Windows Azure Service Management API
- C. Set *Users can register applications* to No in user settings
- D. Set guest user access to the most restrictive option

**Q16.** An administrator must add and verify a new custom domain. Which is the least privileged role?

- A. Global Administrator
- B. Hybrid Identity Administrator
- C. User Administrator
- D. Domain Name Administrator

**Q17.** `contoso.com` is verified in your tenant. You need to add `europe.contoso.com` to the same tenant. What should you do?

- A. Add the subdomain, which is verified automatically
- B. Add the subdomain, then create a new TXT record
- C. Federate `contoso.com`, then add the subdomain
- D. Add the subdomain, then make it the primary domain

**Q18.** You are signed in as `admin@contoso.com` and can't delete `contoso.com`. It isn't primary, and no other objects use it. What should you do?

- A. Make `contoso.com` the primary domain first
- B. Remove the TXT record at the DNS registrar
- C. Sign in with an `onmicrosoft.com` admin account
- D. Assign your current account Global Administrator

**Q19.** Your company moves its headquarters abroad. You need to change the tenant's Country or region. What is true?

- A. A Billing Administrator can edit it in Properties
- B. It can be changed only with Microsoft Graph PowerShell
- C. It updates when you change the primary domain
- D. It can't be changed after the tenant is created

**Q20.** Security defaults are on. You have Entra ID P1. Meeting room devices need device code flow, which must stay blocked for everyone else. What should you do?

- A. Add the devices to an exclusion list in security defaults
- B. Turn off security defaults and use Conditional Access
- C. Keep security defaults on and add a Conditional Access policy
- D. Keep security defaults on and turn off per-user MFA

## Answer key

**Q1: B.** It is the minimum role for company branding.
- A: far more privilege than needed. C: manages users and groups. D: manages applications.
- Source: [Configure your company branding](https://learn.microsoft.com/entra/fundamentals/how-to-customize-branding)

**Q2: D.** Branding needs Entra ID P1 or P2, Microsoft 365 Business Standard or SharePoint Plan 1.
- A, C: neither provides the licence. B: a role grants permission, not a licence.
- Source: [Configure your company branding](https://learn.microsoft.com/entra/fundamentals/how-to-customize-branding)

**Q3: A.** The background image limit is 300 KB at 1920x1080.
- B: the file would still be too large. C: that is the banner logo size. D: an upload is required; external URLs aren't supported for the sign-in experience.
- Source: [Configure your company branding](https://learn.microsoft.com/entra/fundamentals/how-to-customize-branding)

**Q4: C.** It grants you User Access Administrator at root scope. Remove it when you have finished.
- A: manages Entra roles, not Azure access. B: Owner is an Azure role and isn't assigned there. D: Entra roles don't grant access to subscriptions.
- Source: [Elevate access to manage all Azure subscriptions and management groups](https://learn.microsoft.com/azure/role-based-access-control/elevate-access-global-admin)

**Q5: A.** Billing Administrator is the listed least privileged role, despite its name.
- B: read-only. C: manages users and groups. D: manages domains.
- Source: [Least privileged roles by task](https://learn.microsoft.com/entra/identity/role-based-access-control/delegate-by-task)

**Q6: B.** Custom roles need P1 or P2, and Privileged Role Administrator creates them.
- A: manages apps but can't create roles. C: Free doesn't include custom roles. D: wrong role, and P2 isn't required.
- Source: [Create a custom role](https://learn.microsoft.com/entra/identity/role-based-access-control/custom-create)

**Q7: D.** PIM eligibility gives just-in-time activation and needs P2 here.
- A: the role stays active. B: limits scope, not time. C: limits permissions, not time.
- Source: [Assign Microsoft Entra roles](https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal)

**Q8: C.** The administrative unit limits the role to its member users.
- A, B: a tenant-wide role covers every department, and a group doesn't limit scope. D: the unit has no effect on a tenant-wide assignment.
- Licence: P1 for each scoped administrator.
- Source: [Administrative units](https://learn.microsoft.com/entra/identity/role-based-access-control/administrative-units)

**Q9: B.** Group members must be added to the unit directly.
- A: P1 is enough. C: that role manages authentication method policy. D: units can contain users, groups and devices.
- Source: [Administrative units](https://learn.microsoft.com/entra/identity/role-based-access-control/administrative-units)

**Q10: A.** Scoped administrators need P1; assigned members need only Free.
- B: members would need P1 only with dynamic membership. C: P2 isn't required. D: the requirement is reversed.
- Source: [Administrative units](https://learn.microsoft.com/entra/identity/role-based-access-control/administrative-units)

**Q11: D.** This scopes the role to the unit's members.
- A: the whole tenant. B: the unit object itself, not its members. C: not the administrative unit scope format.
- Source: [Assign Microsoft Entra roles](https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal)

**Q12: C.** Turning the default off and granting Application Developer restores it for one person.
- A: too much privilege. B: everyone can still register apps. D: the portal setting doesn't stop registration.
- Source: [Default user permissions](https://learn.microsoft.com/entra/fundamentals/users-default-permissions)

**Q13: C.** It matches Application Administrator without Application Proxy.
- A: includes Application Proxy. B: only creates registrations. D: manages hybrid identity.
- Source: [Configure delegation by using administrative units](https://learn.microsoft.com/en-us/training/modules/implement-initial-configuration-of-azure-active-directory/5-configure-delegation-administrative-units)

**Q14: A.** Ownership is limited to that one app.
- B, D: cover every app in the tenant. C: doesn't manage an existing app you don't own.
- Source: [Default user permissions](https://learn.microsoft.com/entra/fundamentals/users-default-permissions)

**Q15: B.** Conditional Access enforces the block across Azure management endpoints (needs P1).
- A: only adds friction and doesn't block PowerShell. C: controls app registration. D: affects guests' directory permissions.
- Source: [Default user permissions](https://learn.microsoft.com/entra/fundamentals/users-default-permissions)

**Q16: D.** It is the least privileged role for managing domains.
- A: too much privilege. B: manages hybrid identity. C: manages users and groups.
- Source: [Manage custom domain names](https://learn.microsoft.com/en-us/entra/identity/users/domains-manage)

**Q17: A.** A subdomain of a verified root in the same tenant is verified automatically.
- B: a TXT record is needed when a different tenant verifies the subdomain. C: federation isn't needed. D: primary status is unrelated.
- Source: [Manage custom domain names](https://learn.microsoft.com/en-us/entra/identity/users/domains-manage)

**Q18: C.** Your own sign-in name references the domain you are deleting.
- A: a primary domain can't be deleted. B: doesn't remove the reference. D: a role doesn't change your user name.
- Source: [Manage custom domain names](https://learn.microsoft.com/en-us/entra/identity/users/domains-manage)

**Q19: D.** Country or region is fixed at tenant creation.
- A, B: no role or tool changes it. C: domains don't affect it.
- Source: [Exercise - setting tenant-wide properties](https://learn.microsoft.com/en-us/training/modules/implement-initial-configuration-of-azure-active-directory/9-exercise-set-tenant-wide-properties)

**Q20: B.** Security defaults can't be customised; Conditional Access allows targeted exceptions.
- A: there is no exclusion list. C: Conditional Access replaces security defaults, which must be turned off. D: per-user MFA doesn't control device code flow.
- After turning defaults off, enable replacement policies straight away.
- Source: [Security defaults](https://learn.microsoft.com/en-us/entra/fundamentals/security-defaults)

## Where the module is out of date

| Topic | Module says | Current article says |
|---|---|---|
| Who manages domains | Only a Global Administrator | Domain Name Administrator is enough |
| Managed domain limit | 900 | 5,000 ([Manage custom domain names](https://learn.microsoft.com/en-us/entra/identity/users/domains-manage)) |
| Admin portal restriction | Restricts all non-administrator access to data in the portal | Not a security measure ([Default user permissions](https://learn.microsoft.com/entra/fundamentals/users-default-permissions)) |
| Roles scoped to administrative units | Lists five | Lists more, including Groups Administrator ([Assign roles](https://learn.microsoft.com/entra/identity/role-based-access-control/manage-roles-portal)) |
