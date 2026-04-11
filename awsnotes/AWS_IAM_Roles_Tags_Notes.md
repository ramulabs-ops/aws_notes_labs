# AWS Notes: IAM – Roles, Tags & Policy Structure

---

## 1. Quick Recap – IAM Basics

| Concept | Key Point |
|---|---|
| IAM Full Form | Identity and Access Management |
| Root User | Full permissions; use only for initial setup |
| IAM User | Limited permissions; use for daily activities |
| MFA | Must configure for root AND every IAM user |
| Console Access | Authenticated via username + password + MFA |
| Programmatic Access | Authenticated via Access Key + Secret Key |
| AWS CLI Software | `aws configure` command to set up keys |
| Max Key Sets per User | 2 sets |
| Lost Secret Key | Delete and recreate — old key cannot be recovered |
| Policies | Written in **JSON**; also called permissions |
| Max Policies per User/Group | 10 |
| Managed Policy | Created by AWS; Full Access or Read Access only |
| Inline Policy | Created by customer; granular/custom permissions |
| ARN | **Amazon Resource Name** — used inside policies |

---

## 2. IAM Roles

### What is an IAM Role?

An **IAM Role** provides **temporary access to AWS services without using credentials (access keys)**.

> **Definition:** Temporary access without credentials.

### The Problem Roles Solve

When an EC2 instance (Linux) needs to access another AWS service like S3:

- The EC2 instance needs AWS CLI installed
- AWS CLI requires **authentication via access keys**
- If keys are configured inside the EC2 instance, they are **stored locally** and can be seen by anyone who logs into that machine → **Not secure**
- But without keys, the EC2 instance cannot access S3

**Solution → Use IAM Roles**

With a role attached to the EC2 instance:
- No keys need to be configured on the machine
- The EC2 instance can access S3 (or any permitted service) securely
- The role is attached and detached as needed — no credentials involved

---

### Golden Rule: Two Services Cannot Talk to Each Other

> **Two AWS services cannot communicate with each other by default. If they need to communicate, the requesting service must have an IAM Role attached.**

| Scenario | Trusted Entity | Permission |
|---|---|---|
| EC2 needs to access S3 | EC2 | S3 |
| Lambda needs to stop EC2 instances | Lambda | EC2 |
| Application on EC2 needs to access RDS | EC2 | RDS |
| Third-party AWS account needs access | External AWS Account ID | Specific service (e.g., S3) |

---

### IAM Role Terminology

| Term | Meaning |
|---|---|
| **Trusted Entity** | The service or account **to which** the role is attached (the one requesting access) |
| **Permissions** | The AWS services or resources the trusted entity is **allowed to access** |
| **Assume Role** | The act of attaching/using a role — EC2 "assumes" the role |

---

### IAM Role Rules

| Rule | Detail |
|---|---|
| One EC2 instance → One role | An EC2 instance can have only **one role** attached at a time |
| One role → Multiple EC2 instances | A single role can be attached to **multiple EC2 instances** |
| Multiple permissions in one role | ✅ Yes — a role can have multiple service permissions |
| Roles can be attached to | **Any AWS service** — most commonly EC2 and Lambda |
| Anytime attach/detach | ✅ Yes — roles can be attached and detached at any time |
| Configure keys when role is attached? | ❌ No — keys are not needed when a role is used |

---

### How Roles Work in the Backend — STS

IAM Roles internally use **STS (Security Token Service)** to authenticate without static credentials.

- **Full form:** Security Token Service
- STS generates **temporary security tokens** in the background
- These tokens allow the service to authenticate and access permitted resources
- The customer does not need to manage these tokens — AWS handles it automatically
- This is also called **Assume Role**

---

### Example 1 — EC2 Accessing S3

```
EC2 Instance (Linux)
    → IAM Role attached (Trusted Entity: EC2, Permission: S3)
    → EC2 can now access S3 without any access keys configured
    → STS generates temporary tokens in the background
```

### Example 2 — Lambda Stopping EC2 Instances

```
Lambda Function
    → IAM Role attached (Trusted Entity: Lambda, Permission: EC2)
    → Lambda can now stop/start EC2 instances automatically at midnight
```

### Example 3 — Cross-Account Access (Switch Role)

When a third-party user from another AWS account needs access to your account:

1. **Do NOT** create an IAM user for them in your account — not recommended
2. Instead, **create an IAM Role** in your account:
   - Trusted Entity: The third party's **AWS Account ID** (12-digit)
   - Permission: Only the specific services they need (e.g., specific S3 bucket — use Inline Policy)
3. A **URL is automatically generated** — share this URL with the third party
4. The third party logs into their own AWS account, clicks **Switch Role**, enters your account alias and role name
5. They are now connected to your account **without any credentials**

> Always use **Inline Policy** for cross-account access — never give Full Access to a third party. Grant only what they specifically need.

---

### Roles vs Keys — When to Use What

| Scenario | Use Keys? | Use Roles? |
|---|---|---|
| EC2 instance accessing another AWS service | ❌ Not secure | ✅ Yes |
| Application inside EC2 accessing S3/RDS | ❌ Not secure | ✅ Yes |
| Lambda accessing EC2 or other services | ❌ Not applicable | ✅ Yes |
| Developer laptop accessing AWS via CLI | ✅ Yes (configure keys locally) | ❌ Not applicable |
| Third-party account accessing your account | ❌ Do not create IAM user | ✅ Use Switch Role |

---

## 3. AWS Account ID & Alias

- Every AWS account has a unique **Account ID** — a **12-digit number**
- Difficult to remember for login purposes
- You can create an **Account Alias** (a friendly nickname) instead

**Example:**
- Account ID: `123456789012`
- Alias: `rearcloud`
- Login URL: `https://rearcloud.signin.aws.amazon.com/console`

---

## 4. IAM Tags

### What are Tags?

**Tags are key-value pairs** used to **identify and organize AWS resources**.

| Component | Example |
|---|---|
| **Key** | `Name` |
| **Value** | `DB-Server` |
| **Key** | `Team` |
| **Value** | `DevOps` |
| **Key** | `Owner` |
| **Value** | `Aryan` |

- Tags are **not IAM-specific** — they apply to **all AWS resources** (EC2, S3, IAM users, RDS, etc.)
- Maximum **50 tags** per resource
- Tags are **not mandatory** but are **highly recommended**

---

### Why Tags are Important

#### 1. Identification & Organization

- Easily identify who owns a resource, which team uses it, what environment it belongs to
- Without tags, it is very difficult to manage hundreds of resources

#### 2. Automation

- Use tags to target specific resources in Lambda functions or scripts
- Example: Stop all EC2 instances with tag `Team = DevOps` at midnight — one Lambda function does it in seconds

#### 3. Cost Optimization

- Stop unused resources tagged for specific teams during non-working hours → saves money
- Identify and remove unnecessary resources

#### 4. Billing & Cost Reporting

- Get billing breakdown by team or project using tags
- Example: How much is the DevOps team spending this month vs the Testing team?
- Filter billing reports by tag → `Team = DevOps`

#### 5. Access Control

- Use IAM Inline Policies to **restrict users from creating resources without tags**
- Example: Block any user from launching an EC2 instance without a `Name` tag

---

### Tags — Key Rules

| Rule | Detail |
|---|---|
| Format | Key-Value pair |
| Scope | Entire AWS (not just IAM) |
| Max per resource | **50 tags** |
| Mandatory? | ❌ No — but highly recommended |
| Used for | Identification, Automation, Cost Optimization, Billing |

---

## 5. IAM Reporting & Analysis Tools

### 5.1 IAM Credentials Report

A **downloadable Excel report** containing information about all IAM users in your account.

Includes:
- When the password was last changed
- Whether MFA is configured
- When access keys were last rotated
- Last access details

**Use case:** Share with a manager or auditor who wants a snapshot of all IAM users and their security status.

---

### 5.2 IAM Access Advisor

Shows **what permissions an IAM user has** and **when they last accessed each service**.

- Helps identify **unused permissions** — if a user has S3 access but never used it, remove it
- Best practice: Remove permissions that are never used (Principle of Least Privilege)

---

### 5.3 IAM Access Analyzer

Analyzes your AWS account to identify:

| Finding Type | Description |
|---|---|
| **Unused Access** | IAM user has permissions they never use → remove them |
| **External Access** | A role or resource is accessible by an external AWS account → review and tighten |

**Use case:** As an account admin, use Access Analyzer to audit who has what access and whether any access is unnecessarily broad or exposed externally.

---

## 6. IAM Policy Structure (JSON)

All IAM policies are written in **JSON** format and follow this structure:

```json
{
  "Version": "2012-10-17",
  "Id": "MyPolicyDescription",
  "Statement": [
    {
      "Sid": "StatementDescription",
      "Effect": "Allow",
      "Principal": "*",
      "Action": [
        "ec2:StopInstances",
        "ec2:StartInstances"
      ],
      "Resource": "arn:aws:ec2:ap-south-1:123456789012:instance/i-0abc1234",
      "Condition": {}
    }
  ]
}
```

### Policy Structure Explained

| Field | Required? | Description |
|---|---|---|
| **Version** | Provided by AWS | Policy language version — always use `"2012-10-17"` |
| **Id** | Optional | Description/identifier for the policy |
| **Statement** | ✅ Yes | The core of the policy — contains all rules |
| **Sid** | Optional | Statement ID — a label/description for this statement |
| **Effect** | ✅ Yes | `"Allow"` or `"Deny"` |
| **Principal** | Contextual | Who this policy applies to (IAM user, role, or account) |
| **Action** | ✅ Yes | The AWS actions being allowed or denied |
| **Resource** | ✅ Yes | The specific AWS resource(s) this applies to (identified by ARN) |
| **Condition** | Optional | Extra conditions (e.g., only from a specific IP, only at certain times) |

### Effect — Allow vs Deny

| Effect Value | Behavior |
|---|---|
| `"Allow"` | Only the listed **Actions** are allowed; everything else is denied |
| `"Deny"` | Only the listed **Actions** are denied; everything else is allowed |

---

## 7. Summary

| Concept | Key Takeaway |
|---|---|
| IAM Role | Temporary access without credentials; used when services communicate with each other |
| Two services talk | Always requires an IAM Role on the requesting service |
| Trusted Entity | The service/account to which the role is attached |
| Permissions | What services the trusted entity can access |
| Assume Role | EC2/Lambda "assumes" the role to get temporary access |
| STS | Security Token Service — generates temporary tokens behind the scenes for roles |
| One EC2 → One role | Only one role can be attached to an EC2 at a time |
| One role → Many EC2s | A single role can be reused across multiple instances |
| Switch Role | Cross-account access using roles; third party uses their own account to switch into yours |
| Account ID | 12-digit unique number per AWS account |
| Account Alias | Friendly name for the account ID (e.g., `rearcloud`) |
| Tags | Key-value pairs for identification, automation, cost optimization, billing |
| Max tags per resource | 50 |
| Tags scope | Entire AWS — not just IAM |
| Credentials Report | Downloadable Excel with all IAM user security details |
| Access Advisor | Shows last access time per service for each IAM user |
| Access Analyzer | Identifies unused and external access in your account |
| Policy Structure | Version + Id + Statement (Sid, Effect, Principal, Action, Resource, Condition) |
| Policy language | **JSON** |
| Effect: Allow | Listed actions allowed; rest denied |
| Effect: Deny | Listed actions denied; rest allowed |
