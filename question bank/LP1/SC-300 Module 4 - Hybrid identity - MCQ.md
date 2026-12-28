# SC-300 — Module 4: Implement and manage hybrid identity

- Learning path: [Implement an identity management solution using Microsoft Entra ID](https://learn.microsoft.com/en-us/training/paths/implement-identity-management-solution/)
- Module: implement-manage-hybrid-identity
- Units covered: Microsoft Entra Connect and Cloud Sync, password hash synchronization, pass-through authentication, seamless SSO, federation, synchronization errors, Connect Health
- Format: 20 questions, one correct answer each; answer key split A×5, B×5, C×5, D×5
- Note: answers follow current Microsoft Learn articles (checked 28 December 2026). The SC-300 study guide was not available in the project.

## Questions

**Q1.** A company wants hybrid sign-in with the least on-premises infrastructure to deploy and maintain. It has no special sign-in requirements. Which method should you use?

- A. Pass-through authentication
- B. Federation with AD FS
- C. Password hash synchronization
- D. Federation with PingFederate

**Q2.** Policy requires that disabled, locked-out and out-of-hours accounts are refused at the moment of sign-in. You want cloud authentication without a federation farm. Which method should you use?

- A. Pass-through authentication
- B. Password hash synchronization
- C. Seamless single sign-on
- D. Federation with AD FS

**Q3.** You use federation, and ID Protection must report users with leaked credentials. You have Microsoft Entra ID P2. What should you also enable?

- A. Seamless single sign-on
- B. Pass-through authentication
- C. Device writeback
- D. Password hash synchronization

**Q4.** You use pass-through authentication with password hash synchronization as a backup. All on-premises agents fail. What must happen for users to sign in with the synced hashes?

- A. Microsoft Entra ID switches to the hashes automatically
- B. You change the sign-in method with Microsoft Entra Connect
- C. The scheduler runs a full sync and switches the method
- D. Seamless SSO takes over password validation

**Q5.** You need pass-through authentication in production to stay available when one server is under maintenance and another fails. What is the recommended minimum number of agents?

- A. Two
- B. Three
- C. Five
- D. Forty

**Q6.** Where should you place additional pass-through authentication agents?

- A. On servers in the perimeter network that accept inbound connections
- B. On Windows Server Core servers close to the domain controllers
- C. On Azure App Service instances in the region nearest your users
- D. On internal servers with domain controller and outbound internet access

**Q7.** Users on domain-joined PCs inside the network should not be prompted for a password. You use password hash synchronization, and the devices cannot be Entra joined or hybrid joined. What should you do?

- A. Enable Seamless SSO and add its URL to the intranet zone by Group Policy
- B. Enable Seamless SSO and add its URL to the trusted sites zone
- C. Deploy AD FS and publish it through Web Application Proxy
- D. Install extra pass-through agents on each user's subnet

**Q8.** Seamless SSO is enabled. You need to follow Microsoft's guidance for the AZUREADSSOACC computer account. What should you do?

- A. Enable Kerberos delegation on it for the sync server
- B. Delete it after the first successful sign-in
- C. Roll over its Kerberos decryption key at least every 30 days
- D. Let help desk staff manage it

**Q9.** You will install Microsoft Entra Connect using express settings. Which on-premises account do you need?

- A. An Enterprise Administrator account
- B. A Domain Users account
- C. A Schema Administrator account
- D. A local administrator on a domain controller

**Q10.** You must sync a newly acquired company's forest that has no network connection to your own forest, into your existing tenant. Which should you use?

- A. Microsoft Entra Connect Sync on your existing server
- B. A second Connect Sync server in staging mode
- C. Microsoft Entra Cloud Sync
- D. Microsoft Entra Domain Services

**Q11.** You want a standby Connect Sync server that keeps an up-to-date copy of identity data but writes nothing until you promote it. What should you configure?

- A. A second active sync server
- B. Staging mode
- C. A disabled scheduler
- D. Selective password hash synchronization

**Q12.** Your on-premises UPN suffix is contoso.local. Users must sign in to Microsoft Entra ID with their email addresses at contoso.com. What should you do before syncing?

- A. Verify contoso.local as a custom domain and run express setup
- B. Run express setup and let it map the suffix for you
- C. Change the sourceAnchor attribute to mail
- D. Verify contoso.com and use the mail attribute as the sign-in ID

**Q13.** You disabled several accounts in Active Directory and need the change in Microsoft Entra ID now, using Connect Sync. Which command should you run?

- A. `Start-ADSyncSyncCycle -PolicyType Initial`
- B. `Set-ADSyncScheduler -SyncCycleEnabled $true`
- C. `Get-ADSyncScheduler`
- D. `Start-ADSyncSyncCycle -PolicyType Delta`

**Q14.** A new on-premises user has the same proxy address as an already synced user, and provisioning fails with a different immutableId. Which error is this?

- A. ObjectTypeMismatch
- B. InvalidSoftMatch
- C. IdentityDataValidationFailed
- D. LargeObject

**Q15.** An on-premises user cannot soft match a cloud user with the same UPN because the cloud user holds an admin role. What should you do first?

- A. Run a full synchronization cycle
- B. Change the sourceAnchor attribute for all users
- C. Remove the admin roles from the cloud account
- D. Disable the sync scheduler

**Q16.** An operator must view Microsoft Entra Connect Health alerts but must not change settings. You need least privilege. Which role should you assign in Connect Health?

- A. Reader
- B. Contributor
- C. Owner
- D. User Access Administrator

**Q17.** An administrator must use the Connect Health diagnose feature to fix a duplicated attribute error. Which is the least privileged Connect Health role that is sufficient?

- A. Reader
- B. Owner
- C. Monitoring Reader
- D. Contributor

**Q18.** You want Connect Health to monitor your AD FS environment. Which two things are required?

- A. Entra ID P1 or P2, and the agent on each AD FS and proxy server
- B. Entra ID Free, and the agent on the Connect Sync server
- C. Entra ID P2 only, and no agent on any server
- D. Entra ID Governance, and the agent on a domain controller

**Q19.** Users must sign in with DOMAIN\username rather than a UPN. Which method meets this requirement?

- A. Password hash synchronization
- B. Federation with AD FS
- C. Pass-through authentication
- D. Password hash synchronization with Seamless SSO

**Q20.** An administrator will configure AD FS federation through Microsoft Entra Connect. Without using Global Administrator, which Microsoft Entra roles are needed?

- A. Hybrid Identity Administrator only
- B. Domain Name Administrator only
- C. Hybrid Identity Administrator and Domain Name Administrator
- D. Application Administrator and User Administrator

## Answer key

**Q1: C.** It needs no extra on-premises servers beyond the sync tool.

- A: It needs agents on on-premises servers.
- B: It needs a server farm and proxies.
- D: It needs a separate federation server.
- Source: [Choose the right authentication method for hybrid identity](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/choose-ad-authn)

**Q2: A.** Agents validate each sign-in against Active Directory, so on-premises account policy applies immediately.

- B: Account state changes are not enforced immediately, and sign-in hours are not applied.
- C: It improves the sign-in experience and is not an authentication method on its own.
- D: It can enforce these, but it needs the farm the requirement rules out.
- Source: [Choose the right authentication method for hybrid identity](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/choose-ad-authn)

**Q3: D.** The leaked credentials report needs password hashes, whichever sign-in method is primary.

- A: It does not send password hashes, and does not apply to AD FS.
- B: Passwords stay on-premises, so there is nothing to compare.
- C: It supports device-based access for AD FS applications.
- Source: [Choose the right authentication method for hybrid identity](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/choose-ad-authn)

**Q4: B.** Failover is manual.

- A: There is no automatic failover.
- C: A sync cycle does not change the sign-in method.
- D: Seamless SSO does not replace the authentication method.
- Source: [Choose the right authentication method for hybrid identity](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/choose-ad-authn)

**Q5: B.** With three, one can be in maintenance and one can fail.

- A: One maintenance window plus one failure would leave none.
- C: More than the recommended minimum.
- D: This is the maximum per tenant, not the minimum.
- Source: [Pass-through authentication: Quickstart](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-pta-quick-start)

**Q6: D.** Agents need to reach domain controllers and make outbound connections.

- A: Perimeter deployment is not supported, and no inbound ports are needed.
- B: Server Core is not supported for the agent.
- C: The agent runs on your Windows servers with access to Active Directory.
- Source: [Pass-through authentication: Quickstart](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-pta-quick-start)

**Q7: A.** Browsers send the Kerberos ticket only to URLs in the intranet zone.

- B: The documented rollout uses the intranet zone.
- C: This adds a federation farm, which is unnecessary.
- D: Agents validate passwords and do not provide silent sign-on.
- Source: [Seamless single sign-on: Quickstart](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sso-quick-start)

**Q8: C.** A leaked key could be used to impersonate synced users.

- A: Delegation should be disabled.
- B: Seamless SSO depends on the account.
- D: Only Domain Administrators should manage it.
- Source: [Seamless single sign-on: Quickstart](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sso-quick-start)

**Q9: A.** Express settings require it.

- B: It lacks the rights to configure the forest.
- C: This is not the documented requirement.
- D: This is not the documented requirement.
- Source: [Prerequisites for Microsoft Entra Connect](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-install-prerequisites)

**Q10: C.** It supports disconnected forests with lightweight agents and cloud-held configuration.

- A: It needs connectivity to all configured forests.
- B: A staging server does not export changes.
- D: It provides managed domain services, not forest synchronisation.
- Source: [What is Microsoft Entra Cloud Sync?](https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/what-is-cloud-sync)

**Q11: B.** It imports and synchronises but does not export.

- A: Only one server should actively export to a tenant.
- C: The standby copy would go stale.
- D: This limits which passwords sync.
- Source: [Plan, design, and implement Microsoft Entra Connect](https://learn.microsoft.com/en-us/training/modules/implement-manage-hybrid-identity/2-plan-design-implement-azure-active-directory-connect)

**Q12: D.** A non-routable suffix cannot be verified, so choose a routable attribute as alternate sign-in ID.

- A: A non-routable domain cannot be verified.
- B: Express setup uses userPrincipalName, giving onmicrosoft.com names.
- C: sourceAnchor must be immutable and does not set the sign-in name.
- Source: [Plan, design, and implement Microsoft Entra Connect](https://learn.microsoft.com/en-us/training/modules/implement-manage-hybrid-identity/2-plan-design-implement-azure-active-directory-connect)

**Q13: D.** It runs an immediate cycle for changes only.

- A: This runs a slow full cycle that is not needed.
- B: This enables the scheduler without starting a cycle.
- C: This only shows the settings.
- Source: [Microsoft Entra Connect Sync: Scheduler](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler)

**Q14: B.** Soft match finds an object that is already tied to another on-premises object.

- A: This arises when the conflicting objects are of different types.
- C: This concerns invalid characters or format.
- D: This concerns attributes that exceed limits.
- Source: [Troubleshoot synchronization errors](https://learn.microsoft.com/en-us/training/modules/implement-manage-hybrid-identity/7-trouble-shoot-synchronization-errors)

**Q15: C.** Soft match is blocked for accounts with admin roles; restore them after matching.

- A: The role would still block the match.
- B: This would break matching for synced objects.
- D: This stops syncing and resolves nothing.
- Source: [Troubleshoot synchronization errors](https://learn.microsoft.com/en-us/training/modules/implement-manage-hybrid-identity/7-trouble-shoot-synchronization-errors)

**Q16: A.** Readers can view all information only.

- B: Contributors can also change settings.
- C: Owners can also manage access.
- D: It has no effect on Connect Health access.
- Source: [Manage Microsoft Entra Health](https://learn.microsoft.com/en-us/training/modules/implement-manage-hybrid-identity/9-manage-azure-active-directory-connect-health)

**Q17: D.** The feature requires Contributor permission.

- A: Readers can only view.
- B: It works but also grants access management.
- C: It is not one of the Connect Health roles.
- Source: [Manage Microsoft Entra Health](https://learn.microsoft.com/en-us/training/modules/implement-manage-hybrid-identity/9-manage-azure-active-directory-connect-health)

**Q18: A.** The feature needs premium licensing and agents on the servers being monitored.

- B: Health needs P1 or P2, and the sync server is not the AD FS farm.
- C: Agents are required, and P1 is enough.
- D: Governance licensing is not the requirement, and AD FS needs its own agents.
- Source: [Install the Microsoft Entra Connect Health agents](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-health-agent-install)

**Q19: B.** sAMAccountName sign-in needs federation.

- A: It supports UPN or alternate login ID.
- C: It does not support sAMAccountName sign-in.
- D: Seamless SSO adds silent sign-on, not sAMAccountName entry.
- Source: [Choose the right authentication method for hybrid identity](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/choose-ad-authn)

**Q20: C.** Federation settings need permissions that the domain name role provides.

- A: It lacks some federation permissions.
- B: It cannot configure Connect.
- D: Neither covers hybrid configuration.
- Source: [Prerequisites for Microsoft Entra Connect](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-install-prerequisites)

## Where the module differs from current articles

| Module says or omits | Current article says |
|---|---|
| Connect Health setup needs a Global Administrator | Hybrid Identity Administrator also works (Azure public cloud) |
| No upgrade deadline is mentioned | Connect Sync must be on 2.6.84.0 or later with application-based authentication by 7 April 2027 ([Prerequisites for Microsoft Entra Connect](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-install-prerequisites)) |
| Cloud sync is presented as usable alongside Connect Sync | Microsoft describes Cloud Sync as the replacement for Connect Sync ([What is Microsoft Entra Connect?](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/whatis-azure-ad-connect)) |
