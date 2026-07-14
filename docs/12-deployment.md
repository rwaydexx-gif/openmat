# Production Deployment Plan

## 1. Environments

| Environment | Purpose | Infra |
|---|---|---|
| `dev` | Per-PR preview + shared dev sandbox | Vercel preview (web), single small ECS task (API), shared dev RDS |
| `staging` | Pre-prod validation, mirrors prod topology at lower capacity | Full AWS stack, scaled down |
| `production` | Live traffic | Full AWS stack, autoscaled |

## 2. AWS infrastructure

```mermaid
flowchart TB
  subgraph Edge
    R53[Route 53]
    CF[CloudFront]
  end

  subgraph VPC
    ALB[Application Load Balancer]
    subgraph ECS["ECS Fargate"]
      API[API service - NestJS]
      ChatSvc[Chat service - Socket.io]
      Workers[Async workers:\nnotifications, stats aggregation]
    end
    RDS[(RDS PostgreSQL\nMulti-AZ + read replica)]
    Redis[(ElastiCache Redis)]
  end

  S3[(S3: media)]
  SES[SES: email]
  SM[Secrets Manager]
  CW[CloudWatch: logs + metrics + alarms]

  R53 --> CF --> ALB
  ALB --> API
  ALB --> ChatSvc
  API --> RDS
  API --> Redis
  API --> S3
  ChatSvc --> Redis
  Workers --> RDS
  Workers --> SES
  API --> SM
  ECS --> CW
```

- **Web (Next.js)**: deployed on Vercel for edge caching/ISR simplicity;
  alternatively ECS Fargate + CloudFront if consolidating fully onto AWS
  for a single-vendor operational story — either works with the same API.
- **API**: ECS Fargate, minimum 2 tasks across 2 AZs for no-downtime
  deploys, autoscaling on CPU + request count target tracking.
- **Chat**: separate Fargate service once extracted (see
  [01-architecture.md §5](./01-architecture.md#5-scaling-to-1m-users)),
  ALB configured for WebSocket (sticky sessions via ALB target group
  cookie, cross-instance fan-out via Redis adapter so stickiness is an
  optimization, not a correctness requirement).
- **Database**: RDS PostgreSQL, Multi-AZ for failover, one read replica at
  launch (add more as read load grows), automated snapshots + PITR
  enabled, PostGIS extension enabled.
- **Cache**: ElastiCache Redis, cluster mode disabled at MVP scale (single
  primary + replica), revisit cluster mode when data/throughput outgrows a
  single shard.
- **Media**: S3 with CloudFront in front, presigned upload URLs issued by
  the API, lifecycle rules to move old unreferenced uploads to
  Infrequent Access.
- **Secrets**: AWS Secrets Manager for DB credentials, JWT signing keys,
  OAuth client secrets, Google Maps server key — injected into ECS tasks
  at runtime, never baked into images.

## 3. CI/CD

```mermaid
flowchart LR
  PR[Pull request] --> CI[CI: lint, typecheck, unit tests, build]
  CI --> Preview[Vercel preview deploy - web]
  CI --> PreviewAPI[Ephemeral API preview - optional]
  Merge[Merge to main] --> CD[CD pipeline]
  CD --> Migrate[Run DB migrations - expand/contract]
  CD --> DeployAPI[Deploy API to staging - ECS rolling update]
  DeployAPI --> Smoke[Automated smoke tests]
  Smoke --> Approve{Manual approval}
  Approve --> ProdDeploy[Deploy to production - ECS rolling update]
  ProdDeploy --> Verify[Post-deploy health checks + alarms watch window]
```

- Migrations run as a separate CD step before the new API version deploys,
  written expand/contract-style (additive first, cleanup in a later
  release) so the previous API version keeps working against the new
  schema during a rolling deploy.
- Mobile releases are a separate pipeline (EAS Build/Submit, see
  [04-mobile-architecture.md](./04-mobile-architecture.md)) decoupled from
  web/API release cadence, gated by app store review timelines.

## 4. Observability

- **Logs**: structured JSON logs from every service → CloudWatch Logs,
  shipped to OpenSearch for search/dashboards.
- **Metrics**: request rate/latency/error rate per endpoint, DB connection
  pool saturation, Redis hit rate, WebSocket connection count — CloudWatch
  Metrics + Grafana dashboards.
- **Tracing**: OpenTelemetry instrumentation across API → DB/Redis/external
  calls, so a slow discovery search or chat delivery is traceable
  end-to-end.
- **Alarms**: error rate, p99 latency, DB CPU/connections, queue depth
  (for async workers), all paging on-call via PagerDuty/Opsgenie for
  production-severity thresholds.
- **Error tracking**: Sentry across web, mobile, and API for exception
  aggregation and release-correlated regression detection.

## 5. Security & compliance baseline

- All traffic TLS-terminated at the ALB/CloudFront; no plaintext HTTP.
- WAF in front of CloudFront/ALB for common attack patterns and rate-based
  rules.
- Least-privilege IAM roles per ECS task (task role scoped to only the
  S3 bucket/prefix, Secrets Manager entries, and SES identities it needs).
- Automated dependency vulnerability scanning (Dependabot/Snyk) and
  container image scanning in CI.
- Database encrypted at rest (RDS default) and backups encrypted;
  S3 buckets encrypted (SSE-S3/KMS) with public access blocked, media
  served only via CloudFront (signed URLs for any non-public content).

## 6. Cost posture at MVP → 1M-user scale

Start with the smallest viable footprint (2 API tasks, single-AZ Redis,
one read replica) and scale each dimension independently against real
metrics rather than pre-provisioning for 1M users on day one — the
architecture's stateless-API + read-replica + cache design (§
[01-architecture.md](./01-architecture.md)) is what makes that safe: every
scaling lever (add API tasks, add read replicas, shard Redis, extract
Chat) is an infrastructure change, not a rearchitecture.
