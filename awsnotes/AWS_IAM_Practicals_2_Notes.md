# AWS Notes: IAM – Practicals 2 (Roles, Inline Policies, Organizations & Identity Center)

---

## 1. Quick Recap Answers from Previous Practicals

| Task | Answer |
|---|---|
| Attach 11 policies directly to a user | ❌ Error — max is **10 direct policies** |
| Attach more via group | ✅ Yes — group-level policies are added on top of direct policies |
| Login with disabled IAM user | Error: *"Your authentication information is incorrect"* |
| Max policies (direct only) | **10** |
| Max policies (direct + group) | More than 10 is possible via group inheritance |

---

## 2. IAM Roles – Practicals

### Concept Recap

> Two AWS services cannot communicate by default. If they need to talk, the **requesting service** must have an IAM Role attached.

| Term | Meaning |
|---|---|
| **Trusted Entity** | The service **to which** the role is attached |
| **Permissions** | The services/resources the trusted entity can access |

---

### Scenario 1 — EC2 Accessing S3

| | Detail |
|---|---|
| Trusted Entity | EC2 |
| Permissions | S3 |
| Use Case | EC2 instance (Linux) needs to access S3 without storing access keys on the machine |

**Steps to Create the Role:**
1. Go to IAM → **Roles** → Click **Create Role**
2. Select **Trusted Entity Type:** AWS Service
3. Select **Service:** EC2
4. Click **Next** → Search and select permission: `AmazonS3FullAccess` (or `AmazonS3ReadOnlyAccess`)
5. Click **Next** → Enter **Role Name** (e.g., `EC2-S3-Role`)
6. Click **Create Role**

> **Note:** The role is created here but will be **attached to the EC2 instance** when we work on EC2 later.

---

### Scenario 2 — Lambda Stopping EC2 Instances

| | Detail |
|---|---|
| Trusted Entity | Lambda |
| Permissions | EC2 |
| Use Case | Lambda function needs to automatically stop EC2 instances at midnight |

**Steps to Create the Role:**
1. Go to IAM → **Roles** → Click **Create Role**
2. Select **Trusted Entity Type:** AWS Service
3. Select **Service:** Lambda
4. Click **Next** → Search and select permission: `AmazonEC2FullAccess`
5. Click **Next** → Enter **Role Name** (e.g., `Lambda-EC2-Role`)
6. Click **Create Role**

---

### Scenario 3 — Switch Role (Cross-Account Access)

**Use Case:** A person from another AWS account (e.g., a vendor or third-party) needs limited access to your AWS account — without creating an IAM user for them.

**Steps:**

**In YOUR account (the account being accessed):**
1. Go to IAM → **Roles** → Click **Create Role**
2. Select **Trusted Entity Type:** AWS Account
3. Select **Another AWS Account**
4. Enter the **other person's AWS Account ID** (12-digit number)
5. Click **Next** → Attach the appropriate permission (e.g., `AmazonS3ReadOnlyAccess`)
6. Click **Next** → Enter **Role Name** (e.g., `Vendor-S3-Role`)
7. Click **Create Role**
8. A **Switch Role URL** is generated — share this URL with the other person

**In the OTHER person's account (the account switching in):**
1. Log into their own AWS account
2. Click on their **user profile** (top-right) → **Switch Role**
3. Enter:
   - **Account:** Your account alias (e.g., `rearcloud`)
   - **Role:** The role name you created (e.g., `Vendor-S3-Role`)
4. Click **Switch Role**
5. They are now inside your account with only the permissions you defined

**To Revoke Access:**
- Delete the role → Access is immediately removed
- Or click **Revoke Active Sessions** to disconnect current sessions (access still remains until role is deleted)

### Role Rules (Reminder)

| Rule | Detail |
|---|---|
| One EC2 → One Role | Only one role can be attached to an EC2 at a time |
| One Role → Multiple EC2s | A role can be reused across many instances |
| Roles are mandatory for all services? | ❌ No — only needed when two services need to communicate |
| Role has ARN | ✅ Yes — every role has a unique ARN |

---

## 3. IAM Policies – Inline Policy Creation (Practicals)

### When to Create an Inline Policy

Use an inline (custom/customer-managed) policy when:
- AWS managed policies (Full Access / Read Access) are too broad
- You need **granular control** — specific actions on specific resources

### Example Requirement

> User **Aryan** should be able to:
> - `CreateUser`, `UpdateUser`, `ListUsers`, `GetUser`
> - `CreateGroup`, `UpdateGroup`, `ListGroups`, `GetGroup`
> - Only on **specific users** (e.g., Punkaj, Ramesh) and **specific groups** (e.g., AWSGroup)
> - Only when **MFA is authenticated**
> - Only from a **specific IP address**

---

### Steps to Create an Inline Policy (Visual Editor)

1. Go to IAM → **Policies** → Click **Create Policy**
2. Select **Visual** editor (no need to write JSON manually)

**Step 1 — Select Service:**
- Choose **IAM** (since we're giving IAM-level permissions)

**Step 2 — Select Actions:**

| Category | Actions to Select |
|---|---|
| **List** | `ListUsers`, `ListGroups` |
| **Read** | `GetUser`, `GetGroup` |
| **Write** | `CreateUser`, `UpdateUser`, `CreateGroup`, `UpdateGroup` |

> **Tip:** Using wildcards:
> - `list:*` = All list actions
> - `read:*` = All read actions
> - `list:*` + `read:*` = Equivalent to Read-Only Access

**Step 3 — Select Resources:**

For `UpdateUser`:
1. Click **Add ARN** under the User resource
2. Go to IAM → Users → Click on the specific user (e.g., Punkaj) → Copy the ARN
3. Paste the ARN in the resource field
4. Repeat for other users (e.g., Ramesh)

For `UpdateGroup`:
1. Click **Add ARN** under the Group resource
2. Type the group name (e.g., `AWSGroup`) — ARN is auto-generated

**Step 4 — Add Conditions (Optional but Important):**

| Condition | Purpose |
|---|---|
| **MFA authenticated = true** | User must log in with MFA to perform these actions |
| **Source IP = specific IP** | Actions can only be performed from a specific IP address |

> To find your IP address: Google "what is my IP" — use the public IP shown.

**Step 5 — Review:**
- Click **Next**
- Enter **Policy Name** (e.g., `AryanPolicy`)
- Click **Create Policy**

**Step 6 — Attach to User:**
1. Go to IAM → Users → Select Aryan
2. Click **Add Permissions** → **Attach Policies Directly**
3. Search for `AryanPolicy` → Select it → Click **Next** → **Attach**

---

### Understanding the Generated JSON

After creating the policy visually, click the **JSON** tab to see the auto-generated code:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "iam:CreateUser",
        "iam:UpdateUser",
        "iam:ListUsers",
        "iam:GetUser",
        "iam:CreateGroup",
        "iam:UpdateGroup",
        "iam:ListGroups",
        "iam:GetGroup"
      ],
      "Resource": [
        "arn:aws:iam::123456789012:user/Punkaj",
        "arn:aws:iam::123456789012:user/Ramesh",
        "arn:aws:iam::123456789012:group/AWSGroup"
      ],
      "Condition": {
        "Bool": { "aws:MultiFactorAuthPresent": "true" },
        "IpAddress": { "aws:SourceIp": "203.0.113.0/24" }
      }
    }
  ]
}
```

### Reading IAM Policies — Practice

When you see an IAM policy, ask yourself:

| Field | Question to Ask |
|---|---|
| `Effect` | Is this `Allow` or `Deny`? |
| `Action` | What actions are allowed/denied? (e.g., `s3:*` = S3 Full Access) |
| `Resource` | Which specific resource does this apply to? (`*` = all resources) |
| `Condition` | Any restrictions? (Region, IP, MFA, etc.) |

**Examples:**

| Policy Fragment | Meaning |
|---|---|
| `"ec2:*"` on `"*"` | EC2 Full Access to all resources |
| `"s3:*"` with `Deny` on `"arn:aws:s3:::con-*"` | Deny all S3 actions on any bucket starting with "con-" |
| `"ec2:*"` with condition `aws:RequestedRegion = ap-south-1` | EC2 Full Access, but only in Mumbai region |
| `"iam:AddUserToGroup"` on `"Developers"` and `"Operators"` | Can add users to only those two groups |

---

## 4. IAM Access Analyzer

### What it Does
Identifies two types of access issues in your account:

| Type | Description |
|---|---|
| **External Access** | Resources accessible by external AWS accounts (e.g., a role given to a third party) |
| **Internal Access** | Resources accessible by internal IAM users |
| **Unused Access** | Permissions given to users who never use them |

### Creating an Access Analyzer

1. Go to IAM → **Access Analyzer** → Click **Create Analyzer**
2. Choose type: **External Access** (free), Internal or Unused (fees apply)
3. Enter name (e.g., `ExternalAccessAnalyzer`)
4. Zone of trust: **Current Account**
5. Click **Create Analyzer**

> After creation, the analyzer scans your account and lists any external access findings (e.g., cross-account roles like the switch role created for Sampath).

> ⚠️ **Delete the analyzer after review** — while it's free, it's good practice not to leave unused resources running.

---

## 5. Other IAM Features

### Password Policy (Account Settings)

Go to IAM → **Account Settings** → **Edit Password Policy**

Customize rules for all IAM user passwords:
- Minimum length (up to 128 characters)
- Require uppercase, lowercase, numbers, special characters
- Password expiration period
- Prevent password reuse

### Security Token Service (STS)

- STS is the **backend service** that generates temporary tokens for IAM Roles
- You do not interact with STS directly — IAM Roles use it automatically
- Enables the "temporary access without credentials" concept

### Credentials Report

Go to IAM → **Credential Report** → Click **Download**

Downloads an Excel file containing for every IAM user:
- When the user was created
- Whether a password is set and when it was last used/changed
- Whether MFA is enabled
- Access key details and last usage

---

## 6. Organizations (Theory + Demo)

### What is AWS Organizations?

Used to manage **multiple AWS root accounts** from a single management account.

| Account Type | Description |
|---|---|
| **Management Account** | The account where Organizations is enabled; controls all member accounts |
| **Member Account** | Other root accounts that join the organization |

### How to Set Up Organizations

**In the Management Account:**
1. Go to **AWS Organizations**
2. By default it is **disabled** — click **Enable** (your account becomes the management account)
3. Go to **Add AWS Account** → **Invite an existing account**
4. Enter the **Account ID** of the account to invite
5. Add a message → Click **Send Invitation**

**In the Member Account:**
1. Check the root email inbox for the invitation email
2. Click **Accept** → **Join Organization**
3. The account now appears as a **Member Account**

**Permissions Control:**
- Management account controls member accounts using **SCPs (Service Control Policies)**
- Even root accounts can be restricted via SCPs

> ⚠️ **Do NOT enable Organizations on your free practice account** — it may move your account to a paid plan.

---

## 7. Identity Center (SSO) – Theory + Demo

### What is AWS Identity Center?

Enables **Single Sign-On (SSO)** — one set of credentials to access multiple AWS accounts.

- Requires **Organizations** to be set up first
- Must be **enabled** in the management account
- Creates **Federated Users** (not IAM users)

### How to Set Up Identity Center

1. In the **management account**, go to **AWS IAM Identity Center**
2. By default **disabled** — click **Enable**
3. Go to **Users** → **Add User**
   - Enter username, email, and other details
   - Choose: **Generate one-time password** (for demo) or **Send email**
4. Click through to **Create User**
5. A **one-time password** and **AWS Access Portal URL** are generated

**Assign Member Accounts to the User:**
1. Go to **AWS Accounts** (left panel)
2. Select the member account(s) to assign
3. Click **Assign Users or Groups**
4. Select the federated user → Click **Next**
5. Assign **Permission Sets** (like SCPs — define what the user can do in that account)
6. Click **Submit**

**User Login Experience:**
1. User opens the **AWS Access Portal URL**
2. Enters federated username + password (one-time password must be changed on first login)
3. Portal shows **all assigned AWS accounts**
4. User clicks on any account → **Automatically logged in** — no additional credentials needed

> This is **Single Sign-On** — one credential, access to N accounts.

### Permission Sets

Similar to inline policies — define what the federated user can do in the assigned account:
- Use AWS managed policies (e.g., `AmazonS3ReadOnlyAccess`)
- Or create custom inline permission sets

> ⚠️ **Do NOT enable Identity Center on your free practice account.**

---

## 8. Practical Tasks for Today

### Tasks You CAN Do (Free, Safe)

1. ☐ Create IAM Role — **Scenario 1:** Trusted Entity = EC2, Permission = S3
2. ☐ Create IAM Role — **Scenario 2:** Trusted Entity = Lambda, Permission = EC2
3. ☐ Create IAM Role — **Scenario 3 (Switch Role):** Trusted Entity = another AWS Account ID (from a friend), Permission = S3 ReadOnly
4. ☐ Give your friend your Switch Role URL → Ask them to log in using **Switch Role**
5. ☐ Create IAM user `test-user-1` with **IAM Full Access**
6. ☐ Create IAM user `test-user-2` with **IAM Read-Only Access**
7. ☐ Log in as `test-user-1` → Verify what actions are possible
8. ☐ Log in as `test-user-2` → Verify you **cannot** create IAM users
9. ☐ Create IAM user `test-user-3` with a **custom inline policy** allowing:
   - `CreateUser`, `UpdateUser`, `ListUsers`, `GetUser`
   - `CreateGroup`, `UpdateGroup`, `ListGroups`, `GetGroup`
10. ☐ Log in as `test-user-3` → Test what actions are allowed and blocked
11. ☐ Create an **External Access Analyzer** → Review findings → **Delete it**
12. ☐ Read and interpret a few sample IAM policies from the AWS documentation
13. ☐ Delete all test users and test roles when done

### Tasks You Must NOT Do (Will Affect Billing)

- ❌ Do NOT enable **AWS Organizations**
- ❌ Do NOT enable **AWS Identity Center**
- ❌ Do NOT create a second root account for organizations testing

---

## 9. Summary

| Topic | Key Takeaway |
|---|---|
| IAM Role — EC2 to S3 | Trusted Entity: EC2, Permission: S3 — attach role to EC2 instance |
| IAM Role — Lambda to EC2 | Trusted Entity: Lambda, Permission: EC2 — attach role to Lambda |
| Switch Role | Cross-account access without IAM users; uses account ID + role name |
| Revoke Sessions | Disconnects active sessions; does NOT remove access — delete role to remove access |
| Inline Policy | Visual editor → select service, actions, resources, conditions → JSON auto-generated |
| Policy JSON | Effect (Allow/Deny) + Action + Resource + Condition |
| `service:*` | Full access to that service |
| `list:*` + `read:*` | Read-Only Access pattern |
| Conditions | MFA = true, SourceIP, RequestedRegion — restrict how/where actions are performed |
| Access Analyzer | Finds external, internal, and unused access; delete after review |
| Credentials Report | Excel download with all IAM user security details |
| STS | Backend token service used by IAM Roles — you don't interact with it directly |
| Organizations | Manage multiple root accounts; management + member accounts; uses SCPs |
| Identity Center | SSO across multiple accounts; federated users; one login → N accounts |
| Do NOT enable | Organizations and Identity Center on your free practice account |
