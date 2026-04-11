# AWS Notes: EC2 – Volumes (EBS & Instance Store)

---

## 1. Quick Recap of Previous Topics

| Topic | Key Point |
|---|---|
| EC2 | Resizable compute service; regional |
| Billing | Per hour; 750 free hours/month |
| On-Demand | Fixed price, pay per hour, no commitment |
| Reserved Instances | 1–3 year commitment; up to 72% discount; Standard RI or Convertible RI |
| Spot Instances | Bidding/auction model; up to 90% discount; can lose instances |
| Dedicated Host | Book entire physical machine; control on instance placement |
| Dedicated Instances | Dedicated hardware; no placement control |
| Capacity Reservation | Pre-reserve capacity in a specific AZ |
| Savings Plan | Flexible long-term commitment; high discount |
| Instance Type | Combination of CPU + Memory; use **t3.micro** for practice |
| Scalability | Achieved by changing instance type; must **stop** the EC2 first |
| Burstable Performance | CPU credits; billable feature |

---

## 2. EC2 Volumes – Overview

Every EC2 instance has volumes (virtual hard disks). There are two categories:

- **Root Volume** – Contains the Operating System (OS)
- **Additional Volume** – Contains application data

Volumes are classified into **two types**:

| Type | Full Name | Persistence |
|---|---|---|
| **EBS Volumes** | Elastic Block Storage | Persistent (Permanent) |
| **ISV / Instance Store Volumes** | Instance Store Volumes (also called Ephemeral Storage) | Temporary |

---

## 3. EBS Volumes (Elastic Block Storage)

- **Persistent storage** – data is NOT lost when you stop and start the EC2 instance.
- EBS is **centralized storage** — volumes are created separately and attached to EC2 instances.
- **Billable** — you are charged for the storage provisioned.
- Maximum size: **16 TB** (except IO1/IO2 which support up to **64 TB**).
- Default sizes on launch:
  - **Windows** → 30 GB
  - **Linux** → 8 or 10 GB

---

### 3.1 Types of EBS Volumes

There are **5 types** of EBS volumes:

| Type | Shortcut | Disk | Use Case |
|---|---|---|---|
| **General Purpose** | GP2, GP3 | SSD | Normal/general workloads; default volume |
| **Provisioned IOPS** | IO1, IO2 | SSD | Extreme high performance (e.g., databases) |
| **Throughput Optimized** | ST1 | HDD | Frequently accessed data at cheaper price |
| **Cold** | SC1 | HDD | Infrequently accessed data at cheaper price |
| **Magnetic** | Standard | HDD | Legacy/old; lowest performance |

> **Memory tip (sing it):** GP2 → GP3 → IO1 → IO2 → ST1 → SC1 → Standard

**SSD types** (faster): GP2, GP3, IO1, IO2  
**HDD types** (slower, cheaper): ST1, SC1, Standard

---

### 3.2 IOPS (Input/Output Per Second)

- **IOPS** = Input Output Per Second — measures how fast data is read/written.
- More IOPS = better performance = higher cost.
- IOPS is **configurable** (you manually specify the value) for: **IO1, IO2, and GP3**
- For **GP2**, IOPS is automatically assigned by AWS in a **1:3 ratio** (e.g., 10 GB → 30 IOPS, 100 GB → 300 IOPS).
- IO1/IO2 support up to **80,000 IOPS**.

---

### 3.3 Default Volume Types on Launch

| OS | Default Root Volume Type |
|---|---|
| **Windows** | GP2 |
| **Linux** | GP3 |

---

### 3.4 Root Volume vs Additional Volume – Supported Types

| Volume | Supported Types |
|---|---|
| **Root Volume** | GP2, GP3, IO1, IO2, Standard |
| **Root Volume (NOT supported)** | ST1, SC1 |
| **Additional Volume** | All types (GP2, GP3, IO1, IO2, ST1, SC1, Standard) |

---

### 3.5 Multi-Attach

- Normally, **one EBS volume cannot be attached to multiple EC2 instances** simultaneously.
- **Exception:** **IO1 and IO2** volumes support **Multi-Attach**.
- With Multi-Attach, one IO1/IO2 volume can be attached to up to **16 EC2 instances** at the same time.
- All instances must be in the **same Availability Zone**.

---

### 3.6 Delete on Termination

When you terminate an EC2 instance:

| Volume | Default Behavior | Reason |
|---|---|---|
| **Root Volume** | **Deleted** ✅ | "Delete on Termination" is **enabled** by default |
| **Additional Volume** | **NOT deleted** ❌ | "Delete on Termination" is **disabled** by default |

- You can manually **enable or disable** "Delete on Termination" for any volume.
- Root volume is deleted by default because it only contains the OS — there's no need to keep it after termination.
- Additional volumes are retained because they contain your data.

> **Interview question:** *Can we retain the root volume after termination?*  
> **Answer:** Yes — disable "Delete on Termination" on the root volume before terminating.

---

### 3.7 EBS Volume Behavior Summary

| Action | Data Lost? |
|---|---|
| Stop → Start | ❌ No (EBS is centralized; pointer just shifts to new host) |
| Reboot | ❌ No (instance stays on the same host; no jump) |
| Terminate | ✅ Yes (volume deleted if "Delete on Termination" is enabled) |

---

## 4. Instance Store Volumes (ISV)

- Also known as **Ephemeral Storage**.
- **Temporary storage** — data is lost if you stop and start the EC2 instance.
- Instance store volumes are **Free** — they are physically attached to the host machine.
- You **cannot create** ISV volumes manually — they are automatically attached by AWS when you select certain larger instance types.
- The amount of storage depends on the instance type selected; AWS decides the size.

### ISV Behavior Summary

| Action | Data Lost? |
|---|---|
| Stop → Start | ✅ Yes (instance jumps to a new host; local disk stays behind) |
| Reboot | ❌ No (instance stays on the same host; no jump) |
| Terminate | ✅ Yes |

> **Why does stop→start lose data but reboot doesn't?**  
> When you **stop and start** an EC2 instance, it **jumps from one host machine to another**. The ISV data is stored on the local hard disk of the original host — that disk doesn't move. So data is lost.  
> When you **reboot**, the instance stays on the **same host machine**, so the local disk is still attached and data is preserved.

### When to Use ISV?

- Only for **temporary workloads** — short-lived tasks, caches, scratch space.
- **Do not** rely on ISV for important data — it can be lost any time the instance is stopped.
- ISV is **faster** than EBS (local disk vs. centralized storage), but comes with the risk of data loss.

---

## 5. EBS vs Instance Store – Comparison

| Feature | EBS Volume | Instance Store (ISV) |
|---|---|---|
| Persistence | ✅ Permanent | ❌ Temporary |
| Stop → Start | Data preserved | Data lost |
| Reboot | Data preserved | Data preserved |
| Cost | Billable | Free |
| Performance | Good | Faster (local disk) |
| Created manually | ✅ Yes | ❌ No (AWS attaches automatically) |
| Max Size | 16 TB (IO1/IO2: 64 TB) | Depends on instance type |
| Use Case | All general workloads | Temporary/scratch data |

---

## 6. EC2 Status Checks

When an EC2 instance is launched, AWS performs **3 status checks** to verify the instance is healthy. All 3 must pass (3/3) before you can log in.

| Status Check | What It Verifies |
|---|---|
| **Instance Status Check** | Hardware of the EC2 instance |
| **System Status Check** | Software, IP address, Operating System |
| **EBS Volume Status Check** | Whether EBS volumes are correctly attached |

- If any check fails (e.g., 1/3 or 2/3), you **cannot log in**.
- **Fix:** **Stop and Start** the EC2 instance — it will jump to a healthy host machine and checks should pass.
- Do **not terminate** a failed instance if it has data; stopping and starting is safer.

> **Tip:** If AWS notifies you of upcoming maintenance on a host machine, proactively **stop and start** your EC2 instance during off-peak hours. This moves (jumps) the instance to a different, healthy host — avoiding the forced maintenance window.

---

## 7. Choosing the Right EBS Volume Type

| Scenario | Recommended Volume |
|---|---|
| General application server (e.g., in Auto Scaling Group) | **GP2 / GP3** |
| Database requiring high IOPS | **IO1 / IO2** |
| Frequently accessed big data workloads (cheaper) | **ST1** |
| Infrequently accessed archival data (cheapest) | **SC1** |
| Legacy workloads | **Standard (Magnetic)** |

---

## Summary

| Concept | Key Takeaway |
|---|---|
| EBS | Persistent, billable, centralized storage; max 16 TB |
| EBS Types | GP2, GP3 (SSD); IO1, IO2 (SSD, high IOPS); ST1 (HDD, frequent); SC1 (HDD, infrequent); Standard (legacy) |
| Default Volume | Windows → GP2; Linux → GP3 |
| IOPS Configurable | IO1, IO2, GP3 |
| GP2 IOPS | Auto-assigned at 1:3 ratio |
| Multi-Attach | IO1 and IO2 only; up to 16 EC2 instances; same AZ |
| Root Volume | Supports GP2, GP3, IO1, IO2, Standard (NOT ST1/SC1) |
| Additional Volume | Supports all volume types |
| Delete on Termination | Enabled for root; disabled for additional (by default) |
| ISV | Temporary, free, faster; data lost on stop→start |
| ISV vs EBS Speed | ISV is faster (local disk); EBS is safer (centralized) |
| Stop → Start | EBS: no data loss; ISV: data lost (instance jumps host) |
| Reboot | EBS & ISV: no data loss (no jump, same host) |
| Status Checks | 3 checks (Instance, System, EBS); need 3/3 to log in |
| Failed Status Check Fix | Stop and Start the EC2 instance |
