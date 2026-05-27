# 20-Day DevOps Interview Preparation Plan

This plan organizes your training and notes into a structured, daily revision schedule. It is designed to sharpen your theoretical knowledge and practical explanations for your first DevOps job interview.

## Phase 1: Core Fundamentals (Days 1-4)
**Day 1: Linux & OS Internals**
* **Topics:** File system permissions (chmod, chown), process management (ps, top), text manipulation (awk, grep, sed).
* **Interview Focus:** Be ready to explain how you troubleshoot high CPU/Memory or find specific errors in logs using grep/awk.

**Day 2: Scripting & Automation**
* **Topics:** Bash/Python scripting, loops (for/while), conditional statements, environment variables vs. local variables, Cron jobs.
* **Interview Focus:** Explain how you automated a repetitive task (e.g., backups, system health checks) using a script.

**Day 3: Networking & Security**
* **Topics:** OSI Model, TCP vs UDP, DNS (A vs CNAME records), Firewalls (iptables, UFW), SSL/TLS, SSH authentication.
* **Interview Focus:** "What happens when you type google.com in the browser?" Explain port forwarding, reverse proxies (Nginx), and subnets.

**Day 4: Version Control (Git)**
* **Topics:** Git lifecycle (add, commit, push, pull, fetch), Branching strategies, Merge vs. Rebase, Cherry-picking, fixing merge conflicts.
* **Interview Focus:** Explain `git rebase` vs `git merge`. Describe how you would recover a deleted commit using `git reflog`.

## Phase 2: CI/CD & Build Tools (Days 5-7)
**Day 5: Build Tools & Artifacts**
* **Topics:** Maven lifecycle (clean, compile, test, package), npm, package.json vs pom.xml, Artifact management (JFrog Artifactory / AWS CodeArtifact).
* **Interview Focus:** Differentiate between source code and build artifacts. Explain dependency management.

**Day 6: Jenkins Fundamentals**
* **Topics:** Master-Agent architecture, Freestyle vs. Pipeline jobs, Jenkinsfile (Declarative vs Scripted), Webhooks.
* **Interview Focus:** Describe the exact steps of your most complex CI/CD pipeline.

**Day 7: Advanced Jenkins**
* **Topics:** Multi-branch pipelines, Jenkins Shared Libraries (vars, src), Credentials management, Docker inside Jenkins.
* **Interview Focus:** Explain how to scale Jenkins and avoid repeating pipeline code using Shared Libraries.

## Phase 3: Containerization & Cloud (Days 8-12)
**Day 8: Docker Internals**
* **Topics:** Container vs. VM, Docker architecture, Dockerfile instructions (ENTRYPOINT vs CMD, COPY vs ADD).
* **Interview Focus:** Explain how Docker layers work and how you optimize Dockerfile caching.

**Day 9: Advanced Docker**
* **Topics:** Multi-stage builds, Docker Networking (bridge, host, overlay, none), Volumes (Bind mounts vs. managed volumes), Docker Compose.
* **Interview Focus:** How do you reduce a 1GB Docker image to 50MB? (Answer: Multi-stage builds + alpine/distroless images).

**Day 10: AWS Compute & Network**
* **Topics:** VPC, Subnets, Internet Gateways, NAT Gateways, EC2, Auto Scaling Groups (ASG), Application Load Balancers (ALB).
* **Interview Focus:** Explain a 3-tier VPC architecture and how traffic flows from the ALB to private EC2 instances.

**Day 11: AWS Storage & Databases**
* **Topics:** S3 (Classes, Versioning, Policies), EBS vs EFS, RDS (Relational) vs DynamoDB (NoSQL).
* **Interview Focus:** When would you use EFS instead of EBS? 

**Day 12: AWS Serverless & Security**
* **Topics:** IAM (Roles, Policies, Users), Lambda (Event-driven architecture), CloudFront (CDN), Route53.
* **Interview Focus:** Explain the principle of least privilege. Describe how to trigger a Lambda function on S3 upload.

## Phase 4: Orchestration & IaC (Days 13-17)
**Day 13: Kubernetes (K8s) Architecture**
* **Topics:** Control Plane (API server, etcd, Scheduler, Controller Manager), Worker Nodes (Kubelet, Kube-proxy, Container runtime).
* **Interview Focus:** What happens under the hood when you run `kubectl apply -f deployment.yaml`?

**Day 14: K8s Workloads & Networking**
* **Topics:** Pods, Deployments (Rolling updates vs Recreate), Services (ClusterIP, NodePort, LoadBalancer), Ingress.
* **Interview Focus:** Explain how a user reaches a Pod from the internet using Ingress and Services.

**Day 15: K8s Storage, Config & Helm**
* **Topics:** PV, PVC, StorageClasses, ConfigMaps, Secrets, Helm architecture.
* **Interview Focus:** How do you manage sensitive credentials in K8s? How do you package K8s apps using Helm?

**Day 16: Terraform Fundamentals**
* **Topics:** IaC concepts, Providers, HCL syntax, State files (`terraform.tfstate`), remote state (S3 + DynamoDB locking).
* **Interview Focus:** What happens if two developers run `terraform apply` at the same time? How do you resolve state mismatches?

**Day 17: Advanced Terraform & Ansible**
* **Topics:** Terraform Modules, Workspaces, locals, Dynamic Blocks. Ansible architecture (agentless), Playbooks, Inventory, Roles.
* **Interview Focus:** Differentiate Terraform (Provisioning) vs Ansible (Configuration Management).

## Phase 5: Observability & Interview Polish (Days 18-20)
**Day 18: Observability**
* **Topics:** Monitoring vs Observability. Prometheus (pull-based, PromQL, exporters), Grafana, CloudWatch, ELK Stack.
* **Interview Focus:** Differentiate between Metrics, Logs, and Traces.

**Day 19: Architecture & Scenario Prep**
* **Action:** Practice drawing an end-to-end architecture (GitHub -> Jenkins -> Docker -> AWS ECR -> EKS -> Prometheus).
* **Interview Focus:** "Design a scalable web application deployment pipeline."

**Day 20: Mock Interviews & Behavioral Prep**
* **Action:** Practice STAR method answers (Situation, Task, Action, Result) for questions like "Tell me about a time pipelines failed in production," or "How do you handle a production outage?"
