# DevOps Interview: Step-by-Step Q&A Guide
*Export this file to PDF directly from Obsidian by clicking "More Options" (the three dots in the top right) -> "Export to PDF".*

---

## 1. Linux & Networking

### Q: "How do you troubleshoot a server that is suddenly running very slow?"
**Real-World Analogy:** Imagine a restaurant kitchen. If food is coming out slow, you check if the chefs are overwhelmed (CPU), the pantry is full (Storage), or the counter is running out of space (RAM). 
**Answer:** I would SSH into the machine and use monitoring commands to identify the bottleneck. I check CPU/Memory usage, disk space, and network connections.
**Commands Used:**
*   `top` or `htop` (to see real-time CPU/RAM usage and top processes).
*   `df -h` (to check if the disk is 100% full, which causes crashes).
*   `free -m` (to check available RAM).
**Troubleshooting Question:** *What if the disk is 100% full, but when you run `ls -l`, you don't see any large files?*
**Troubleshooting Answer:** The issue is likely hidden deleted files that are still being held open by a running process. I would use `lsof +L1` to find open, deleted files and restart the holding service to free up space.

### Q: "How do you check if a specific port (e.g., 8080) is open and listening?"
**Real-World Analogy:** It’s like checking if a specific teller window at a bank is open and ready to accept customers.
**Answer:** I would use network socket commands to verify if the application is actively listening on that port.
**Commands Used:**
*   `netstat -tuln | grep 8080`
*   `ss -tuln | grep 8080`
*   `telnet localhost 8080`
**Troubleshooting Question:** *The port is listening locally, but you can't reach it from the browser. Why?*
**Troubleshooting Answer:** The firewall is likely blocking external access. I would check the AWS Security Group inbound rules or the local Linux firewall (`sudo ufw status` or `sudo iptables -L`) to ensure TCP port 8080 is open to the internet.

---

## 2. Version Control (Git)

### Q: "What is the difference between `git merge` and `git rebase`?"
**Real-World Analogy:** Merge is like a marriage (you bring two families together and create a new "wedding" event/commit). Rebase is like a time machine (you rewrite history so it looks like you did your work exactly *after* the other person finished theirs, keeping a straight timeline).
**Answer:** `git merge` combines two branches and preserves the exact history by creating a new merge commit. `git rebase` takes your feature commits and replays them on top of the target branch, creating a clean, linear history without merge commits.
**Commands Used:**
*   `git merge feature-branch`
*   `git rebase main`
**Troubleshooting Question:** *You made a terrible mistake and messed up a rebase. How do you get your code back?*
**Troubleshooting Answer:** I would use `git reflog`. It acts as a black-box flight recorder that tracks every move HEAD makes. I'd find the commit hash from *before* the rebase and run `git reset --hard <commit-hash>`.

---

## 3. CI/CD (Jenkins)

### Q: "Explain your CI/CD pipeline flow from code commit to deployment."
**Real-World Analogy:** Think of an automobile assembly line. The steel (source code) enters, gets welded (built), safety-tested (automated tests), painted (Dockerized), and delivered to the dealership (deployed to Kubernetes).
**Answer:** When developers push code, a GitHub Webhook triggers Jenkins. Jenkins pulls the code, runs unit tests (using Maven/npm), builds a Docker image, scans it for vulnerabilities, pushes it to Docker Hub / AWS ECR, and finally updates the Kubernetes deployment with the new image tag.
**Commands/Syntax Used:**
*   `sh 'mvn clean package'`
*   `sh 'docker build -t app:latest .'`
*   `sh 'kubectl set image deployment/app app=app:latest'`
**Troubleshooting Question:** *Your pipeline failed because it could not connect to GitHub to pull the code. How do you troubleshoot?*
**Troubleshooting Answer:** I would check the Jenkins Credentials Manager to ensure the Personal Access Token (PAT) hasn't expired. If using SSH, I would verify the Jenkins worker node has the correct private key loaded and that the public key is registered in the GitHub repository deploy keys.

---

## 4. Containerization (Docker)

### Q: "How do you reduce the size of a Docker image?"
**Real-World Analogy:** It’s like packing for a vacation. A multi-stage build means you use a giant suitcase (build stage with compilers) to pack your stuff, but you only transfer the folded clothes you actually need into a small backpack (production image), leaving the bulky suitcase behind.
**Answer:** I use Multi-Stage builds. I use a heavy base image to compile the code, and then copy *only* the compiled artifacts (like a `.jar` file or a `/dist` folder) into a minimal base image like `alpine` or `distroless`.
**Commands/Syntax Used:**
```dockerfile
FROM node:18 AS builder
# ... build app ...
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
```
**Troubleshooting Question:** *Your Docker container exits immediately after running. Why?*
**Troubleshooting Answer:** A Docker container only lives as long as its primary foreground process (PID 1) runs. If the CMD is a background process (like starting a service with systemctl), it finishes and exits. The application must run in the foreground (e.g., `nginx -g 'daemon off;'`).

---

## 5. Container Orchestration (Kubernetes)

### Q: "What is the difference between a Pod, a Deployment, and a Service?"
**Real-World Analogy:** 
*   **Pod**: A cashier at a supermarket (does the actual work, but can go home/die anytime).
*   **Deployment**: The floor manager (replaces cashiers immediately if they leave, ensuring exactly 3 cashiers are always working).
*   **Service**: The "Checkout" sign hanging from the ceiling (stays in the exact same place so customers always know where to go, regardless of which cashier is sitting there).
**Answer:** A Pod is the smallest runnable unit carrying containers. A Deployment manages Pods, ensuring high availability, self-healing, and rolling updates. A Service provides a stable IP address and load balances traffic across dynamic Pods.
**Commands Used:**
*   `kubectl get pods,svc,deploy`
*   `kubectl scale deployment web --replicas=5`
**Troubleshooting Question:** *Your pod is stuck in `CrashLoopBackOff`. How do you find the root cause?*
**Troubleshooting Answer:** First, I run `kubectl describe pod <pod-name>` to check for scheduling, image pull errors (like a typo in the image name), or failed health checks. If that is clean, I run `kubectl logs <pod-name> --previous` to see the actual application error (like a missing database connection) that caused the crash.

---

## 6. Infrastructure as Code (Terraform)

### Q: "Why do we use the Terraform State file and what is State Locking?"
**Real-World Analogy:** The state file is the architect’s master blueprint. State locking is a lock on the drawing room door—it prevents two architects from erasing and drawing over the blueprint at the exact same time, which would cause physical structures to overlap and crash.
**Answer:** The `.tfstate` file maps your declarative code to the real-world resources in the cloud. It tracks metadata and dependencies. State locking (using DynamoDB in AWS) ensures that if a CI/CD pipeline or another team member is running `terraform apply`, nobody else can modify the infrastructure simultaneously.
**Commands Used:**
*   `terraform init`
*   `terraform plan`
*   `terraform apply`
**Troubleshooting Question:** *You try to run Terraform but get an error that the state is locked, even though no one is currently running a pipeline. What happened and how do you fix it?*
**Troubleshooting Answer:** A previous Terraform run likely crashed or lost internet connection before it could gracefully release the lock. I would verify no run is actually happening, then use the `terraform force-unlock <Lock-ID>` command to manually remove the lock.

---

## 7. Cloud (AWS)

### Q: "Explain the architecture of a secure 3-Tier Web Application in AWS."
**Real-World Analogy:** It’s a gated VIP club. 
1.  **Public Tier (Gate):** The Application Load Balancer is the security guard at the gate. Anyone can walk up to it.
2.  **App Tier (Lobby):** The EC2 instances running the web app are in a private area. The guard passes approved messages to them.
3.  **DB Tier (Vault):** The RDS database is in the deepest vault. Only the app tier workers are allowed to talk to the vault.
**Answer:** I would create a VPC with public and private subnets. The Public Subnet holds the Application Load Balancer and a NAT Gateway. The Private Subnet holds the EC2 instances (in an Auto Scaling Group) and the RDS Database. Security Groups ensure the DB only accepts traffic from the EC2 instances, and the EC2 instances only accept traffic from the ALB.
**Commands/Services Used:** Route53 -> CloudFront/WAF -> ALB -> ASG (EC2) -> Multi-AZ RDS.
**Troubleshooting Question:** *An EC2 instance in the private subnet needs to download updates from the internet but it's failing. Why?*
**Troubleshooting Answer:** Private subnets do not have public IPs and cannot use the Internet Gateway. Ensure there is a NAT Gateway deployed in the *Public Subnet*, and verify the Private Subnet's Route Table has an entry sending `0.0.0.0/0` traffic to the NAT Gateway.

---

## 8. Observability & Monitoring

### Q: "What is the difference between Monitoring and Observability?"
**Real-World Analogy:** Monitoring is the "Check Engine" light on your car dashboard—it tells you something is wrong. Observability is plugging a diagnostic computer into the car’s circuitry so you can look at the engine codes, fuel mixture, and timing to figure out *why* it's wrong.
**Answer:** Monitoring tells you *when* a system is broken by tracking known metrics (e.g., CPU is at 99%). Observability builds on monitoring by aggregating Metrics, Logs, and Traces to help you debug *unknown* issues and understand the internal state of the system to answer the question, "Why is CPU at 99%?"
**Commands/Services Used:**
*   **Prometheus** (Metrics collection via pull model)
*   **Grafana** (Visualization dashboards)
*   **ELK/CloudWatch** (Log aggregation)
**Troubleshooting Question:** *Prometheus is not showing any metrics for your newly deployed application. How do you troubleshoot?*
**Troubleshooting Answer:** I would first ensure the application actually exposes metrics by curling its endpoint (e.g., `curl localhost:8080/metrics`). If the metrics exist, I would check the `prometheus.yml` configuration (or the ServiceMonitor object in K8s) to ensure Prometheus has the correct scraping target and labels configured, and check NetworkPolicies/Firewalls to ensure Prometheus can reach the app's port.
