# AWS Notes: EC2, Auto Scaling Groups (ASG) & Elastic Load Balancer (ELB)

---

## 1. Security Groups & Network ACLs (Quick Recap)

- **Security Group** – Controls unauthorized access to AWS services (EC2, RDS, EFS, etc.).
  - Has two rule types: **Inbound** and **Outbound**.
  - By default: Inbound is **denied**, Outbound is **allowed**.
  - Security groups are **Stateful** – if you allow inbound, outbound is automatically allowed.
  - If you can't connect to an EC2 instance (SSH, RDP, HTTP), check the **Security Group first**.

- **Network ACL (NACL)** – Also has Inbound and Outbound rules.
  - Default NACL: both Inbound and Outbound are **allowed**.
  - Custom NACL: both Inbound and Outbound are **denied** by default.
  - NACLs are **Stateless** – you must explicitly allow both inbound and outbound.
  - NACLs are evaluated **before** Security Groups.

> **Memory tip:** *Security* = *Stateful* | NACL = Stateless

---

## 2. Auto Scaling Group (ASG)

### What is Auto Scaling?

Auto Scaling automatically **scales out** (adds) or **scales in** (removes) EC2 instances based on traffic/load.

- **Scale Out** → Adding EC2 instances when load increases.
- **Scale In** → Removing EC2 instances when load decreases.

> Example: A streaming platform handling millions of concurrent viewers during a live event will scale out to add more servers, and scale in once the event is over.

### Key ASG Concepts

| Parameter | Description |
|---|---|
| **Desired Capacity** | Number of EC2 instances you wish to launch initially |
| **Minimum** | Minimum number of instances that must always run (boundary) |
| **Maximum** | Maximum number of instances ASG can scale out to (boundary) |

- Minimum and Maximum are **boundaries**.
- Desired Capacity **fluctuates** based on load.
- All instances in an ASG must be of the **same type/size** to ensure consistent performance.

### Types of Scaling

| Type | Description |
|---|---|
| **Manual Scaling** | Manually edit desired/min/max values; ASG launches or terminates instances accordingly |
| **Schedule Scaling** | Scale based on a specific time or day (e.g., increase capacity every Friday for a sale) |
| **Dynamic Scaling** | Scale based on real-time metrics like CPU utilization (best practice) |

> **Best Practice:** Use **Dynamic Scaling** – it scales automatically based on metrics like CPU utilization (e.g., scale out when CPU > 80%).

### Launch Template

- An ASG needs a **Launch Template** to know how to launch EC2 instances.
- The Launch Template contains all 7 EC2 configuration steps:
  - AMI (Amazon Machine Image)
  - Instance Type
  - Key Pair
  - Security Group
  - Storage (EBS Volumes)
  - Tags
  - Network Settings

> The AMI used in the Launch Template should already have the **application pre-installed**, so every new instance launched by the ASG is immediately ready to serve traffic.

### CloudWatch & ASG

- **CloudWatch** monitors metrics (CPU, memory, etc.) in the background.
- ASG uses CloudWatch alarms internally to trigger scale-out and scale-in actions.
- Modern ASG handles this automatically; manual CloudWatch alarm setup is no longer required.

### Notifications

- If an EC2 instance **fails to launch**, you can configure **SNS (Simple Notification Service)** to send notifications.

---

## 3. Elastic Load Balancer (ELB)

### What is ELB?

Elastic Load Balancer **distributes incoming traffic** across multiple EC2 instances across multiple Availability Zones.

- Performs **health checks** on instances (expected HTTP status code: `200 OK`).
- **ELB is a service, not a server** – it is fully managed by AWS.
- Accessed via a **DNS name** (not an IP address).
- The IP addresses of a load balancer are **dynamic** (they change due to internal AWS auto-scaling of the load balancer's backend).

> **AWS recommendation:** Always use the **DNS name** of the load balancer, not the IP address.

### Types of Load Balancers

| Load Balancer | Generation | Protocol | OSI Layer | Notes |
|---|---|---|---|---|
| **Classic Load Balancer (CLB)** | Previous | HTTP, HTTPS, TCP | - | Legacy; one load balancer per use case |
| **Application Load Balancer (ALB)** | Latest | HTTP, HTTPS | Layer 7 | Most commonly used; supports microservices |
| **Network Load Balancer (NLB)** | Latest | TCP, UDP, TLS | Layer 4 | Extreme network-level performance; supports **static IPs** (1 per AZ) |
| **Gateway Load Balancer (GLB)** | Latest | GENEVE (port 6081) | - | For third-party network security appliances (firewalls, IDS/IPS, deep packet inspection) |

### Application Load Balancer (ALB) – Deep Dive

ALB is the **default and most commonly used** load balancer. It supports powerful **routing features**:

#### Routing Features

**1. Host-Based Routing**

Routes traffic based on the **hostname (domain/subdomain)** in the request.

- `ima.com` → routes to **IMA Target Group**
- `maps.ima.com` → routes to **Maps Target Group**

**2. Path-Based Routing**

Routes traffic based on the **URL path** in the request.

- `ima.com/admin` → routes to **Admin Target Group**
- `ima.com/recharge` → routes to **Recharge Target Group**

> With a single ALB, you can route traffic to multiple applications/services using rules — solving the CLB limitation of needing one load balancer per use case.

#### Target Groups

- A **Target Group** is a logical group of EC2 instances (targets) that the load balancer routes traffic to.
- Each routing rule points to a specific target group.

#### Listeners

- Load balancers **listen** on protocols: **HTTP** and **HTTPS**.
- For HTTPS, SSL/TLS certificates are created using **ACM (AWS Certificate Manager)** and attached to the load balancer.

### NLB – Static IPs

- Network Load Balancer supports **static IP addresses**: one static IP per Availability Zone.
- In a region like Mumbai (3 AZs), NLB provides **3 static IPs**.

---

## 4. ASG + ELB Together

- ASG and ELB work together to provide **zero downtime** and **high availability**.
- Load balancer distributes traffic to healthy EC2 instances.
- ASG ensures the right number of EC2 instances are running at all times.
- Load balancer performs health checks; unhealthy instances are replaced by ASG.

---

## Summary

| Concept | Key Points |
|---|---|
| Security Group | Stateful; controls inbound/outbound at instance level |
| NACL | Stateless; subnet-level control; evaluated before SG |
| ASG | Min / Max / Desired Capacity; Manual, Schedule, Dynamic scaling |
| Launch Template | Contains all EC2 config; AMI must have app pre-installed |
| ELB | Managed service; uses DNS name; dynamic IPs |
| ALB | Layer 7; HTTP/HTTPS; host-based & path-based routing; best for microservices |
| NLB | Layer 4; TCP/UDP/TLS; static IPs; high network performance |
| CLB | Legacy; one load balancer per use case |
| GLB | GENEVE protocol; port 6081; for 3rd-party security appliances |
| Target Group | Group of EC2 instances that ALB routes traffic to |
| Listeners | ALB listens on HTTP/HTTPS; HTTPS needs ACM certificate |
