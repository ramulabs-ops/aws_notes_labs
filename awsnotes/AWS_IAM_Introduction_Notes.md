# AWS Notes: IAM – Identity and Access Management (Introduction)

---

## 1. What is IAM?

**IAM (Identity and Access Management)** is a security service in AWS used to control access to AWS resources.

- **Full form:** Identity and Access Management
- IAM is used to **control the entire AWS account** by assigning proper permissions to users
- IAM is a **free** service — AWS does not charge for using IAM
- IAM is **Global** — not region-specific

---

## 2. Types of AWS Users

| User Type | Description | Permissions |
|---|---|---|
| **Root User** | The main account owner; created when you sign up | **Full access** to everything including billing |
| **IAM User** | Sub-users created within the account | **Limited** — based on policies attached |

- **Permissions** are also called **Policies**
- Policies can be **attached and detached** at any time
- One IAM user can have **multiple policies** attached
- **Never use the root account for daily activities** — use IAM users instead
- **Never share your root email and password** with anyone — instead, create IAM users and share access

### What Can IAM Users Do?

- IAM users are used to **access the AWS Console and AWS services**
- IAM username/password **cannot** be used to log into EC2 instances, RDS, or other machines directly — those have their own separate credentials

---

## 3. How to Secure Your AWS Account — MFA

### What is MFA?

**MFA (Multi-Factor Authentication)** adds an extra layer of security on top of username and password.

- Even if your password is stored in a browser and gets compromised, MFA prevents unauthorized access
- After entering username and password, the console asks for an **MFA code** — a time-based 6-digit code that refreshes every 10 seconds
- Tool used: **Google Authenticator** (or Microsoft Authenticator, etc.) — installed on your mobile phone

### MFA Configuration Rules

| Rule | Detail |
|---|---|
| MFA for Root user | ✅ Must configure |
| MFA for IAM users | ✅ Every IAM user must have MFA configured |
| MFA for access keys (CLI) | ❌ Not available — keys have no MFA |

> **Best practice:** Configure MFA for both your root user and every IAM user you create.

---

## 4. Two Ways to Access AWS

| Access Type | Description | Authentication Method | Tool/Interface |
|---|---|---|---|
| **Console Access** | Graphical interface via browser | Username & Password (+ MFA) | Browser → AWS Console |
| **Programmatic Access** | Command-line or code-based access | Access Key + Secret Key | CLI, SDKs |

---

## 5. Console Access

- Open browser → go to AWS console
- Authenticate using:
  - **Root user:** Email ID + Password
  - **IAM user:** IAM Username + Password
- Protected by **MFA**

---

## 6. Programmatic Access

### CLI (Command Line Interface)

- Access AWS through the **command prompt / terminal** using commands
- More efficient than console for automation — e.g., launching an EC2 instance takes **7 steps** on console but **1 command** on CLI
- **Software to install:** `AWS CLI`
  - Works on both Windows and Linux
  - Download from Google: search "AWS CLI download"
  - Install and verify: `aws --version`

### SDKs (Software Development Kits)

- Used to access AWS through programming languages (Python, Java, .NET, etc.)
- Example: Python uses **boto3** library
- We focus on CLI in this course, not SDKs

### Authentication for CLI — Access Keys

To authenticate CLI access, you use **Access Keys**:

| Key | Description |
|---|---|
| **Access Key** | Like a username |
| **Secret Key** | Like a password |

- Access Key + Secret Key = **one set**
- Both are required together — one is useless without the other
- Keys are **user-specific** — every IAM user has their own keys
- Keys are **not for root user** — only create keys for IAM users

#### CLI Configuration Command

```bash
aws configure
```

This prompts for:
1. Access Key ID
2. Secret Access Key
3. Region name (e.g., `ap-south-1` for Mumbai)
4. Output format (`table` / `json` / `xml`) — `table` is most readable

---

## 7. Access Key Rules & Best Practices

| Rule | Detail |
|---|---|
| Max keys per IAM user | **2 sets** |
| Secret Key visibility | Visible **only once** at creation — download or copy immediately |
| Lost secret key | Delete and recreate — old key cannot be recovered; new keys are generated |
| Recreate limit | Unlimited times (but max 2 active sets at a time) |
| Share keys with others? | ❌ Never — keys carry the same permissions as console |
| Create keys unnecessarily? | ❌ No — only create when needed |
| MFA on keys? | ❌ Not available — keys are more sensitive than passwords |
| Best practice | **Rotate keys every few months** for security |
| Create keys for root? | ❌ Never — only for IAM users |

> **Warning:** If access keys are accidentally published publicly (e.g., on GitHub or forums), they can be misused immediately. Keep keys safe and private.

---

## 8. IAM Groups

### What is an IAM Group?

An **IAM Group** is a **collection of IAM users** used to manage permissions at a group level.

- Assign a policy to a group → all users in the group **inherit** that policy
- Individual user permissions are **not lost** when added to a group — group permissions are added on top
- Used to avoid managing permissions individually for each user

### IAM Group Rules

| Rule | Detail |
|---|---|
| Group under group (nested groups) | ❌ Not possible |
| One user in multiple groups | ✅ Yes |
| Assign access keys to a group | ❌ No — keys are user-specific only |
| New IAM user default permissions | ❌ None — no permissions by default |
| Max policies per user/group | **10 policies** |

### Example — Group-Level Permission Management

```
AWS Group  →  Route 53 permission  →  All 20 users inherit Route 53 access
Admin Group  →  Admin permission   →  Selected admins get full access
DevOps Group →  DevOps permissions →  DevOps team members get those permissions
```

---

## 9. IAM Policies

### What are Policies?

**Policies** define what actions a user or group can perform on AWS resources.

- Policies contain **permissions**
- Policies are written in **JSON format** — very important for interviews and certifications
- Policies can be attached to **IAM users** or **IAM groups**
- Max **10 policies** can be attached to a user or group
- Policies can be added and removed **at any time**

---

### Two Types of Policies

| Type | Also Called | Created & Managed By | Description |
|---|---|---|---|
| **Managed Policy** | Predefined Policy | **AWS** | AWS provides these by default; either Full Access or Read Access |
| **Inline Policy** | Customer Managed Policy | **Customer (You)** | Custom policies for specific, granular permissions |

#### Managed Policy (AWS-Managed)

- Predefined policies provided by AWS
- Examples: `EC2FullAccess`, `S3ReadAccess`, `AdministratorAccess`
- Only two permission levels: **Full Access** or **Read Access**
- Cannot customize beyond these two levels

#### Inline Policy (Customer-Managed)

- Created by you for specific, granular needs
- Example: Allow a user to only **stop and start** EC2 instances (not create or delete)
- Example: Allow access to **only one specific S3 bucket**, not all buckets
- Written in JSON — but you don't need to write JSON manually

##### Policy Editor / Policy Generator

AWS provides a **visual Policy Editor** tool:
- Select the **actions** you want to allow (e.g., stop EC2, start EC2, create S3 bucket)
- JSON code is **automatically generated**
- No need to write JSON from scratch

---

### User-Based vs Resource-Level Permissions

| Type | Description | Policy Type |
|---|---|---|
| **User-Based Permissions** | Broad service access (e.g., EC2 Full Access, S3 Read Access) | Managed Policy |
| **Resource-Level Permissions** | Granular access to a specific resource (e.g., access only one S3 bucket) | Inline Policy |

---

## 10. ARN (Amazon Resource Name)

**ARN** uniquely identifies every resource in AWS.

- **Full form: Amazon Resource Name** (not "Number")
- Every AWS resource (IAM user, EC2 instance, S3 bucket, RDS, Load Balancer, etc.) has a unique ARN
- ARNs are **automatically generated by AWS**
- ARNs are used inside **IAM policies** to specify which resource a permission applies to

### ARN Format Example

```
arn:aws:iam::123456789012:user/Monica
arn:aws:ec2:ap-south-1:123456789012:instance/i-0abc1234def56789
```

> **Memory tip:** ARN = Amazon Resource **Name** (not number). Always remember — it's a *name*, not a number.

---

## 11. Summary

| Concept | Key Takeaway |
|---|---|
| IAM | Security service to control AWS access; free; global |
| Root User | Full access including billing; use only for initial setup |
| IAM User | Limited access based on policies; use for daily activities |
| MFA | Multi-Factor Authentication; must configure for root and every IAM user |
| Google Authenticator | App used for MFA codes; refreshes every 10 seconds |
| Console Access | Browser-based; authenticated via username + password + MFA |
| Programmatic Access | CLI or SDK; authenticated via Access Key + Secret Key |
| AWS CLI | Software to install for command-line AWS access |
| `aws configure` | Command to set up access keys on CLI |
| Access Key + Secret Key | One set per config; max 2 sets per IAM user; visible once only |
| IAM Group | Collection of IAM users; manage permissions at group level |
| Nested Groups | ❌ Not supported |
| Max Policies | 10 per user or group |
| Managed Policy | AWS-created; Full Access or Read Access only |
| Inline Policy | Customer-created; granular/custom permissions |
| Policy Editor | Visual tool to generate JSON policies without writing code |
| Policies written in | **JSON** |
| ARN | Amazon Resource Name; unique ID for every AWS resource; used in policies |
| Keys for root? | ❌ Never create access keys for root user |
| Share keys? | ❌ Never share access keys with others |
