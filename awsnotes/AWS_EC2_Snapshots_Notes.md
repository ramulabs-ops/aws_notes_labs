# AWS Notes: EC2 – Snapshots

---

## 1. Quick Recap – EC2 States

When you launch, stop, or terminate an EC2 instance, it passes through specific states:

| Action | States |
|---|---|
| Launch / Start | **Pending** → **Running** |
| Stop | **Stopping** → **Stopped** |
| Terminate | **Shutting Down** → **Terminated** |

---

## 2. What is a Snapshot?

A **Snapshot** is a **point-in-time copy (backup) of a volume**.

- Whatever data exists in the volume at the moment you take the snapshot is captured.
- Snapshots are taken from **EBS volumes**.
- If the volume data changes after the snapshot, the snapshot is **not automatically updated** — you need to take a new snapshot.

> **Analogy:** Taking a photo — if someone changes their pose, the earlier photo still shows the old pose. You need to take a new photo to capture the new pose.

---

## 3. Snapshots – Key Concepts

### Creation Flow

```
EBS Volume  →  Snapshot (backup)  →  New EBS Volume  →  Attach to EC2 Instance
```

- **EBS Snapshots** are created from **EBS Volumes**.
- **EBS Volumes** are created from **EBS Snapshots**.
- You **cannot** attach a snapshot directly to an EC2 instance.
- You **cannot** log into or use a snapshot directly.
- To restore data from a snapshot → create a volume from it → attach to an EC2 instance.

### ISV Volumes

- **ISV (Instance Store Volumes)** are created from a **template stored in S3** (managed by AWS — you don't need to worry about it).

---

## 4. Snapshot Storage & Visibility

- Snapshots are **stored in S3** (AWS-managed — you don't need to access S3 directly).
- Snapshots are **visible from the EC2 console**.
- Snapshots do **not** belong to any specific Availability Zone.
- Snapshots are **Regional** — they belong to the region where they were created.

---

## 5. Snapshot Properties

| Property | Detail |
|---|---|
| **Availability Zone** | None — snapshots have no AZ |
| **Scope** | Regional |
| **Default Visibility** | **Private** |
| **Can be made Public?** | Yes, if required |
| **Shareable?** | Yes — across accounts using AWS Account ID |
| **Copyable to another region?** | Yes |

> Snapshots are **private by default** — your data is not exposed publicly unless you explicitly make it public.

---

## 6. Incremental Backups

- The **first snapshot** is a full backup of the entire volume size (e.g., 50 GB volume → 50 GB snapshot).
- Subsequent snapshots are **incremental** — only modified or changed data is stored, not the full volume again.
- This saves storage cost significantly for frequent backups.
- When you restore, AWS automatically assembles the full data for you.

> **Note:** You are billed for the **volume size**, not just the used data. If your volume is 50 GB but you only have 20 GB of data, the snapshot is still 50 GB.

---

## 7. Copying Snapshots

### Across Regions (Same Account)

- Snapshots are regional by default.
- To use a snapshot in another region, you must **copy** it to that region.
- **Volumes cannot be moved directly between regions** — you must use a snapshot.

### Across AWS Accounts

- Snapshots can be **shared from one AWS account to another** using the target **AWS Account ID**.

**Use Case Example:**
- Engineer A sets up an EC2 instance with 10 software packages installed in Mumbai region.
- Engineer B needs the same setup in Ireland region.
- Solution: A takes a snapshot → copies it to Ireland → B creates a volume from it → attaches to EC2.

---

## 8. Moving Volumes Between Availability Zones

Volumes **cannot be moved directly** between Availability Zones. Use snapshots:

```
Volume (AZ: 1a)
    ↓ Create Snapshot
Snapshot (no AZ)
    ↓ Create Volume in target AZ
Volume (AZ: 1b)
    ↓ Attach to EC2 in 1b
```

This process is called a **Cross Task** in practicals — moving a volume from one AZ to another using a snapshot.

---

## 9. EBS Snapshot Tiers

| Tier | Description | Can Create Volume Directly? |
|---|---|---|
| **Standard (Default)** | Active, frequently used snapshots | ✅ Yes |
| **Archive** | Cheaper storage for unused/rarely accessed snapshots | ❌ No — must restore to Standard first |

- By default, snapshots are in the **Standard tier**.
- If a snapshot is not being used for months, move it to the **Archive tier** to reduce costs.
- Restoring from Archive back to Standard is **billable**.

---

## 10. Recycle Bin

- By default, when a snapshot is deleted, it is **permanently gone**.
- **Recycle Bin** is a feature that can temporarily retain deleted snapshots so you can recover them.
- **Disabled by default** — you must create a rule to enable it.

### Creating a Recycle Bin Rule

Two options for which snapshots to protect:

| Option | Description |
|---|---|
| **All Resources** | Any deleted snapshot goes to Recycle Bin |
| **Based on Tags** | Only snapshots with specific tags go to Recycle Bin |

- **Retention Period:** Minimum **1 day**, Maximum **1 year**.
- Snapshots can be recovered from Recycle Bin anytime within the retention period.

---

## 11. Fast Snapshot Restore (FSR)

- When creating a volume from a large snapshot (e.g., 1 TB), it can take time before the volume is fully usable.
- **FSR (Fast Snapshot Restore)** eliminates this initialization delay — the volume is immediately ready to use at full performance.
- Useful when you need **low latency on first use** of a restored volume.
- **Billable** feature — enable only when needed.

---

## 12. Snapshot Encryption

- By default, **volumes are not encrypted**.
- Two types of encryption in AWS:
  - **Encryption in Transit** — data moving over the network; enabled using HTTPS certificates via **ACM (Amazon Certificate Manager)**.
  - **Encryption at Rest** — data stored on disk; uses **KMS (Key Management Service)**.

- Volumes use **Encryption at Rest** → managed via **KMS**.
- Default KMS key for EBS: **`aws/ebs`**
- KMS provides default keys for every AWS service (e.g., `aws/s3`, `aws/rds`, `aws/efs`).

### Encryption Inheritance Rules

| Source | Destination |
|---|---|
| Volume **not encrypted** | Snapshot is also **not encrypted** |
| Volume **encrypted** | Snapshot is also **encrypted** |
| Snapshot **not encrypted** → copy with encryption enabled | Destination is **encrypted** |

> To encrypt a non-encrypted snapshot: use the **Copy** option and enable encryption during the copy.

> **Note:** Encryption adds a slight performance overhead due to the extra encryption/decryption layer.

---

## 13. Snapshot Lock

Snapshot Lock prevents snapshots from being **modified or deleted**.

Two modes:

| Mode | Description |
|---|---|
| **Governance Mode** | Snapshot is locked for a set period, but can be **unlocked anytime** by authorized users |
| **Compliance Mode** | Snapshot is locked for a set period and **cannot be unlocked** until the period expires (cooling period must pass) |

---

## 14. Data Lifecycle Manager (DLM)

**DLM (Data Lifecycle Manager)** automates the creation and deletion of snapshots — no need to write Lambda functions manually.

### Key Features

- Automatically takes snapshots of volumes at a specified **time interval** (e.g., every day at midnight).
- Uses **tags** to identify which volumes to back up (e.g., out of 50 volumes, back up only the 20 tagged ones).
- Supports a **retention period** — automatically deletes older snapshots after a set number of days, keeping only the latest N snapshots.

### How It Works

1. Tag the volumes you want to back up.
2. Create a DLM rule specifying:
   - Target tag
   - Backup frequency (e.g., daily)
   - Retention period (e.g., keep last 7 snapshots)
3. DLM automatically takes snapshots and cleans up old ones.

---

## 15. Summary

| Concept | Key Takeaway |
|---|---|
| Snapshot | Point-in-time backup of an EBS volume |
| Created from | EBS Volume |
| Used to create | EBS Volume |
| Direct use | Cannot attach or log into a snapshot directly |
| Storage | Stored in S3 (AWS-managed); visible in EC2 console |
| Availability Zone | None — snapshots have no AZ |
| Scope | Regional |
| Default visibility | Private |
| Shareable | Yes — across regions and accounts |
| Incremental backups | Only changed data is stored after first full snapshot |
| Snapshot Tiers | Standard (default, active) and Archive (cheaper, needs restore) |
| Recycle Bin | Disabled by default; recovers deleted snapshots; retention 1 day–1 year |
| FSR | Fast Snapshot Restore — immediate volume usability; billable |
| Encryption | Not enabled by default; uses KMS (`aws/ebs` key); inherited from source |
| Snapshot Lock | Governance (unlockable) or Compliance (locked until period ends) |
| DLM | Automates snapshot creation and deletion using tags and retention rules |
| Cross AZ/Region | Use snapshot to move volumes across AZs or copy to another region |
| ISV volumes | Created from a template stored in S3 (AWS-managed) |
