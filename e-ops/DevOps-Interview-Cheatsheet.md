# DevOps Quick-Reference & Cheat Sheet
*Synthesized from your course notes*

## 1. Networking Basics
* **IP / CIDR:** `192.168.1.0/24` means 24 network bits, 8 host bits (256 IPs).
* **OSI Model:** Tracing application data from network layer to physical cables.
* **DNS:** Port `53`. Phonebook of the internet. Tools: `nslookup`, `dig`.
* **Troubleshooting:**
  * `ping` (check reachability via ICMP)
  * `traceroute` (trace network path)
  * `netstat -tuln` / `ss -tuln` (check open listening ports)
  * `grep "Error" /var/log/syslog` (log parsing).

## 2. Git Collaboration
* **Staging Context:** Working Dir (Unstaged) -> Staging Index -> Local Repo -> Remote Repo.
* **Merge vs Rebase:** Merge creates a commit node and preserves raw history. Rebase re-applies changes on top of main, creating a clean linear history but rewrites commit IDs.
* **Reset vs Revert:** Reset (`--hard` or `--soft`) moves HEAD backward (good for un-pushed local code). Revert creates a *forward* commit that undoes changes (safe for pushed code). 
* **Hooks:** `pre-commit` (linting), `pre-push` (testing).

## 3. Jenkins & CI/CD
* **Jenkinsfile Components:** `pipeline`, `agent`, `stages`, `steps`.
* **Shared Libraries:** Centralized groovy logic (`vars/`) injected globally in Jenkins. Avoids duplication.
* **Multibranch Pipelines:** Jenkins automatically detects branches/PRs containing a `Jenkinsfile` and spins up individual pipelines.

## 4. Docker
* **Build Optimization:** Use Multi-stage builds (`FROM node as build` -> `FROM nginx (copying artifacts from build)`). Result: tiny production images.
* **Networking:** 
  * `Bridge`: Default container isolated network.
  * `Host`: Uses EC2 network directly (no port mapping needed).
  * `None`: Completely disconnected.
* **Volumes:** Decouples data from the ephemeral container runtimes.

## 5. Kubernetes (K8s) Lifecycle
* **Pod:** Absolute smallest deployable unit. Ephemeral.
* **Deployment:** Self-healing controller that manages ReplicaSets and rolling updates.
* **Service:** A stable DNS name and load-balancer wrapper for volatile pods.
  * *ClusterIP:* Internal communication.
  * *NodePort:* Expose to host IP mapped port (30000-32767).
  * *LoadBalancer:* Automatically spins up cloud load balancer (e.g. AWS ALB).
* **Network Policies:** K8s firewall layer. By default, K8s is a flat open network. NetworkPolicies enforce zero-trust pod-to-pod communication rules.
* **RBAC:** Role-Based Access Control. Using `Role`, `ClusterRole`, `RoleBinding`, and `ServiceAccounts` to limit API permissions.

## 6. Terraform (IaC)
* **Idempotency:** Re-running applies only the *difference* between the real world and config.
* **State (`.tfstate`):** JSON map of reality vs code. **Always lock state remotely** (e.g., S3 Bucket + DynamoDB locking) to prevent team overlap errors.
* **Modules:** `module "web"` reusable components avoiding hard-coded monolithic configurations.

## 7. AWS Cloud Concepts
* **VPC:** Private logically isolated network.
* **Public/Private Subnets:** Separated by routing configurations and an IGW (Internet Gateway) or NAT Gateway.
* **ASG + ALB:** Auto Scaling Group adjusts EC2 fleet size dynamically; App Load Balancer balances traffic across targets.
* **S3 Structure:** Object storage, uses Buckets, bucket policies, and Lifecycle rules (e.g. moving logs to Glacier after 30 days).
* **Lambda:** Serverless execution model billed by ms of execution time. Event-driven (e.g., trigger from S3 put).
