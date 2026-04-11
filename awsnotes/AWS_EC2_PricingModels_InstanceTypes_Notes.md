# AWS Notes: EC2 – Pricing Models & Instance Types

---

## 1. What is EC2?

**EC2 (Elastic Compute Cloud)** is a service from AWS where we can launch virtual machines (called EC2 instances).

- EC2 provides **resizable compute services** in the cloud.
- "Resizable" means you can scale up, scale down, scale out, or scale in at any time.
  - **Scale Up / Scale Down** → Scalability (changing instance capacity)
  - **Scale Out / Scale In** → Elasticity (adding or removing instances)
- EC2 is a **regional** service.

### EC2 Instance States

| State | Billed? |
|---|---|
| **Running** | ✅ Yes |
| **Stopped** | ❌ No |
| **Rebooting** | ✅ Yes |
| **Terminated** (deleted) | ❌ No |

> **Tip:** If you are not using a machine, stop or terminate it to avoid unnecessary billing.

### Free Tier

- AWS provides **750 hours/month free** for EC2 (applies collectively across all instances, not per instance).
- Recommended free-tier instance: **t3.micro**

### Billing Model

- AWS charges on a **Pay As You Go** model — you pay only for what you use.
- Billing is **per hour** (minimum: 1 minute). Even if you use an instance for 5 minutes, you are charged for **1 full hour**.

---

## 2. EC2 Pricing Models

### 2.1 On-Demand Instances

- **Pay per hour** for what you use — no long-term commitment.
- Fixed price; no upfront payment required.
- No predictable usage needed.
- Best for: short-term, unpredictable workloads, development/testing.

> Analogy: Like going to a restaurant, ordering what you want, paying the fixed price, and leaving — no advance, no commitment.

---

### 2.2 Reserved Instances (RI)

- Commit to AWS for **1 or 3 years** in exchange for a significant discount.
- Requires an **upfront payment** (full, partial, or none).
- Up to **72% discount** over on-demand pricing.
- Best for: steady-state, predictable workloads (e.g., a long-running production application).

#### Two Types of Reserved Instances

| Type | Discount | Flexibility |
|---|---|---|
| **Standard RI** | Up to **72%** | Fixed instance type; not flexible |
| **Convertible RI** | Up to **66%** | Can change instance type/family during the term |

> **RI Marketplace:** If you no longer need your reserved instances, you can **buy and sell** them in the **RI Marketplace**.

---

### 2.3 Spot Instances

- Based on a **bidding/auction model** — AWS sells unused EC2 capacity.
- Up to **90% discount** over on-demand pricing.
- You set a bid price; if someone bids higher, **your instance can be terminated**.
- Best for: short-lived tasks, batch jobs, data processing, anything with a defined start and end time.
- **Not recommended** for running persistent applications.

> AWS sends a **notification beforehand** (a few minutes/hours) before terminating a spot instance.

---

### 2.4 Dedicated Host

- You **book an entire physical server** exclusively for your use.
- No other AWS customer shares your hardware.
- You have **full control over instance placement** (which host machine your EC2 instances run on).
- Most expensive option.
- Best for: compliance, licensing requirements (e.g., bring-your-own-license software), banking/regulatory workloads.
- You can book **multiple host machines**.

---

### 2.5 Dedicated Instances

- Your EC2 instances run on **hardware dedicated to you** — no sharing with other customers.
- Unlike Dedicated Hosts, you **do NOT have control over instance placement**.
- Hardware management is handled by AWS.
- Still a physically dedicated machine, but placement is AWS-managed.

| | Dedicated Host | Dedicated Instances |
|---|---|---|
| Physical machine dedicated | ✅ Yes | ✅ Yes |
| Control on instance placement | ✅ Yes | ❌ No |
| Managed by | You | AWS |

---

### 2.6 Capacity Reservation

- **Reserve EC2 capacity** in a specific Availability Zone in advance.
- Guarantees that capacity will be available when you need it.
- Prevents "out of capacity" errors during critical launches.
- Best for: workloads that require guaranteed capacity at a specific time/location.

> Real-world scenario: Launching 100 EC2 instances via Lambda at midnight — without capacity reservation, AWS may return an "out of capacity" error and launch fewer instances than needed.

---

### 2.7 Savings Plan

- Similar to Reserved Instances but with **more flexibility**.
- Commit to a consistent amount of usage (measured in $/hour) for **1 or 3 years**.
- Discount is based on long-term usage commitment.
- Flexible across:
  - Instance sizes
  - Operating systems
  - Tenancy types
  - Instance families and regions

---

### Pricing Models – Summary Table

| Pricing Model | Commitment | Upfront Payment | Discount | Best For |
|---|---|---|---|---|
| **On-Demand** | None | No | None | Short-term, unpredictable workloads |
| **Reserved (Standard RI)** | 1 or 3 years | Yes (full/partial) | Up to 72% | Predictable, steady-state workloads |
| **Reserved (Convertible RI)** | 1 or 3 years | Yes | Up to 66% | Predictable workloads needing flexibility |
| **Spot** | None | No | Up to 90% | Batch jobs, short-lived tasks |
| **Dedicated Host** | Optional | Optional | Varies | Compliance, BYOL, full host control |
| **Dedicated Instances** | Optional | Optional | Varies | Compliance without placement control |
| **Capacity Reservation** | None | No | None | Guaranteed capacity in a specific AZ |
| **Savings Plan** | 1 or 3 years | Commitment-based | High | Flexible long-term savings |

> **In our course:** We use **On-Demand** instances only — launch, use, terminate.

---

## 3. EC2 Instance Families & Instance Types

### What is an Instance Type?

An **instance type** is a combination of **CPU** and **Memory (RAM)** — similar to how you choose a laptop based on its processor and RAM.

Different customers have different workload needs. AWS provides various **instance families** to cater to those needs:

| Instance Family | Optimized For |
|---|---|
| **General Purpose** | Balanced CPU, memory, and networking (e.g., t3, m5) |
| **Memory Optimized** | High memory workloads (e.g., databases, in-memory caches) |
| **Compute Optimized** | High CPU workloads (e.g., batch processing, gaming) |
| **Storage Optimized** | High sequential read/write to local storage |
| **GPU Instances** | Machine learning, graphics rendering |

Each family contains **multiple instance types** (sizes).

---

### Instance Sizes – Example (t2 Family)

| Instance Type | vCPU | RAM |
|---|---|---|
| t2.nano | 1 | 0.5 GB |
| t2.micro | 1 | 1 GB |
| t2.small | 1 | 2 GB |
| t2.medium | 2 | 4 GB |
| t2.large | 2 | 8 GB |
| t2.xlarge | 4 | 16 GB |
| t2.2xlarge | 8 | 32 GB |

> **Use `t3.micro` for all practice/free-tier work** — it has 2 vCPUs and 1 GB RAM and is free tier eligible. Do not use any other instance type unless explicitly required.

---

## 4. Changing Instance Type (Scalability)

- You can **change the instance type** of an EC2 instance at any time to achieve **scalability**.
- Example: upgrading from `t2.small` (2 GB RAM) to `t2.medium` (4 GB RAM).
- **Data is NOT lost** when changing instance types — data is stored in EBS volumes which persist independently.
- **Important:** You must **stop the EC2 instance** before changing its instance type — a **brief downtime** is required.

> You cannot change the instance type of a **running** EC2 instance.

---

## 5. Burstable Performance Instances (Credit Specification)

- Some instances (like t2, t3 family) support **burstable performance**.
- AWS allocates **CPU credits** to the instance.
- When the instance needs more CPU than its baseline, it uses these credits to **burst** to higher CPU performance — without stopping or restarting the machine.
- This is managed by enabling the **Credit Specification** option (a single checkbox).
- This feature is **billable** — use it in production as needed, but avoid enabling it unnecessarily in practice/learning environments.

> Use case: Your `t2.small` instance is under sudden heavy load but you can't stop it — enable burstable performance to temporarily give it more CPU credits in real time.

---

## Summary

| Topic | Key Takeaway |
|---|---|
| EC2 | Resizable compute service; regional; pay as you go |
| Billing | Per hour; minimum 1 minute; stopped = no charge; terminated = no charge |
| On-Demand | No commitment, no upfront, fixed price, pay per hour |
| Reserved RI | 1–3 year commitment; up to 72% discount; standard or convertible |
| Spot | Bidding model; up to 90% discount; can lose instance anytime |
| Dedicated Host | Full physical machine; control on placement; most expensive |
| Dedicated Instances | Dedicated hardware; no placement control |
| Capacity Reservation | Pre-reserve capacity in a specific AZ |
| Savings Plan | Flexible long-term commitment; higher discount |
| Instance Type | Combination of CPU + Memory; select based on workload requirement |
| Free Tier Instance | **t3.micro** (2 vCPU, 1 GB RAM) |
| Changing Instance Type | Stop instance first → change → restart; data is NOT lost |
| Burstable Performance | CPU credits for temporary burst; billable feature |
