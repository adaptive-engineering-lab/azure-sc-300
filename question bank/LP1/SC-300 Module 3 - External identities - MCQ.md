# SC-300 — Module 3: Implement and manage external identities

- Learning path: [Implement an identity management solution using Microsoft Entra ID](https://learn.microsoft.com/en-us/training/paths/implement-identity-management-solution/)
- Module: implement-manage-external-identities
- Units covered: guest access and B2B, external collaboration, invitations (single and bulk), external user accounts, Microsoft 365 guests, dynamic groups, Verified ID, identity providers, cross-tenant access
- Format: 20 questions, one correct answer each; answer key split A×5, B×5, C×5, D×5
- Note: answers follow current Microsoft Learn articles (checked 28 December 2026). The SC-300 study guide was not available in the project.

## Questions

**Q1.** Your tenant allows only users in specific admin roles to invite guests. A project lead must be able to invite partners. You need to follow least privilege. Which role should you assign?

- A. User Administrator
- B. Guest Inviter
- C. External Identity Provider Administrator
- D. Global Administrator

**Q2.** Guests in your tenant are inviting other external people. Employees without admin roles must still be able to invite. Which guest invite setting should you choose?

- A. Anyone in the organization can invite, including guests and non-admins
- B. Only users assigned to specific admin roles can invite
- C. No one in the organization can invite, including admins
- D. Member users and users assigned to specific admin roles can invite

**Q3.** A security review requires that guests can see only their own profile, and no groups or group memberships. What should you configure?

- A. Guest user access: restricted to their own directory objects
- B. Guest user access: limited access to directory objects
- C. Guest user access: same access as members
- D. Guest invite settings: only specific admin roles can invite

**Q4.** Your organisation works with many partners but must not send invitations to gmail.com or outlook.com addresses. You want the least upkeep. What should you configure?

- A. An allow list under collaboration restrictions
- B. An outbound block in cross-tenant access settings
- C. A deny list under collaboration restrictions
- D. A sign-up user flow without those providers

**Q5.** A guest from fabrikam.com redeemed an invitation last month. Another has an invitation still pending. You now add fabrikam.com to the deny list. What happens?

- A. Both guests are blocked from signing in
- B. Both guests can still sign in and redeem
- C. The redeemed guest is unaffected, and the pending redemption fails
- D. The redeemed guest is deleted, and the pending invitation remains

**Q6.** You plan to bulk invite 200 partner users with the CSV template. Which two values are required for each row?

- A. Email address to invite and redirection URL
- B. Display name and user principal name
- C. Email address to invite and customised message
- D. Redirection URL and first name

**Q7.** After a bulk invite, you need to list every guest account with Microsoft Graph PowerShell. Which command should you run?

- A. `Get-MgUser -Filter "creationType eq 'Guest'"`
- B. `Get-MgGroup -Filter "userType eq 'Guest'"`
- C. `Get-MgDirectoryRole -Filter "displayName eq 'Guest'"`
- D. `Get-MgUser -Filter "userType eq 'Guest'"`

**Q8.** You invite a consultant who has no Microsoft Entra account and no Microsoft account. You have no federation for their domain, and default external settings apply. How will they authenticate?

- A. With a new password created in your tenant
- B. With an email one-time passcode
- C. With an unmanaged Microsoft Entra account
- D. With a SAML token issued by your tenant

**Q9.** You turned off email one-time passcode. Guests who previously signed in that way can no longer sign in, and the feature must stay off. What should you do?

- A. Reset each affected guest's redemption status
- B. Reset each affected guest's password
- C. Revoke each affected guest's sessions
- D. Change each affected guest's UserType to Member

**Q10.** An administrator must add a partner's SAML identity provider to your tenant. You need to follow least privilege. Which role should you assign?

- A. Guest Inviter
- B. User Administrator
- C. Global Administrator
- D. External Identity Provider Administrator

**Q11.** You configure SAML federation for fabrikam.com. The partner's passive authentication URL is on a different domain, sts.example.net. What must happen for federation to work?

- A. Contoso verifies fabrikam.com as a custom domain
- B. Fabrikam creates a Microsoft Entra tenant for the domain
- C. Fabrikam adds a DNS TXT record naming the authentication URL
- D. Contoso adds sts.example.net to the collaboration allow list

**Q12.** Customers must be able to use their Facebook accounts to access an app in your workforce tenant. What should you set up?

- A. Bulk invitations to the customers' Facebook emails
- B. A self-service sign-up user flow with Facebook
- C. SAML federation with Facebook's sign-in domain
- D. A cross-tenant access entry for Facebook

**Q13.** Guests from Fabrikam, a Microsoft Entra organisation, complete MFA at home and are then prompted again in your tenant. Only Fabrikam's MFA should be accepted. What should you configure?

- A. Inbound trust settings in the default settings
- B. Outbound access settings for Fabrikam
- C. A Conditional Access exclusion for guest users
- D. Inbound trust settings for Fabrikam

**Q14.** Your users must be blocked from accessing resources in one particular external Microsoft Entra organisation. Other collaboration must continue. What should you change?

- A. Outbound access settings for that organisation
- B. Inbound access settings for that organisation
- C. Default outbound access settings
- D. A deny list under collaboration restrictions

**Q15.** Users at Contoso and Litware need to work in Teams shared channels without guest accounts. What is required?

- A. Contoso invites the Litware users as B2B guests
- B. Both organisations enable B2B direct connect for each other
- C. Only the channel owner's organisation enables inbound access
- D. Both organisations set up SAML federation with each other

**Q16.** Contoso adds users to Fabrikam's tenant through B2B collaboration. Contoso users must not see the consent prompt. Where must automatic redemption be selected?

- A. Fabrikam inbound only
- B. Contoso outbound only
- C. Contoso outbound and Fabrikam inbound
- D. Contoso inbound and Fabrikam outbound

**Q17.** A security engineer must change cross-tenant access settings. You need to use the least privileged suitable built-in role. Which role should you assign?

- A. Security Administrator
- B. Global Administrator
- C. Guest Inviter
- D. Security Reader

**Q18.** Users from a sister company in your wider group are B2B collaboration users. They must be treated as internal staff by policies that depend on user type. What should you do?

- A. Delete them and create internal accounts
- B. Change their UserType to Member
- C. Assign them the Directory Readers role
- D. Reset their redemption status

**Q19.** A dynamic security group must contain all guest users. Which membership rule should you use? Assume the required Microsoft Entra ID P1 licensing is in place.

- A. `(user.objectId -ne null)`
- B. `(user.userType -ne "Guest")`
- C. `(user.userPrincipalName -contains "Guest")`
- D. `(user.userType -eq "Guest")`

**Q20.** You need to set up Verified ID quickly without deploying Azure Key Vault. Your tenant has a registered custom domain. What should you do?

- A. Run Advanced setup as an Authentication Policy Administrator
- B. Run Quick setup as a Guest Inviter
- C. Run Quick setup as an Authentication Policy Administrator
- D. Add Verified ID as a SAML identity provider

## Answer key

**Q1: B.** It grants the ability to invite guests without a broader administrator role.

- A: It can invite, but it also manages users and groups.
- C: It manages identity providers and related external settings, which is more than inviting.
- D: It is highly privileged and far exceeds the need.
- Source: [Configure external collaboration settings for B2B](https://learn.microsoft.com/en-us/entra/external-id/external-collaboration-settings-configure)

**Q2: D.** Members keep the ability to invite, and ordinary guests lose it.

- A: This is the default and lets guests carry on inviting.
- B: This also stops ordinary employees.
- C: This stops all invitations.
- Source: [Configure external collaboration settings for B2B](https://learn.microsoft.com/en-us/entra/external-id/external-collaboration-settings-configure)

**Q3: A.** This is the most restrictive guest permission level.

- B: This is the default, and guests can still see membership of non-hidden groups.
- C: This is the most permissive level.
- D: This controls who invites, not what guests can see.
- Source: [Configure external collaboration settings for B2B](https://learn.microsoft.com/en-us/entra/external-id/external-collaboration-settings-configure)

**Q4: C.** It blocks the named domains and leaves every other domain open.

- A: You would have to add and maintain every partner domain.
- B: Outbound settings govern your users reaching other Microsoft Entra organisations.
- D: A user flow controls self-service sign-up, not which addresses can be invited.
- Source: [Allow or block B2B collaboration with organizations](https://learn.microsoft.com/en-us/entra/external-id/allow-deny-list)

**Q5: C.** The list does not apply to users who already redeemed, but it stops a pending redemption.

- A: Redeemed users are not affected by the list.
- B: A pending invitation for a blocked domain fails at redemption.
- D: The list does not delete user objects.
- Source: [Allow or block B2B collaboration with organizations](https://learn.microsoft.com/en-us/entra/external-id/allow-deny-list)

**Q6: A.** These are the two required columns.

- B: The UPN is generated for guests, and these are not the required pair.
- C: The message is optional.
- D: Without an email address there is nobody to invite.
- Source: [Tutorial: Bulk invite B2B collaboration users](https://learn.microsoft.com/en-us/entra/external-id/tutorial-bulk-invite)

**Q7: D.** It filters users on the property that marks them as guests.

- A: Guests are identified by userType, not creationType.
- B: This queries groups, not users.
- C: Guest is a user type, not a directory role.
- Source: [Tutorial: Bulk invite B2B collaboration users](https://learn.microsoft.com/en-us/entra/external-id/tutorial-bulk-invite)

**Q8: B.** It is on by default and is the fallback when no other method applies.

- A: Guests are not given a password in your tenant.
- C: Unmanaged accounts can no longer be used for redemption.
- D: SAML federation relies on the partner's identity provider, and none is configured.
- Source: [Email one-time passcode authentication for B2B guest users](https://learn.microsoft.com/en-us/entra/external-id/one-time-passcode)

**Q9: A.** They can then redeem again with another method, and keep the same user object.

- B: Guest credentials are not held as passwords in your tenant.
- C: This forces a new sign-in but keeps the same authentication method.
- D: UserType does not decide how a user authenticates.
- Source: [Email one-time passcode authentication for B2B guest users](https://learn.microsoft.com/en-us/entra/external-id/one-time-passcode)

**Q10: D.** It is the documented minimum role for configuring SAML/WS-Fed federation.

- A: It only allows invitations.
- B: It manages users and groups, not identity providers.
- C: It works but is far more privileged than needed.
- Source: [Add federation with SAML/WS-Fed identity providers](https://learn.microsoft.com/en-us/entra/external-id/direct-federation)

**Q11: C.** A TXT record is required when the URL does not match the target domain.

- A: You cannot claim the partner's domain, and federation does not require it.
- B: The point of this federation is to use their existing provider.
- D: The allow list controls invitations, not federation trust.
- Source: [Add federation with SAML/WS-Fed identity providers](https://learn.microsoft.com/en-us/entra/external-id/direct-federation)

**Q12: B.** Facebook works only through self-service sign-up, not invitation redemption.

- A: Invitations cannot be redeemed with a Facebook account.
- C: Facebook is added as a social provider with an app ID and secret.
- D: Cross-tenant access applies only to Microsoft Entra organisations.
- Source: [Configure identity providers](https://learn.microsoft.com/en-us/training/modules/implement-manage-external-identities/13-configure-identity-providers)

**Q13: D.** Trusting MFA for that organisation stops the second prompt. It needs Microsoft Entra ID P1.

- A: This would trust MFA from every external organisation.
- B: These control your users reaching Fabrikam.
- C: This removes the MFA requirement for all guests.
- Source: [Overview: Cross-tenant access](https://learn.microsoft.com/en-us/entra/external-id/cross-tenant-access-overview)

**Q14: A.** Outbound settings govern your users' access, and organisational settings override the default.

- B: This controls their users reaching your resources.
- C: This would affect every organisation without custom settings.
- D: This stops your invitations to their domain, not your users accessing them.
- Source: [Overview: Cross-tenant access](https://learn.microsoft.com/en-us/entra/external-id/cross-tenant-access-overview)

**Q15: B.** It needs mutual inbound and outbound configuration, as it is blocked by default.

- A: This creates guest accounts, which the requirement rules out.
- C: One side alone does not establish the mutual trust.
- D: Direct SAML federation between Entra tenants is not supported or recommended.
- Source: [Overview: Cross-tenant access](https://learn.microsoft.com/en-us/entra/external-id/cross-tenant-access-overview)

**Q16: C.** The prompt is suppressed only when both the source outbound and target inbound settings are selected.

- A: One side is not enough.
- B: One side is not enough.
- D: These are the wrong directions for Contoso users going into Fabrikam.
- Source: [Overview: Cross-tenant access](https://learn.microsoft.com/en-us/entra/external-id/cross-tenant-access-overview)

**Q17: A.** It is the documented minimum built-in role; a custom role is the other option.

- B: It is more privileged than needed.
- C: It only allows invitations.
- D: It can read but not change settings.
- Source: [Overview: Cross-tenant access](https://learn.microsoft.com/en-us/entra/external-id/cross-tenant-access-overview)

**Q18: B.** UserType describes the relationship to your organisation, and B2B users can be members.

- A: They would need new credentials, losing the point of B2B.
- C: A role does not change their user type.
- D: This changes how they redeem, not their user type.
- Source: [Manage external user accounts in Microsoft Entra ID](https://learn.microsoft.com/en-us/training/modules/implement-manage-external-identities/9-user-accounts-azure-active-directory)

**Q19: D.** It selects users by their userType property.

- A: This includes members as well as guests.
- B: This selects everyone who is not a guest.
- C: Guest UPNs carry #EXT#, not the word Guest, so this does not test user type.
- Source: [Manage rules for dynamic membership groups](https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership)

**Q20: C.** Quick setup handles signing keys, the decentralised ID and domain verification.

- A: Advanced setup requires you to configure Azure Key Vault.
- B: That role cannot configure Verified ID.
- D: Verified ID is not configured as a federation provider.
- Source: [Quick Microsoft Entra Verified ID setup](https://learn.microsoft.com/en-us/entra/verified-id/verifiable-credentials-configure-tenant-quick)

## Where the module differs from current articles

| Module says | Current article says |
|---|---|
| Verified ID setup needs a Global Administrator | Authentication Policy Administrator is enough |
| Verified ID needs an Azure Key Vault and subscription | Quick setup needs no Key Vault; Advanced setup still does |
| Inviting uses a limited administrator role (one unit) | By default, all users, including guests, can invite |
| Facebook is listed among B2B identity providers (one unit) | Facebook works only with self-service sign-up, not invitations |
