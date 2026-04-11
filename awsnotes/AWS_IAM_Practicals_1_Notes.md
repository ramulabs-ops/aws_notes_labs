# AWS Notes: IAM – Practicals 1 (Console Tour, Users, Groups, MFA, Access Keys)

---

## 1. AWS Console Overview

### Logging In

- **Root User login:** Use email + password (no account alias needed)
- **IAM User login:** Use Account ID **or Account Alias** + IAM username + password + MFA code
- Always use **IAM user** for daily activities — never root

### Console Layout

| Element | Description |
|---|---|
| **Header** | Black bar at the top — always visible |
| **Footer** | Bottom of the page — nothing important here |
| **AWS Logo** (top-left) | Click to return to the home/landing page |
| **Home Page / Landing Page** | The first screen after login |
| **Search Box** | Fastest way to navigate to any service (e.g., type "IAM", "EC2", "S3") |
| **Grid Icon** | Lists all services by category — rarely used; use search instead |
| **Notifications (Bell)** | AWS account alerts and billing warnings |
| **Support** | Create support tickets (Basic plan = free, account-related issues only) |
| **Settings** | Switch between light/dark mode |
| **Regions** | Select your nearest region (India → **Mumbai / ap-south-1**) |
| **User Profile** | Shows Account ID, alias, active IAM user, switch role option |

### Important Console Features

#### Amazon Q
- AWS's built-in AI assistant (similar to ChatGPT)
- Provides **suggestions and solutions** for AWS errors — does NOT fix things automatically
- Useful when you encounter errors in the console

#### CloudShell
- **Browser-based AWS CLI** — run AWS CLI commands directly from the browser
- No need to launch an EC2 instance or install AWS CLI locally
- Use when you need to quickly run a CLI command without setup

#### Regions
- Always select the region **nearest to you**
  - India: **Mumbai (ap-south-1)**
  - US: North Virginia, Ohio, California, Oregon
  - Singapore: ap-southeast-1
- New AWS services are released first in **North Virginia (us-east-1)**
- Do **not** enable unnecessary regions

#### Multi-Session Support
- By default, one browser can only be logged into one AWS account at a time
- Enable **Multi-Session Support** from the user profile to run multiple accounts in different tabs (not required for most use cases)

---

## 2. IAM Dashboard

Navigate to IAM: Search "IAM" in the search box → Click IAM

- IAM is **Global** — confirmed by "Global" shown in the region selector (all regions are locked)
- The **IAM Dashboard** shows:
  - Security recommendations (MFA status for root, IAM users, unused keys)
  - Quick access to Users, Groups, Roles, Policies, Identity Providers, Access Analyzer, Credentials Report

### Security Recommendations (AWS Best Practices)

Your account is secure when all three are satisfied:
1. ✅ Root user has MFA enabled
2. ✅ IAM user(s) have MFA enabled
3. ✅ No unnecessarily created access keys

---

## 3. Creating an Account Alias

**Why?** The AWS Account ID is a 12-digit number — difficult to remember for login. An alias is a friendly, memorable name.

**Steps:**
1. Go to IAM Dashboard
2. Click **Create Alias** (next to Account ID)
3. Enter your alias name (e.g., `rearcloud`)
   - Must be unique across all AWS accounts
   - Use names, not numbers — easier to remember
   - Example: `yourname-cloud`, `yourname-aws`
4. Click **Create Alias**

**Result:** A new login URL is generated called the **IAM User Sign-In Link**

```
https://<your-alias>.signin.aws.amazon.com/console
```

### IAM User Sign-In Link Rules

| Rule | Detail |
|---|---|
| Link is the same for | **All IAM users** in the same account |
| What differs per user | Username and password |
| How many sign-in links per account | Only **one** — based on the account alias |
| Should you bookmark it? | ✅ Yes — press **Ctrl+D** to bookmark |

> **Bookmark this URL** — you won't need to search Google every time you log in.

---

## 4. Creating IAM Users

**Steps:**
1. Go to IAM → **Users** → Click **Create User**
2. Enter **User Name** (use your own name or team member's name)
3. Check ✅ **Provide user access to the Amazon Management Console**
4. Choose password type:
   - **Auto-generated** — a complex random password is created
   - **Custom password** — you set the password yourself
5. Check ✅ (or uncheck) **User must create a new password at next sign-in**
   - In real companies: ✅ Check this — so admins don't know the user's password
   - For your own practice account: ☐ Uncheck this
6. Click **Next**
7. Set Permissions — select **Attach policies directly**
8. Search for and select the policy (e.g., `AdministratorAccess`)
9. Click **Next** → Add optional tags → Click **Create User**

### After Creating a User

You'll see:
- **IAM User Sign-In Link** — same for all users
- **Username** — unique per user
- **Password** — visible **only once** — copy it or download the CSV file

**How to share credentials with the new user:**
- **Copy** the credentials manually
- **Download CSV** — an Excel file with username, password, and sign-in link
- **Email** — drafts an email automatically with login instructions

---

## 5. Managing IAM User Permissions

### Add Permissions
1. Go to IAM → Users → Select the user
2. Click **Permissions** tab → **Add Permissions**
3. Choose **Attach policies directly**
4. Search for and select the policy → Click **Next** → **Attach**

### Remove Permissions
1. Go to the user's **Permissions** tab
2. Select the policy → Click **Remove** → Confirm

### Policy Types Visible in Console
| Box Color | Policy Type |
|---|---|
| **Orange (AWS logo)** | AWS Managed Policy |
| **No AWS logo** | Customer Managed (Inline) Policy |

### Filter Policies By
- **AWS managed** — predefined by AWS
- **Customer managed** — created by you
- **AWS managed job function** — role-based policies (e.g., `DatabaseAdministrator`, `NetworkAdministrator`, `ViewOnlyAccess`)

---

## 6. Manage Console Access

Go to IAM → Users → Select user → **Security Credentials** tab → **Manage Console Access**

| Action | When to Use |
|---|---|
| **Reset Password** | User forgot their password |
| **Disable Console Access** | User on long leave or resigned — prevents login without deleting the user |
| **Revoke Active Sessions** | Log out user from all devices/browsers immediately |

> To re-enable: Go back to Manage Console Access and enable it again.

---

## 7. Creating IAM Groups

**Why?** Manage permissions for multiple users at once — assign a policy to a group, all members inherit it.

**Steps:**
1. Go to IAM → **User Groups** → Click **Create Group**
2. Enter **Group Name** (e.g., `AWSGroup`, `DevOpsGroup`)
3. Add users to the group (optional at creation time)
4. Attach **Permissions** at the group level
5. Click **Create Group**

### Managing Groups
- **Add user to group:** Open the group → Users tab → Add users
- **Remove user from group:** Open the group → Select user → Remove
- **Add user via user profile:** Go to Users → Select user → Groups tab → Add to group

### Group Rules (Reminder)
| Rule | Detail |
|---|---|
| Group under group | ❌ Not possible |
| One user → multiple groups | ✅ Yes |
| Max policies per user/group | **10** |
| Keys assignable to groups | ❌ No — keys are user-specific only |

### Practice Task
- Attach **11 policies** to a user and observe the error message
- Check if the 10-policy limit counts policies from groups + directly attached, or only one of them

---

## 8. Setting Up MFA (Multi-Factor Authentication)

### Prerequisites
- Install **Google Authenticator** on your mobile phone (available on Play Store / App Store)

### Set Up MFA for an IAM User

1. Go to IAM → Users → Select the user
2. Go to **Security Credentials** tab
3. Click **Assign MFA Device**
4. Enter a **Device Name** (e.g., `iam-username` — helps identify which account the code belongs to)
5. Select **Authenticator App** → Click **Next**
6. Click **Show QR Code**
7. Open Google Authenticator on your phone → Tap **+** → **Scan QR Code**
8. Enter **two consecutive MFA codes** from the app into the console
9. Click **Add MFA**

> **Important:** Take a screenshot of the QR code and save it. If your phone is lost or the app is deleted, you will be locked out of your account.

### MFA — How Many to Configure
| Account Type | MFA Needed? |
|---|---|
| Root User | ✅ Yes |
| Every IAM User | ✅ Yes |

**Total MFA codes in Google Authenticator:** One per account/user (root + each IAM user)

### If MFA Phone is Lost
1. Try to log in → Click **Troubleshoot signing in**
2. If you cannot recover, go to AWS **Support Center** and create a ticket to remove MFA

### Set Up MFA for Root User (Self-Exploration Task)
- Log in as root → Go to **Security Credentials** (from the user profile dropdown)
- Look for the MFA section and assign an MFA device using the same steps above

---

## 9. Access Keys (Programmatic Access)

### Creating Access Keys
1. Go to IAM → Users → Select the user
2. Go to **Security Credentials** tab
3. Click **Create Access Key**
4. Select use case: **CLI** (Command Line Interface)
5. Click **Next** → Add optional description tag → **Create**
6. **Copy or download** the Access Key and Secret Key immediately

> The **Secret Key is visible only once** — if you miss it, delete and recreate the key.

### Managing Access Keys

| Action | How |
|---|---|
| **Deactivate** | Select the key → Click **Deactivate** (temporarily disables access) |
| **Activate** | Select the key → Click **Activate** (re-enables) |
| **Delete** | Select the key → Click **Delete** (permanent) |

### Access Key Rules (Reminder)
| Rule | Detail |
|---|---|
| Max keys per IAM user | **2 sets** |
| Secret Key visibility | **Once only** — download immediately |
| Keys for root user | ❌ Never create |
| Share keys with others | ❌ Never |
| Rotate keys | ✅ Every few months |

---

## 10. Access Advisor

Go to IAM → Users → Select user → **Access Advisor** tab

- Shows all services the user has **permissions for**
- Shows the **last time** each service was accessed
- If a service shows **"Not accessed"** — the user likely doesn't need that permission → Remove it

---

## 11. Practical Tasks (Complete These at Home)

### Step-by-Step Checklist

1. ☐ Log in to your **root account**
2. ☐ Go to IAM → Create an **Account Alias** (e.g., `yourname-aws`)
3. ☐ **Bookmark** the IAM User Sign-In Link (Ctrl+D)
4. ☐ Create your own **IAM user** with `AdministratorAccess` policy
5. ☐ Set up **MFA** for your IAM user (Google Authenticator)
6. ☐ Set up **MFA** for your root user (via Security Credentials in profile menu) ← *Explore this yourself*
7. ☐ **Sign out** of root account
8. ☐ **Log in** using your new IAM user from now on — never use root for daily activities
9. ☐ Create a **test IAM user** (e.g., `test-user-1`) — do NOT give admin access to this one
10. ☐ Attach **11 managed policies** to the test user → Note the error message
11. ☐ Check if 10-policy limit includes group-level + directly attached (or only direct)
12. ☐ Create **2-3 IAM Groups** with different permissions
13. ☐ Add and remove users from groups
14. ☐ **Disable console access** for a test user → Try logging in → Note the error
15. ☐ **Reset** the test user's password → Try logging in with new password
16. ☐ Create **Access Keys** for the test user
17. ☐ **Deactivate** and then **Delete** the access keys
18. ☐ Try to create a **3rd access key** → Note the error
19. ☐ Check **Access Advisor** for a user
20. ☐ Explore **group-in-group** to confirm it is not possible
21. ☐ **Delete** all test users and groups created for practice
22. ☐ **Sign out** when done

> **Do each task twice** — first time carefully, second time confidently from memory.

---

## 12. Summary

| Topic | Key Takeaway |
|---|---|
| Console login | IAM User → use Account Alias + username + password + MFA |
| Account Alias | Friendly name for 12-digit Account ID; unique globally |
| IAM User Sign-In Link | Same for all users in the account; only username/password differ |
| CloudShell | Browser-based CLI; run AWS commands without installing AWS CLI |
| Amazon Q | AWS AI assistant; gives suggestions, does not fix issues |
| Create IAM User | Username → Console access → Password → Permissions → Tags → Create |
| Manage Console Access | Reset password / Disable access / Revoke active sessions |
| IAM Groups | Assign policies to groups; users inherit group permissions |
| MFA Setup | Google Authenticator; scan QR code; enter 2 consecutive codes |
| MFA for root | Must be set up separately via Security Credentials |
| Access Keys | Created per user; max 2 sets; secret key visible once only |
| Deactivate vs Delete | Deactivate = temporary disable; Delete = permanent |
| Access Advisor | Shows service permissions and last access time |
| Daily login | Always use IAM user — never root |
