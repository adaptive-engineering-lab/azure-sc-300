# SC-300 — Module 2: Create, configure, and manage identities

- **Learning path:** [Implement an identity management solution using Microsoft Entra ID](https://learn.microsoft.com/en-us/training/paths/implement-identity-management-solution/)
- **Module:** [create-configure-manage-identities](https://learn.microsoft.com/en-us/training/modules/create-configure-manage-identities/)
- **Units covered:** users, deleted users, groups, device registration, licences, custom security attributes, automatic provisioning
- **Format:** 20 questions, one correct answer each (A×5, B×5, C×5, D×5)
- **Note:** where the module differs from current Microsoft Learn articles, the current article is followed (see the end of the file). The SC-300 study guide was not available to check against.

## Questions

**Q1.** You must synchronise users from several disconnected AD forests to Entra ID. You want a lightweight, cloud-managed agent. What should you use?

- A. Microsoft Entra Connect Sync
- B. SCIM provisioning to an application
- C. Microsoft Entra Cloud Sync
- D. Microsoft Entra Domain Services

**Q2.** Your HR system has no SCIM endpoint. A script can export its records, and those records must create users automatically. What should you use?

- A. API-driven inbound provisioning
- B. Dynamic membership groups
- C. Group-based licensing
- D. B2B collaboration invitations

**Q3.** A help desk lead must restore a user deleted 10 days ago. You must grant the least privilege. Which role should you assign?

- A. Global Administrator
- B. Helpdesk Administrator
- C. License Administrator
- D. User Administrator

**Q4.** A cloud-only user was deleted 35 days ago and now needs access again. What should you do?

- A. Restore the user from Deleted users
- B. Create a new user and reconfigure it
- C. Ask Microsoft Support to restore the user
- D. Restore the user with Graph PowerShell

**Q5.** You delete a synchronised user in Entra ID. The account reappears after the next sync. What should you do to remove it for good?

- A. Permanently delete the user again in Entra ID
- B. Remove the user from the source in on-premises AD
- C. Remove all the user's licences in Entra ID
- D. Turn on the usage location for the user

**Q6.** Dynamic group A has 600 users and dynamic group B has 500. 200 users are in both. How many Entra ID P1 licences do you need at minimum?

- A. 1,100
- B. 600
- C. 500
- D. 900

**Q7.** A dynamic group must contain US users in either Sales or Marketing. Which rule should you use?

- A. `(user.department -eq "Sales" -or user.department -eq "Marketing") -and user.country -eq "US"`
- B. `user.department -eq "Sales" -or user.department -eq "Marketing" -and user.country -eq "US"`
- C. `(user.department -eq "Sales" -and user.department -eq "Marketing") -and user.country -eq "US"`
- D. `(user.department -eq "Sales" -or user.department -eq "Marketing") -or user.country -eq "US"`

**Q8.** A dynamic group must contain every member user and no guests. Which rule should you use?

- A. `user.objectId -ne null`
- B. `(user.objectId -ne null) -or (user.userType -eq "Member")`
- C. `(user.objectId -ne null) -and (user.userType -eq "Member")`
- D. `(user.accountEnabled -eq true) -and (user.userType -ne "Member")`

**Q9.** A dynamic device group must contain only Microsoft Entra joined devices. Which rule should you use?

- A. `device.deviceTrustType -eq "ServerAD"`
- B. `device.deviceTrustType -eq "Workplace"`
- C. `device.deviceOwnership -eq "Company"`
- D. `device.deviceTrustType -eq "AzureAD"`

**Q10.** You need a group that adds devices automatically, for use in Conditional Access. What should you create?

- A. A Microsoft 365 group with dynamic device membership
- B. A security group with dynamic device membership
- C. A security group with dynamic user membership
- D. A Microsoft 365 group with assigned membership

**Q11.** A project team needs a shared mailbox, calendar and SharePoint site, and includes external partners. What should you create?

- A. A Microsoft 365 group
- B. A security group
- C. An administrative unit
- D. A dynamic device group

**Q12.** Staff use personal phones to read work email. They keep signing in to the phones with their own accounts. Which device identity applies?

- A. Microsoft Entra joined
- B. Microsoft Entra hybrid joined
- C. Microsoft Entra registered
- D. On-premises AD domain joined

**Q13.** Company laptops are joined to on-premises AD. You must keep Group Policy and Win32 apps that use AD machine authentication, and add cloud SSO. What should you configure?

- A. Microsoft Entra hybrid join
- B. Microsoft Entra join
- C. Microsoft Entra registration
- D. Microsoft Entra Domain Services

**Q14.** A cloud-only company is deploying new company-owned Windows 11 Pro laptops. Users must sign in with their work accounts. What should you use?

- A. Microsoft Entra registration
- B. Microsoft Entra hybrid join
- C. On-premises AD domain join
- D. Microsoft Entra join

**Q15.** An operations user must assign product licences to groups. You must grant the least privilege. Which role should you assign?

- A. Global Administrator
- B. User Administrator
- C. License Administrator
- D. Billing Administrator

**Q16.** You assign a licence to group `All-Staff`, which contains only other groups. Users in those groups receive nothing. What should you do?

- A. Reprocess the licence on `All-Staff`
- B. Assign the licence to each child group
- C. Make `All-Staff` a mail-enabled group
- D. Wait 30 days for nested processing

**Q17.** A user has Office 365 E1 assigned directly. Group assignment of Office 365 E3 fails with conflicting service plans. All E3 services are needed. What should you do?

- A. Buy more Office 365 E3 licences
- B. Change the user's usage location
- C. Reprocess the group without other changes
- D. Remove the direct E1 licence from the user

**Q18.** A user with no usage location joins a licensed group. Which location does group-based licensing use?

- A. The location of the administrator
- B. The location in the user's last sign-in
- C. The location of the directory
- D. No location, so it always fails

**Q19.** You must store each employee's salary band on their user object. Only specifically delegated admins may read it. What should you use?

- A. A directory extension attribute
- B. A custom security attribute
- C. A dynamic group for each salary band
- D. An on-premises extensionAttribute

**Q20.** A Global Administrator can't assign a custom security attribute value to users. Which role should you assign to the administrator?

- A. Attribute Assignment Administrator
- B. Attribute Definition Administrator
- C. Privileged Role Administrator
- D. User Administrator

## Answer key

**Q1: C.** Cloud Sync uses a lightweight cloud-managed agent and supports disconnected forests.
- A: heavier, for complex scenarios. B: provisions applications. D: a managed domain, not a sync tool.
- Source: [Create, configure, and manage users](https://learn.microsoft.com/en-us/training/modules/create-configure-manage-identities/2-users)

**Q2: A.** A script can send records to the provisioning API.
- B: groups existing users. C: assigns licences. D: invites external users.
- Source: [Explore automatic user creation](https://learn.microsoft.com/en-us/training/modules/create-configure-manage-identities/12-explore-automatic-user-creation)

**Q3: D.** User Administrator is the minimum listed role for restoring users.
- A: too much privilege. B, C: don't restore deleted users.
- Source: [Restore or remove a recently deleted user](https://learn.microsoft.com/en-us/entra/fundamentals/users-restore)

**Q4: B.** After 30 days the user is permanently deleted.
- A, C, D: nobody can restore a permanently deleted user.
- Source: [Restore or remove a recently deleted user](https://learn.microsoft.com/en-us/entra/fundamentals/users-restore)

**Q5: B.** On-premises AD is the source of authority.
- A: the sync can bring the user back while it exists on-premises. C, D: don't affect synchronisation.
- Source: [Restore or remove a recently deleted user](https://learn.microsoft.com/en-us/entra/fundamentals/users-restore)

**Q6: D.** Count unique users: 600 + 500 − 200 = 900.
- A: counts the overlap twice. B, C: cover only one group's size. The licences needn't be assigned, but the tenant must own them.
- Source: [Dynamic membership rules](https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership)

**Q7: A.** The brackets evaluate the departments first.
- B: `-and` binds first, so all Sales users are included. C: one department value can't equal both. D: includes every US user.
- Source: [Dynamic membership rules](https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership)

**Q8: C.** It selects all users, then keeps only members.
- A, B: include guests. D: selects non-members.
- Source: [Dynamic membership rules](https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership)

**Q9: D.** `AzureAD` means Microsoft Entra joined.
- A: hybrid joined. B: registered. C: ownership, not join type.
- Source: [Dynamic membership rules](https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership)

**Q10: B.** Only security groups can hold devices.
- A: Microsoft 365 groups contain only users. C: adds users. D: isn't automatic and can't hold devices.
- Source: [Dynamic membership rules](https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership)

**Q11: A.** Microsoft 365 groups provide the collaboration resources and allow external members.
- B: manages access only. C: scopes administration. D: groups devices.
- Source: [Create, configure, and manage groups](https://learn.microsoft.com/en-us/training/modules/create-configure-manage-identities/5-groups)

**Q12: C.** Registration is for personal and mobile devices.
- A, B: require an organisational account to sign in to the device. D: not for personal phones.
- Source: [Configure and manage device registration](https://learn.microsoft.com/en-us/training/modules/create-configure-manage-identities/7-configure-manage-device-registration)

**Q13: A.** Hybrid join keeps the AD join and adds Entra ID.
- B: moves away from the AD join. C: for personal devices. D: a managed domain, not a device identity option.
- Source: [Configure and manage device registration](https://learn.microsoft.com/en-us/training/modules/create-configure-manage-identities/7-configure-manage-device-registration)

**Q14: D.** Entra join suits company-owned devices in a cloud-only organisation.
- A: the work account isn't required at device sign-in. B, C: need on-premises AD.
- Source: [Configure and manage device registration](https://learn.microsoft.com/en-us/training/modules/create-configure-manage-identities/7-configure-manage-device-registration)

**Q15: C.** It is the least privileged role for licence assignment.
- A, B: broader than needed. D: handles purchases and subscriptions.
- Sources: [Assign or unassign licenses to a group](https://learn.microsoft.com/en-us/entra/fundamentals/concept-group-based-licensing), [Least privileged roles by task](https://learn.microsoft.com/entra/identity/role-based-access-control/delegate-by-task)

**Q16: B.** Group-based licensing doesn't process nested members.
- A, D: reprocessing or waiting doesn't change this. C: group type doesn't add nesting support.
- Source: [Assign or unassign licenses to a group](https://learn.microsoft.com/en-us/entra/fundamentals/concept-group-based-licensing)

**Q17: D.** It removes the conflict and leaves E3 from the group.
- A: the problem isn't quantity. B: location isn't the error. C: the conflict remains.
- Source: [Assign or unassign licenses to a group](https://learn.microsoft.com/en-us/entra/fundamentals/concept-group-based-licensing)

**Q18: C.** The user inherits the directory's location.
- A, B: not used. D: assignment can fail only if the service isn't allowed in that location.
- Source: [Assign or unassign licenses to a group](https://learn.microsoft.com/en-us/entra/fundamentals/concept-group-based-licensing)

**Q19: B.** Custom security attributes have their own permissions and suit sensitive data. No extra licence is needed.
- A, D: readable by anyone who can read the object. C: reveals the band through group membership.
- Source: [What are custom security attributes?](https://learn.microsoft.com/en-us/entra/fundamentals/custom-security-attributes-overview)

**Q20: A.** Global Administrator has no such permission by default.
- B: defines attributes. C: can assign the role to others but doesn't itself assign values. D: doesn't include these permissions.
- Source: [What are custom security attributes?](https://learn.microsoft.com/en-us/entra/fundamentals/custom-security-attributes-overview)

## Where the module differs from current articles

| Topic | Module says | Current article says |
|---|---|---|
| Creating security groups | Requires an administrator | Member users can by default ([Default user permissions](https://learn.microsoft.com/entra/fundamentals/users-default-permissions)) |
| Group licensing tools | Only the Microsoft 365 admin center | Microsoft Graph PowerShell also works ([Group licensing](https://learn.microsoft.com/en-us/entra/fundamentals/concept-group-based-licensing)) |
| Licensable group types | Security groups | Also mail-enabled and Microsoft 365 groups ([Group licensing](https://learn.microsoft.com/en-us/entra/fundamentals/concept-group-based-licensing)) |
