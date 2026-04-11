# AWS Notes: IAM – SSO, Federation, Identity Center & Organizations

---

## 1. Quick Recap – IAM Topics Covered So Far

| Topic | Key Point |
|---|---|
| IAM Role | Temporary access without credentials |
| Trusted Entity | The service to which the role is attached |
| Permissions | The AWS services the trusted entity can access |
| Tags | Key-value pairs; max 50 per resource; used for identification, automation, billing |
| Credentials Report | Downloadable Excel with all IAM user security details |
| Access Advisor | Shows last access time per service for each IAM user |
| Policies | Written in JSON; Version + ID + Statement |
| Statement Fields | SID, Effect, Principal, Actions, Resource, Conditions |

---

## 2. Key Concepts — Authentication vs Authorization

| Concept | Meaning | Example |
|---|---|---|
| **Authentication** | Verifying *who you are* — providing credentials | Showing your ID card to enter a building |
| **Authorization** | Defining *what you can do* after being authenticated | Being allowed only into a specific room |

- **Active Directory** handles → **Authentication**
- **IAM Roles / Policies** handle → **Authorization**

---

## 3. Identity Center, Identity Provider & Federation

These three terms all refer to the same SSO concept:

> **Identity Center = Identity Provider = Federation**

### What is SSO?

**SSO (Single Sign-On)** allows a user to **log in once and access multiple services or accounts** without separate credentials for each.

---

## 4. Organizations — Managing Multiple AWS Accounts

### What is AWS Organizations?

When a company has **multiple AWS root accounts**, managing them individually is difficult. **AWS Organizations** allows a single management account to control multiple member accounts centrally.

| Account Type | Description |
|---|---|
| **Management Account** | The controlling account; manages all member accounts |
| **Member Account** | Individual root accounts that join the organization |

### How Organizations Works

1. Create a separate AWS account to serve as the **Management Account**
2. Organizations is **disabled by default** — enable it in the management account
3. The management account sends **invitations** to other root accounts
4. Those accounts **accept the invitation** and become **member accounts**
5. The management account controls member accounts using **SCPs (Service Control Policies)**

### SCP — Service Control Policy

- **Full form:** Service Control Policy
- Used by the management account to **set permission boundaries** for member accounts
- Even though member accounts are root accounts, the management account can restrict what services they can use
- Example: Management account allows DevOps account to use only EC2 and S3; Developer account to use only Lambda

---

## 5. Two SSO Scenarios

### Scenario 1 — Company (On-Premises) to AWS

### Scenario 2 — AWS to AWS (Multiple Accounts)

---

## 6. Scenario 1: Company to AWS (Federation)

### The Problem — Local Users Don't Scale

In a company (on-premises environment), employees need to log in to desktops and servers. The old approach was to create **local users** on every machine — but this is unmanageable at scale:

- 100 employees × 50 machines = 5,000 local user accounts to manage
- Creating, updating, and deleting local users on every machine is impractical

### Solution — Active Directory (Domain Controller)

**Active Directory (AD)** is a centralized user management system used in on-premises environments.

- Also called: **Domain Controller**
- In AWS, the equivalent service is: **AWS Directory Services**
- Protocol used by Active Directory: **LDAP (Lightweight Directory Access Protocol)**

### How Active Directory Works

1. Create all company users in one place — **Active Directory**
2. These users are called **Domain Users** (e.g., `aryan@boombusiness.com`)
3. **Join all desktops/machines to the domain** — so they know about the AD
4. When a domain user logs into any machine, the machine contacts AD to **verify the username and password**
5. If valid, access is granted — if not, it is denied

> When you log into your work laptop and see a "Domain" field at the bottom of the login screen — that is Active Directory in action.

### Extending to AWS — Federation with SAML

When an on-premises employee needs to access **multiple AWS accounts**, creating separate IAM users in each account is impractical.

**Solution:** **Federate** the company's Active Directory with AWS using **SAML**.

| Term | Meaning |
|---|---|
| **Federation** | Establishing a connection/trust between the company (on-premises) and AWS |
| **SAML** | Security Assertion Markup Language — the protocol that enables this federation |
| **Identity Provider (IdP)** | The company's Active Directory — *provides* the identity |
| **Service Provider (SP)** | AWS — *provides* the services to be accessed |

### Other Identity Providers (IdP)

Companies may use different IdP tools — all can federate with AWS:

| Identity Provider | Description |
|---|---|
| **LDAP / Active Directory** | Microsoft's on-premises directory service |
| **Okta** | Cloud-based identity provider |
| **OOT (others)** | Various third-party SSO providers |

### How Federation Works (Step by Step)

1. Company's Active Directory (on-premises) is federated to AWS using SAML
2. Employee `aryan@boombusiness.com` logs in using **one set of company credentials**
3. SAML handles **authentication** (verifying identity via Active Directory)
4. AWS handles **authorization** via IAM Roles — defining what services the user can access
5. No IAM users need to be created in AWS — only **IAM Roles** are created
6. Aryan can access all federated AWS accounts with a single login

> **Key Takeaway:** With Federation, you do NOT create IAM users in AWS. You only create IAM Roles. Authentication happens on-premises; authorization happens in AWS.

---

## 7. Scenario 2: AWS to AWS (Identity Center)

### The Problem

A company has **multiple AWS root accounts** (e.g., DevOps, Developer, Tester accounts). An employee like Ram needs access to multiple accounts. Creating separate IAM users in each account means multiple credentials to manage.

### Solution — AWS Identity Center

**AWS Identity Center** provides SSO across multiple AWS accounts using a single set of credentials.

### How Identity Center Works

1. Enable **Organizations** — one account becomes the **management account**, others become **member accounts**
2. In the **management account**, enable **AWS Identity Center** (disabled by default)
3. Create a **Federated User** in Identity Center (e.g., username: `ram`, password: `Ram@123`)
4. Assign this federated user to the relevant **member accounts** (e.g., DevOps account, Developer account)
5. Identity Center generates a unique **AWS Portal Login URL**
6. Ram opens this URL, enters his single set of credentials
7. The portal shows him all the AWS accounts he has access to
8. He clicks on any account and is **directly logged in — no additional username/password required**

### Key Terms

| Term | Description |
|---|---|
| **Federated User** | A user created in Identity Center (not a regular IAM user) |
| **AWS Portal** | The login URL generated by Identity Center for SSO access |
| **SSO (Single Sign-On)** | One login → access to multiple accounts |
| **SCP** | Manages what each member account is allowed to do |

### Identity Center Rules

| Rule | Detail |
|---|---|
| Where to enable | In the **management account** only |
| Enabled by default? | ❌ No — must be enabled |
| User type created | Federated User |
| Accounts assigned | Any number of member accounts |
| One credential → many accounts | ✅ Yes |
| Practicals possible on free plan? | ❌ No — requires at least two accounts and paid plan |

---

## 8. Comparison: Two SSO Scenarios

| Feature | Company → AWS (Federation) | AWS → AWS (Identity Center) |
|---|---|---|
| **Use Case** | On-premises employees accessing AWS | Multiple AWS accounts accessed by one user |
| **User Created In** | On-premises Active Directory | AWS Identity Center |
| **Authentication Protocol** | SAML | Identity Center / SSO |
| **Identity Provider** | Active Directory / Okta / LDAP | AWS Identity Center |
| **IAM Users Created in AWS?** | ❌ No — only IAM Roles | ❌ No — only Federated Users |
| **User Type** | Domain User | Federated User |
| **AWS Service Used** | AWS Directory Services + SAML | AWS Identity Center + Organizations |

---

## 9. Active Directory in AWS

| Concept | On-Premises Term | AWS Equivalent |
|---|---|---|
| Active Directory | Active Directory / Domain Controller | **AWS Directory Services** |
| Protocol | LDAP | LDAP |
| User Type | Domain User | Federated User |

---

## 10. Complete IAM Topics Summary

| IAM Topic | Description |
|---|---|
| **IAM Users** | Individual accounts with limited permissions for daily use |
| **IAM Groups** | Collection of IAM users; manage permissions at group level |
| **IAM Roles** | Temporary access without credentials; for service-to-service communication |
| **IAM Policies** | JSON-based permissions; managed (AWS) or inline (customer) |
| **IAM Tags** | Key-value pairs for identification, automation, and billing |
| **IAM Credentials Report** | Downloadable Excel of all IAM user security details |
| **IAM Access Advisor** | Shows last service access per IAM user |
| **IAM Access Analyzer** | Identifies unused and external access |
| **Identity Center** | SSO for multiple AWS accounts; uses Federated Users |
| **Federation / SAML** | Connects on-premises AD to AWS; enables company-to-AWS SSO |
| **Organizations** | Manages multiple root accounts; uses SCPs for permission control |

---

## 11. Summary

| Concept | Key Takeaway |
|---|---|
| SSO | Single Sign-On — one login, access to multiple accounts/services |
| Identity Center = Identity Provider = Federation | All refer to the same SSO concept |
| Active Directory | Centralized on-premises user management; uses LDAP protocol |
| Domain User | User created in Active Directory |
| Federated User | User created in AWS Identity Center |
| SAML | Protocol for company → AWS federation |
| Identity Provider (IdP) | Who provides the identity — AD, Okta, etc. |
| Service Provider (SP) | Who provides the services — AWS |
| AWS Directory Services | AWS version of Active Directory |
| Organizations | Manages multiple AWS accounts; management + member accounts |
| Management Account | Controls member accounts via SCPs |
| SCP | Service Control Policy — restricts what member accounts can do |
| AWS Portal | Login URL generated by Identity Center for SSO |
| Create IAM users for federation? | ❌ No — only create IAM Roles |
| Create IAM users for Identity Center? | ❌ No — create Federated Users in Identity Center |
| Authentication location (company→AWS) | On-premises Active Directory |
| Authorization location (company→AWS) | AWS IAM Roles |
