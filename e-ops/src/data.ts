import { Module, Project, QA } from './types';

export const modules: Module[] = [
  { id: 'linux', title: 'Linux & OS', description: 'Permissions, troubleshooting, and bash navigation.', icon: 'Terminal' },
  { id: 'network', title: 'Networking', description: 'OSI Model, TCP/UDP, DNS, Firewalls.', icon: 'Network' },
  { id: 'git', title: 'Version Control', description: 'Git lifecycle, rebasing, merge conflicts.', icon: 'GitMerge' },
  { id: 'cicd', title: 'CI/CD Pipelines', description: 'Jenkins, Webhooks, Multibranch pipelines.', icon: 'Zap' },
  { id: 'docker', title: 'Docker & Containers', description: 'Multi-stage builds, networking, volumes.', icon: 'Box' },
  { id: 'k8s', title: 'Kubernetes', description: 'Pods, Deployments, Services, RBAC.', icon: 'Ship' },
  { id: 'aws', title: 'AWS Cloud', description: 'VPC, EC2, S3, RDS, Lambda architectures.', icon: 'Cloud' },
  { id: 'iac', title: 'Terraform & Ansible', description: 'State management, Modules, Playbooks.', icon: 'LayoutTemplate' },
  { id: 'observability', title: 'Observability', description: 'Prometheus, Grafana, Logs vs Traces.', icon: 'LineChart' },
];

export const projects: Project[] = [
  // Beginner
  { id: 1, title: 'Animated Bash Backup', level: 'Beginner', description: 'A bash script to archive directories and ship them to /tmp with cron.', tools: ['Bash', 'Cron'] },
  { id: 2, title: 'Static S3 Portfolio', level: 'Beginner', description: 'Hosting a static HTML resume on AWS S3 with bucket policies.', tools: ['AWS S3', 'HTML'] },
  { id: 3, title: 'Local Nginx Container', level: 'Beginner', description: 'Writing a tiny Dockerfile to serve index.html via Nginx mapping port 8080.', tools: ['Docker', 'Nginx'] },
  { id: 4, title: 'Ping Sweeper Script', level: 'Beginner', description: 'A network diagnostic tool written in Python to test fleet reachability.', tools: ['Python', 'Networking'] },
  { id: 5, title: 'Git Stash & Rebase Lab', level: 'Beginner', description: 'A guided scenario resolving detached HEAD and interactive rebasing.', tools: ['Git'] },
  { id: 6, title: 'Freestyle Jenkins Build', level: 'Beginner', description: 'Connecting a local Jenkins instance to a public GitHub repo.', tools: ['Jenkins', 'GitHub'] },
  { id: 7, title: 'Terraform Single EC2', level: 'Beginner', description: 'Deploy an Amazon Linux EC2 using fundamental HCL blocks.', tools: ['Terraform', 'AWS EC2'] },
  { id: 8, title: 'Ansible Apache Setup', level: 'Beginner', description: 'Installing Apache on managed nodes using ad-hoc Ansible commands.', tools: ['Ansible'] },
  { id: 9, title: 'Docker Node.js App', level: 'Beginner', description: 'Containerize a simple Express server and verify via curl.', tools: ['Docker', 'Express'] },
  { id: 10, title: 'UFW Firewall Config', level: 'Beginner', description: 'Securing a Linux box by allowing only SSH and blocking everything else.', tools: ['Linux', 'UFW'] },

  // Intermediate
  { id: 11, title: 'Multi-Stage Docker API', level: 'Intermediate', description: 'Reducing a 1GB Golang image to 50MB using distroless images.', tools: ['Docker', 'Go'] },
  { id: 12, title: 'Jenkins Pipeline as Code', level: 'Intermediate', description: 'Writing a Declarative Jenkinsfile using stages: Build, Test, Deploy.', tools: ['Jenkins', 'Groovy'] },
  { id: 13, title: 'AWS 3-Tier VPC Config', level: 'Intermediate', description: 'Manual AWS setup of Public/Private subnets, NAT, and IGW.', tools: ['AWS VPC', 'Networking'] },
  { id: 14, title: 'K8s LoadBalanced Web', level: 'Intermediate', description: 'Deploying an Nginx ReplicaSet and exposing it via a Service.', tools: ['Kubernetes'] },
  { id: 15, title: 'Terraform State Locking', level: 'Intermediate', description: 'Using S3 + DynamoDB to implement safe remote state for a team.', tools: ['Terraform', 'AWS S3'] },
  { id: 16, title: 'Ansible Playbook: Nginx', level: 'Intermediate', description: 'Writing YAML playbooks to conditionally install Nginx on Debian only.', tools: ['Ansible', 'YAML'] },
  { id: 17, title: 'GitHub Webhook Trigger', level: 'Intermediate', description: 'Triggering a Jenkins build automatically by listening for Push events.', tools: ['Jenkins', 'GitHub'] },
  { id: 18, title: 'Docker Compose Stack', level: 'Intermediate', description: 'Orchestrating a Python backend and MySQL DB to communicate on a bridge network.', tools: ['Docker Compose', 'MySQL'] },
  { id: 19, title: 'Prometheus Node Exporter', level: 'Intermediate', description: 'Adding a sidecar exporter to collect hardware metrics from Linux.', tools: ['Prometheus', 'Linux'] },
  { id: 20, title: 'AWS EC2 Auto-Scaling', level: 'Intermediate', description: 'Configuring ASG launch templates triggered by CPU utilization.', tools: ['AWS EC2', 'ASG'] },

  // Advanced
  { id: 21, title: 'EKS Cluster via eksctl', level: 'Advanced', description: 'Provisioning an elastic Kubernetes cluster on AWS and interacting via kubectl.', tools: ['AWS EKS', 'Kubernetes'] },
  { id: 22, title: 'ArgoCD GitOps Deployment', level: 'Advanced', description: 'Deploying apps through Git sync loops instead of CI push pipelines.', tools: ['ArgoCD', 'GitOps'] },
  { id: 23, title: 'Serverless S3 Lambda', level: 'Advanced', description: 'Event-driven AWS Lambda execution logging uploads to DynamoDB.', tools: ['AWS Lambda', 'Python'] },
  { id: 24, title: 'Terraform Blue/Green VPC', level: 'Advanced', description: 'Modularizing Terraform to deploy dual environments simultaneously.', tools: ['Terraform', 'HCL'] },
  { id: 25, title: 'Jenkins Shared Libraries', level: 'Advanced', description: 'Centralizing CI logic under `/vars` to DRY up company Jenkinsfiles.', tools: ['Jenkins', 'Groovy'] },
  { id: 26, title: 'K8s Ingress & Network Policies', level: 'Advanced', description: 'Implementing zero-trust pod-to-pod networking with Calico rules.', tools: ['Kubernetes', 'Calico'] },
  { id: 27, title: 'Grafana Custom Dashboard API', level: 'Advanced', description: 'Visualize application tracing using PromQL queries in Grafana.', tools: ['Grafana', 'PromQL'] },
  { id: 28, title: 'Highly Available RDS', level: 'Advanced', description: 'Provisioning an RDS database with Multi-AZ failover and automated backups.', tools: ['AWS RDS', 'SQL'] },
  { id: 29, title: 'Ansible Dynamic Inventory', level: 'Advanced', description: 'Automating EC2 discovery using boto3 plugins without static IPs.', tools: ['Ansible', 'AWS'] },
  { id: 30, title: 'CI/CD DevSecOps Integration', level: 'Advanced', description: 'Injecting Trivy scanning in Jenkins to fail builds on critical CVEs.', tools: ['SecOps', 'Trivy'] },

  // Platform Engineering
  { id: 31, title: 'Backstage IDP Catalog', level: 'Platform', description: 'Building the company internal developer portal storing API documentation and service owners.', tools: ['Backstage', 'Node'] },
  { id: 32, title: 'Golden Path Helm Charts', level: 'Platform', description: 'Abstracting Kubernetes complexity by providing developers an opinionated 5-line values.yaml.', tools: ['Helm', 'Kubernetes'] },
  { id: 33, title: 'Crossplane Infra-as-Data', level: 'Platform', description: 'Provisioning AWS S3 buckets natively through standard Kubernetes CRDs.', tools: ['Crossplane', 'Platform'] },
  { id: 34, title: 'On-Demand Preview Environments', level: 'Platform', description: 'Automatically spawning namespace-isolated environments for every open Pull Request.', tools: ['ArgoCD', 'K8s', 'GitHub'], isPremium: true },
  { id: 35, title: 'Multi-Tenant FinOps Engine', level: 'Platform', description: 'Implementing Kubecost integration to generate automated cost-allocation reports per dev team.', tools: ['Kubecost', 'FinOps'], isPremium: true },
];

export const qna: QA[] = [
  {
    question: "How do you troubleshoot a server that is suddenly running very slow?",
    analogy: "Imagine a restaurant kitchen. If food is coming out slow, check if the chefs are overwhelmed (CPU), the pantry is full (Storage), or the counter is out of space (RAM).",
    answer: "SSH into the machine and use monitoring commands to identify bottlenecks. Check CPU/Memory usage, disk space, and network connections.",
    commands: ["top / htop", "df -h", "free -m"],
    troubleshooting: {
      question: "What if the disk is 100% full, but when you run `ls -l`, you don't see any large files?",
      answer: "The issue is likely hidden deleted files held open by a running process. Use `lsof +L1` to find them and restart the holding service."
    }
  },
  {
    question: "What is the difference between git merge and git rebase?",
    analogy: "Merge is like a marriage (bringing two families together into a new event). Rebase is like a time machine (rewriting history so your work appears to have happened exactly after the other person finished).",
    answer: "Merge combines two branches preserving exact history via a merge commit. Rebase replays your commits on top of the target branch, creating a clean, linear history.",
    commands: ["git merge feature-branch", "git rebase main"],
    troubleshooting: {
      question: "You made a terrible mistake and messed up a rebase. How do you recover?",
      answer: "Use `git reflog`. It acts as a black-box flight recorder. Find the commit hash from *before* the rebase and run `git reset --hard <commit-hash>`."
    }
  },
  {
    question: "How do you reduce the size of a Docker image?",
    analogy: "It’s like packing for a vacation. You use a giant suitcase (build stage) to pack everything, but transfer only the folded clothes you need into a small backpack (production image), leaving the bulky suitcase behind.",
    answer: "I use Multi-Stage builds. Use a heavy base image to compile code, then copy *only* the compiled artifacts into a minimal base like `alpine` or `distroless`.",
    commands: ["FROM node:18 AS builder", "COPY --from=builder /app/dist /usr/share/nginx/html"],
    troubleshooting: {
      question: "Your Docker container exits immediately after running. Why?",
      answer: "A container lives only as long as its foreground process (PID 1). If CMD starts a background process, the container exits. Run it via foreground (e.g., `nginx -g 'daemon off;'`)."
    }
  },
  {
    question: "What is the difference between a Pod, a Deployment, and a Service?",
    analogy: "Pod = Cashier. Deployment = Floor Manager (who replaces cashiers). Service = The Checkout Sign (stays put so customers know where to go).",
    answer: "A Pod is the smallest runnable unit carrying containers. A Deployment manages Pods (self-healing, rolling updates). A Service provides stable IPs and load balances across volatile Pods.",
    commands: ["kubectl get pods,svc,deploy", "kubectl scale deployment web --replicas=5"],
    troubleshooting: {
      question: "Your pod is stuck in CrashLoopBackOff. How do you find the root cause?",
      answer: "Run `kubectl describe pod` to check for scheduling/pull errors. If clean, run `kubectl logs <name> --previous` to see the actual app error causing the crash."
    }
  }
];
