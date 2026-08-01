# Architecture & Security Audit: SpectraChromatix

**CLASSIFICATION:** Siemens-Grade Red Team Audit Report
**SUBJECT:** System-wide Architecture and Security Vulnerabilities

## 1. Executive Summary
The current architecture resembles an academic prototype rather than an industrial-grade manufacturing system. The reliance on loosely coupled, non-authenticated Node.js microservices running on `localhost` completely invalidates the system for deployment in an actual plant environment. To meet Siemens/ISA-95 standards, the architecture requires a total redesign.

## 2. Architectural Failures

> [!CAUTION]
> **Microservice Orchestration Absence**
> The system relies on a primitive `server.js` Express gateway proxying to hardcoded `localhost` ports (3001, 3002, 8080). There is no service discovery, no containerization (Docker/Kubernetes), and no resilience. If the SCADA backend crashes, the gateway blindly returns 502s with no retry logic or circuit breaking.

### 2.1 Hardcoded Environment Configuration
- **Finding:** No `.env` files or configuration management. Ports (`3000`, `3001`, `3002`) are hardcoded directly into source files. 
- **Siemens Standard:** Industrial systems must rely on robust configuration injection (e.g., Consul, Kubernetes ConfigMaps, or encrypted Vaults).

### 2.2 Lack of a Real Message Broker
- **Finding:** Inter-service communication relies entirely on HTTP REST APIs. 
- **Siemens Standard:** A "Dark Factory" requires high-frequency, deterministic communication. HTTP overhead is unacceptable. The architecture must migrate to an industrial message broker (e.g., MQTT, Kafka, or DDS/ROS2 for real-time robotic telemetry).

## 3. Security Vulnerabilities

> [!WARNING]
> **Zero Authentication / Zero Trust Violation**
> There is absolutely no authentication at the API Gateway or Backend level. Any user with network access to the gateway can toggle the plant state via `/api/toggle` or modify recipes via `/api/recipe`. 

### 3.1 Network Security
- **Finding:** No TLS/SSL termination. All internal and external traffic is unencrypted HTTP.
- **Siemens Standard:** All intra-cluster and external communication must enforce mTLS (Mutual TLS). 

### 3.2 CORS Misconfiguration
- **Finding:** `app.use(cors())` is used globally without restricting origins. This allows any external web page to make malicious cross-origin requests to the SCADA backend.
- **Siemens Standard:** CORS must strictly whitelist known, authenticated frontend origins.

## 4. Required Improvements (Path to Production)
1. **Containerize:** Dockerize all services and use `docker-compose` or Kubernetes for orchestration.
2. **API Gateway Replacement:** Replace the custom Express proxy with an industry-standard gateway like Kong, Traefik, or NGINX with rate-limiting and JWT validation.
3. **Identity Provider:** Integrate an OAuth2/OIDC provider (e.g., Keycloak) and require JWT tokens for all state-mutating API calls.
4. **Environment Variables:** Refactor all codebase constants into a `.env` schema validated at startup.
