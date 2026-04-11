# AWS Notes: EC2 – AMI (Images) & Key Pairs

---

## 1. What is an AMI?

**AMI (Amazon Machine Image)** is a **copy (backup) of an entire EC2 instance**, including its volumes.

- Also called: **Image**, **Template of the OS**, **Copy of the OS**
- Snapshots = backup of individual volumes
- AMI = backup of the **entire EC2 instance** (all volumes included)

| Backup Type | Scope |
|---|---|
| **Snapshot** | Backup of an individual volume |
| **AMI** | Backup of the entire EC2 instance (includes all volumes) |

---

## 2. AMI – Key Concepts

### How AMI Works

```
Base AMI (from AWS)
    ↓ Launch EC2 Instance
EC2 Instance (install OS + apps)
    ↓ Create AMI
Custom AMI
    ↓ Launch multiple EC2 Instances
New EC2 Instances (with OS + apps pre-installed)
```

- When you create an AMI from an EC2 instance, AWS **automatically creates snapshots** for each volume attached to that instance.
- If an EC2 instance has 2 volumes → **2 snapshots** are created automatically alongside the AMI.
- One snapshot contains the **OS** (from root volume), another contains **data** (from additional volume).
- From a snapshot that contains an OS, you can create either a **volume** or an **AMI**.

### Can You Use an AMI Directly?

- You **cannot** attach or log into an AMI directly.
- To use an AMI, you **launch an EC2 instance** from it.
- From **one AMI**, you can launch **multiple EC2 instances**.

### Do You Need to Stop EC2 to Create an AMI?

- **Not required**, but **recommended** for data consistency — especially if customers are actively writing data when the image is taken.
- In production environments, AMIs can be taken without stopping the instance.

### Does Modifying EC2 Update the AMI?

- **No.** An AMI is a point-in-time copy. Changes made to the EC2 instance after the AMI was created are **not reflected** in the existing AMI. You must create a new AMI.

---

## 3. Types of AMIs

### 3.1 AWS Predefined AMIs (Base / Source AMIs)

- AWS provides **predefined AMIs** with plain OS installations.
- Available in the **AMI Catalog**.
- **Windows:** Windows Server 2019, 2022, 2025, etc. (server-side OS only — not Windows 10/11)
- **Linux flavors:** Amazon Linux 2023, Red Hat, Ubuntu, CentOS, etc.
- These are plain OS images — no additional applications installed.

### 3.2 Custom AMIs

- Created by **you (the customer)** after customizing an EC2 instance.
- Example: Launch EC2 → install Tomcat/Nginx/Apache → create AMI → share with team.
- All configuration and installed software is included in the custom AMI.
- **Reusable** — team members can launch pre-configured EC2 instances without manual setup.

### 3.3 AWS Marketplace AMIs

- Third-party vendors publish AMIs with pre-installed, pre-configured software.
- You can **purchase** these AMIs from the **AWS Marketplace**.
- Example: A vendor creates an EC2 with their software fully set up and sells it as an AMI.

---

## 4. AMI Properties

| Property | Detail |
|---|---|
| **Scope** | Regional |
| **Availability Zone** | None — AMIs have no AZ |
| **Default Visibility** | **Private** |
| **Can be made Public?** | Yes, if required |
| **Shareable?** | Yes — across accounts using AWS Account ID |
| **Copyable across regions?** | Yes |
| **Storage** | Stored in S3 (AWS-managed) |
| **Reusable?** | Yes — one AMI can launch multiple EC2 instances |

> **Default rule in AWS:** Resources are **private by default**. Make public only if explicitly required.

---

## 5. AMI Backed by EBS vs Instance Store

- AMIs are backed by either **EBS volumes** or **Instance Store volumes (ISV)**.
- **EBS-backed AMIs** (most common):
  - You can stop, start, reboot, and terminate the EC2 instance.
  - Data persists across stop/start.
- **ISV-backed AMIs:**
  - You **cannot stop** the EC2 instance — only terminate.
  - If stopped, the OS (root volume) would be lost.
- **Recommendation:** Always use **EBS-backed AMIs** for standard workloads.

---

## 6. EC2 Image Builder

**EC2 Image Builder** is a feature that **automates the creation of AMIs** — no need to manually launch EC2 instances and create images.

### How It Works

1. Define a **pipeline** (sequence of steps):
   - Create EC2 instance
   - Install software / apply configuration
   - Run automated tests
   - Create AMI
2. Run the pipeline → AMI is produced automatically.

### Golden AMIs

- AMIs created through **EC2 Image Builder** are called **Golden AMIs**.
- These are standardized, tested, and production-ready images.
- Used when teams need to generate AMIs automatically at regular intervals (e.g., every time new code or software is deployed).

---

## 7. Key Pairs

### What is a Key Pair?

A **Key Pair** is used to **retrieve the password** of an EC2 instance.

- It is a combination of a **Public Key** and a **Private Key**.
- **Public Key** → stored with **AWS**
- **Private Key** → downloaded and kept by **you (the customer)**

The private key file has the extension: **`.pem`**  
Also called: **PEM file**, **private key**, or **key pair**

> By default, **no key pairs exist** in AWS — you must create them.

### How Password Retrieval Works

1. While launching an EC2 instance, **attach the PEM file** (key pair) to it.
2. Once attached, **you cannot change** the PEM file for that EC2 instance.
3. To retrieve the password: upload the PEM file → AWS matches it with its public key → password is revealed on the console.
4. Each EC2 instance has a **unique password**, even if multiple instances share the same PEM file.

> If the PEM file is lost, it is **gone permanently** — keep it safe and make copies.

---

## 8. Default Usernames

| OS | Default Username |
|---|---|
| **Windows** | `administrator` |
| **Linux (most distros)** | `ec2-user` |
| **Ubuntu** | `ubuntu` |

---

## 9. Connecting to EC2 Instances

### Windows EC2 Instances

| Item | Detail |
|---|---|
| Protocol | **RDP (Remote Desktop Protocol)** |
| Port | **3389** |
| Tool | **Remote Desktop Connection** (built into Windows) |
| Steps | Enter IP address → Connect → Use `administrator` + retrieved password |

### Linux EC2 Instances

| Item | Detail |
|---|---|
| Protocol | **SSH (Secure Shell)** |
| Port | **22** |
| Primary Tool | **MobaXterm** (supports PEM file directly — recommended) |
| Alternative Tool | **PuTTY** (does NOT support PEM — requires PPK file) |

#### PuTTY vs MobaXterm

| Tool | Supports PEM? | Notes |
|---|---|---|
| **PuTTY** | ❌ No | Requires PPK file |
| **PuTTYgen** | — | Converts PEM → PPK |
| **MobaXterm** | ✅ Yes | Most commonly used; multi-purpose |

---

## 10. Key Pair Best Practices

### One vs Many Key Pairs

- **One key pair for all instances** → risky. If the PEM file is lost, you lose access to everything.
- **One key pair per instance** → unmanageable at scale (400 instances = 400 PEM files).
- **Best practice:** Create **one key pair per team or environment**.

**Example:**

| Team | Key Pair |
|---|---|
| DevOps (50 machines) | `devops.pem` |
| Developers (50 machines) | `developer.pem` |
| Testers (50 machines) | `tester.pem` |

- One PEM file can be **attached to multiple EC2 instances**.
- One EC2 instance can have only **one PEM file attached**.

### Shared Password Problem & Active Directory Solution

When many users need to log in to EC2 instances:

- Sharing the PEM file gives users **admin-level access** — not safe.
- Having all users call admin for the password is **not scalable**.

**Solution: Active Directory (AWS Directory Service)**

1. Create **domain users** in Active Directory (AWS Directory Service).
2. **Join EC2 instances** to the Active Directory domain.
3. Each user logs in with their **own username and password** — no PEM file needed.
4. The admin never needs to share the PEM file or manually provide passwords.

> Changing the `administrator` password manually breaks PEM-based password retrieval. Do not change the default `administrator` password.

---

## 11. Summary

| Concept | Key Takeaway |
|---|---|
| AMI | Backup of the entire EC2 instance (OS + data volumes) |
| Snapshot | Backup of an individual volume |
| AWS Predefined AMIs | Plain OS images; available in AMI Catalog |
| Custom AMI | Created by customer after configuring EC2; reusable |
| Marketplace AMI | Vendor-published AMIs with pre-installed software |
| AMI Scope | Regional; no AZ; private by default |
| AMI Storage | Stored in AWS S3 (managed by AWS) |
| AMI → Snapshots | Creating AMI auto-creates one snapshot per volume |
| EBS-backed AMI | Supports stop/start/reboot/terminate |
| ISV-backed AMI | Can only terminate (not stop) |
| EC2 Image Builder | Automates AMI creation via pipelines |
| Golden AMI | AMIs produced by EC2 Image Builder |
| Key Pair | Combination of public key (AWS) + private key (customer) |
| PEM file | Private key file; downloaded once; cannot be recovered if lost |
| Purpose of Key Pair | Retrieve EC2 instance password |
| Key Pair change | Cannot change PEM file once attached to EC2 instance |
| Windows connection | RDP, port 3389, Remote Desktop Connection tool |
| Linux connection | SSH, port 22, MobaXterm (PEM) or PuTTY (PPK) |
| Default usernames | Windows: `administrator`; Linux: `ec2-user`; Ubuntu: `ubuntu` |
| Best practice | One key pair per team/environment, not per machine |
| Active Directory | Use AWS Directory Service for multi-user login without sharing PEM |
