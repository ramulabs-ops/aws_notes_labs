# AWS Notes: EC2 – Security Groups & Network ACLs (NACL)

---

## 1. Placement Groups

A **Placement Group** is a logical grouping of EC2 instances to control how they are placed on underlying hardware — to optimize for either **performance** or **availability**.

> **Cluster** = Group of servers = Group of EC2 instances

### Three Types of Placement Groups

| Type | Description | Performance | Availability | Limits |
|---|---|---|---|---|
| **Cluster Placement Group** | All instances in the **same AZ, same rack** | ⚡ Highest (up to **20 Gbps** between instances) | ❌ Low risk — if rack fails, all go down | No strict limit |
| **Spread Placement Group** | Instances spread across **different AZs and racks** | 🔽 Lower (machines are far apart) | ✅ High | Max **7 instances per AZ** (21 total in Mumbai with 3 AZs) |
| **Partition Placement Group** | Instances divided into **partitions**, each on different hardware | 🔶 Medium | 🔶 Medium — if a partition fails, only that partition is affected | Max **7 partitions**; each partition can hold **hundreds of instances** |

### When to Use

- **Cluster** → Applications needing extreme low-latency, high-throughput between instances (e.g., HPC, big data)
- **Spread** → Critical instances that must survive individual hardware failures
- **Partition** → Large distributed workloads like Hadoop, Kafka, Cassandra

> In most standard architectures, placement groups are not required. Use them only when the workload specifically demands it.

---

## 2. Security Groups

### What is a Security Group?

A **Security Group** acts as a **virtual firewall** that controls inbound and outbound traffic to an EC2 instance.

- Security groups **stop unauthorized access** to EC2 instances.
- Every EC2 instance **must** have at least one security group attached (mandatory).
- Security groups operate at the **EC2 instance level**.
- AWS provides a **default security group** — no need to create one before launching.

> **Analogy:** If the EC2 instance is Bahubali, the security group is Kattappa — nothing reaches Bahubali without going through Kattappa first.

---

### Security Group Rules

Security groups have **two types of rules**:

| Rule Type | Direction | Default |
|---|---|---|
| **Inbound Rule** | Traffic coming **into** the EC2 instance | **DENY** (all blocked by default) |
| **Outbound Rule** | Traffic going **out of** the EC2 instance | **ALLOW** (all allowed by default) |

> **Key point:** You only need to worry about **inbound rules**. Outbound is allowed by default.

---

### Important Protocols & Port Numbers

| Protocol | Port | Use Case |
|---|---|---|
| **HTTP** | 80 | Access web application (unsecured) |
| **HTTPS** | 443 | Access web application (secured) |
| **SSH** | 22 | Log into Linux EC2 instances |
| **RDP** | 3389 | Log into Windows EC2 instances |

- To enable HTTPS, you need SSL/TLS certificates → created using **ACM (Amazon Certificate Manager)**

---

### Security Group Behavior

- **In security groups, you can only ALLOW — you cannot DENY.**
- To deny a protocol, simply **delete** the inbound rule for it.
- By default, all inbound traffic is **denied** — you explicitly allow what you need.
- Whatever you allow inbound is automatically allowed outbound — this is **Stateful** behavior.

#### Stateful (Security Groups)

> If you **allow an inbound rule**, you do **NOT** need to explicitly allow the corresponding outbound rule. This is handled automatically.

---

### Security Group — Key Rules

- One EC2 instance can have **multiple security groups** attached.
- One security group can be attached to **multiple EC2 instances**.
- You can have **multiple inbound rules** within a single security group.
- AWS provides a **default security group** available to all users.

#### Source Types for Inbound Rules

| Source | Meaning |
|---|---|
| **Anywhere** | All traffic from the internet is allowed |
| **My IP** | Only your current machine's IP is allowed |
| **Custom** | Specify a custom IP range or another security group |

> In real architectures, use **Custom** source to restrict traffic between layers (e.g., app server only receives traffic from the load balancer's security group).

---

### Real-World Security Group Architecture (3-Tier)

For a 3-tier architecture (Load Balancer → App Servers → Database):

```
Internet
    ↓ HTTP/HTTPS (source: Anywhere)
[ELB Security Group]
    ↓ App port (source: ELB Security Group)
[App Security Group]
    ↓ DB port (source: App Security Group)
[DB Security Group]
```

| Security Group | Allowed Protocol | Source |
|---|---|---|
| **ELB SG** | HTTP (80), HTTPS (443) | Anywhere |
| **App SG** | App port | ELB SG (Custom) |
| **DB SG** | DB port (e.g., 3306) | App SG (Custom) |

- Never allow direct public access to App or DB layers.
- Use **Custom source** to chain security groups across tiers.

> **Until you are familiar with AWS:** Use the **default security group** for all instances to avoid confusion between multiple security groups.

---

### Troubleshooting with Security Groups

**Thumb rule:** If you cannot connect to an EC2 instance or application — **check the security group first.**

| Problem | Likely Cause |
|---|---|
| Cannot SSH into Linux | SSH (port 22) not allowed in inbound rules |
| Cannot RDP into Windows | RDP (port 3389) not allowed in inbound rules |
| Cannot access web app | HTTP (port 80) or HTTPS (port 443) not allowed |

---

## 3. VPC, Subnets & Availability Zones (Foundation for NACL)

Before understanding NACLs, it's important to understand how subnets fit in:

- **VPC (Virtual Private Cloud)** — your isolated private network in AWS, defined by a network range (e.g., `192.168.0.0/16`)
- **Subnet** — an isolated network **inside** the VPC (like a room inside a house)
- EC2 instances are **launched inside subnets**

### Subnet & Availability Zone Rules

| Rule | Detail |
|---|---|
| One subnet → One AZ | A subnet is associated with **only one** Availability Zone |
| One AZ → Multiple subnets | An Availability Zone **can have multiple** subnets |
| One subnet ≠ Multiple AZs | A subnet **cannot span** multiple Availability Zones |

> In Mumbai (3 AZs: 1a, 1b, 1c) — you can create subnets in any of these three AZs but not beyond.

---

## 4. Network ACL (NACL)

### What is a NACL?

**NACL (Network Access Control List)** is an **additional, optional layer of security** that operates at the **subnet level** — above the security group layer.

- Full form: **Network Access Control List**
- NACLs control inbound and outbound traffic for an **entire subnet**.
- Think of it as a higher-authority security layer on top of security groups.

> **Analogy:** If the security group is Kattappa (guards the EC2), the NACL is Rajamata (guards the entire kingdom/subnet) — Rajamata's orders override Kattappa's.

---

### NACL vs Security Group — Which Hits First?

```
Incoming Traffic
      ↓
  [ NACL ]        ← hits first (subnet level)
      ↓
[ Security Group ] ← hits second (EC2 instance level)
      ↓
  [ EC2 Instance ]
```

> If NACL **denies** SSH, traffic never even reaches the security group — the EC2 instance is unreachable regardless of security group rules.

---

### NACL Rules

| Rule Type | Default (Default NACL) | Default (New Custom NACL) |
|---|---|---|
| **Inbound** | ALLOW (all) | DENY (all) |
| **Outbound** | ALLOW (all) | DENY (all) |

- In NACLs, you can **both ALLOW and DENY** traffic (unlike security groups where you can only allow).
- NACLs are **Stateless** — if you allow inbound, you **must also explicitly allow outbound** for the response.

#### Stateless (NACLs)

> If you allow an inbound rule, you **must also allow** the corresponding outbound rule. Traffic in each direction is evaluated independently.

---

### NACL Subnet Association Rules

| Rule | Detail |
|---|---|
| One subnet → One NACL | A subnet is associated with **only one** NACL at a time |
| One NACL → Multiple subnets | One NACL **can control multiple** subnets |

---

### When to Use NACL

- When you need to **block traffic at the subnet level** (e.g., block an IP or protocol across all EC2 instances in a subnet at once)
- Example: If SSH hacking is detected on your subnet, add a **DENY SSH rule to the NACL** — instantly blocks SSH for all EC2 instances in that subnet without touching individual security groups.
- NACLs are **optional** — the default NACL allows all traffic in and out.

---

## 5. Security Group vs NACL — Full Comparison

| Feature | Security Group | NACL |
|---|---|---|
| **Level** | EC2 Instance level | Subnet level |
| **Default inbound** | DENY all | ALLOW all (default NACL) |
| **Default outbound** | ALLOW all | ALLOW all (default NACL) |
| **New custom default** | Inbound: DENY, Outbound: ALLOW | Inbound: DENY, Outbound: DENY |
| **Can DENY traffic?** | ❌ No — allow only | ✅ Yes — allow and deny |
| **Stateful/Stateless** | **Stateful** | **Stateless** |
| **Inbound allows = outbound auto-allowed?** | ✅ Yes (stateful) | ❌ No — must allow both separately |
| **Mandatory?** | ✅ Yes — every EC2 must have one | ❌ No — optional |
| **Order of evaluation** | Second | First |
| **Applies to** | Individual EC2 instances | All EC2s in the subnet |
| **Multiple attachments** | One SG → many EC2s; one EC2 → many SGs | One NACL → many subnets; one subnet → one NACL |

---

## 6. Cloud Provider Equivalents

| Concept | AWS | Azure | GCP |
|---|---|---|---|
| Security Group | Security Group | NSG (Network Security Group) | Firewall Rules |

---

## 7. Summary

| Concept | Key Takeaway |
|---|---|
| Placement Group | Logical grouping of EC2 instances for performance or availability |
| Cluster PG | Same AZ, same rack; highest performance (20 Gbps); low availability |
| Spread PG | Across AZs; max 7 per AZ (21 total); high availability |
| Partition PG | Max 7 partitions; hundreds of instances per partition |
| Security Group | Virtual firewall at EC2 level; mandatory |
| Inbound rule | Controls incoming traffic; DENY by default |
| Outbound rule | Controls outgoing traffic; ALLOW by default |
| SG — can deny? | ❌ No — only allow; delete rule to deny |
| SG — stateful | Allow inbound = outbound auto-allowed |
| NACL | Optional subnet-level firewall; hits before security group |
| NACL — can deny? | ✅ Yes — allow and deny both supported |
| NACL — stateless | Must explicitly allow both inbound AND outbound |
| Default NACL | All inbound and outbound allowed |
| New custom NACL | All inbound and outbound denied by default |
| Subnet | Isolated network inside VPC; one AZ per subnet |
| One AZ | Can have multiple subnets |
| Troubleshooting tip | Cannot connect? Check security group first |
