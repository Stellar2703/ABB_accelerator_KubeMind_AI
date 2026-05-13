# KubeMind Dashboard Components Reference

## Component Import Guide

All new components are ready for backend integration. Import them as follows:

```typescript
// Correlation Analysis
import { CorrelationHeatmap } from '@/components/correlation-heatmap';

// Forecasting
import { ForecastChart } from '@/components/forecast-chart';

// Storage Analysis
import { IOPatternAnalyzer } from '@/components/io-pattern-analyzer';

// Pod Tracking
import { PodRestartTimeline } from '@/components/pod-restart-timeline';

// Event Monitoring
import { LogEventStream } from '@/components/log-event-stream';

// Dependency Mapping
import { PodDependencyInsight } from '@/components/pod-dependency-insight';
```

---

## Component Specifications

### 1. CorrelationHeatmap

**File**: `components/correlation-heatmap.tsx`

**Props**:
```typescript
interface HeatmapData {
  pods: string[];                    // Pod names
  correlation: number[][];           // 2D correlation matrix (0-1)
}

interface CorrelationHeatmapProps {
  data?: HeatmapData;
  title?: string;
}
```

**Usage**:
```typescript
<CorrelationHeatmap
  data={{
    pods: ['api-1', 'api-2', 'db-1', 'cache-1'],
    correlation: [
      [1.0, 0.85, 0.3, 0.2],
      [0.85, 1.0, 0.4, 0.3],
      [0.3, 0.4, 1.0, 0.7],
      [0.2, 0.3, 0.7, 1.0]
    ]
  }}
  title="Resource Correlation Matrix"
/>
```

**Backend Integration**:
- Endpoint: `GET /api/correlations`
- Returns: Correlation matrix (symmetric, 0-1 values)
- Update Frequency: Every 5-10 minutes

---

### 2. ForecastChart

**File**: `components/forecast-chart.tsx`

**Props**:
```typescript
interface ForecastDataPoint {
  time: string;           // HH:MM format
  actual: number;         // Historical value
  forecast: number;       // Predicted value
  upperBound: number;     // Upper confidence bound
  lowerBound: number;     // Lower confidence bound
}

interface ForecastChartProps {
  data?: ForecastDataPoint[];
  title?: string;
  metric?: string;        // 'CPU', 'Memory', etc.
  unit?: string;          // '%', 'MB', 'Mbps', etc.
}
```

**Usage**:
```typescript
<ForecastChart
  data={[
    { time: '00:00', actual: 45.2, forecast: 47.1, upperBound: 62.3, lowerBound: 31.9 },
    { time: '01:00', actual: 48.5, forecast: 50.2, upperBound: 65.4, lowerBound: 35.0 },
    // ... 24 hours of data
  ]}
  metric="CPU"
  unit="%"
/>
```

**Backend Integration**:
- Endpoint: `GET /api/forecast/cpu` or `/api/forecast/memory`
- Returns: 24-hour forecast with confidence intervals
- Algorithm: Prophet or similar time-series forecasting
- Update Frequency: Hourly

**Data Requirements**:
- Minimum 24 hours historical data
- Regular sampling intervals (15-min or hourly)

---

### 3. IOPatternAnalyzer

**File**: `components/io-pattern-analyzer.tsx`

**Props**:
```typescript
interface IOPatternData {
  name: string;               // PVC name
  readLatency: number;        // milliseconds
  writeLatency: number;       // milliseconds
  readThroughput: number;     // MB/s
  writeThroughput: number;    // MB/s
  iopsRead: number;           // operations/sec
  iopsWrite: number;          // operations/sec
}

interface IOPatternAnalyzerProps {
  data?: IOPatternData[];
  title?: string;
}
```

**Usage**:
```typescript
<IOPatternAnalyzer
  data={[
    {
      name: 'pvc-app-1',
      readLatency: 12.5,
      writeLatency: 18.3,
      readThroughput: 250,
      writeThroughput: 180,
      iopsRead: 2500,
      iopsWrite: 1800
    },
    // ... more PVCs
  ]}
/>
```

**Backend Integration**:
- Endpoint: `GET /api/storage/io-patterns`
- Sources: Kubernetes kubelet metrics, cAdvisor
- Metrics per PVC:
  - Read/Write latency (p50, p95, p99)
  - Throughput (MB/s)
  - IOPS (operations/second)
- Update Frequency: Every 30 seconds

---

### 4. PodRestartTimeline

**File**: `components/pod-restart-timeline.tsx`

**Props**:
```typescript
interface RestartEvent {
  id: string;
  podName: string;
  namespace: string;
  timestamp: number;              // milliseconds since epoch
  reason: string;                 // e.g., 'CrashLoopBackOff', 'OOMKilled'
  exitCode?: number;
  message: string;
  previousRestarts: number;       // Total restarts
}

interface PodRestartTimelineProps {
  events?: RestartEvent[];
  title?: string;
}
```

**Usage**:
```typescript
<PodRestartTimeline
  events={[
    {
      id: 'restart-1',
      podName: 'api-server',
      namespace: 'default',
      timestamp: Date.now() - 600000,
      reason: 'CrashLoopBackOff',
      exitCode: 1,
      message: 'Connection refused',
      previousRestarts: 3
    },
    // ... more restart events
  ]}
/>
```

**Backend Integration**:
- Endpoint: `GET /api/pods/restarts` or `GET /api/events?type=restart`
- Sources: Kubernetes API Pod status, events
- Include: Restart reason, exit code, timestamps
- Update Frequency: Real-time (WebSocket or polling 10s)

---

### 5. LogEventStream

**File**: `components/log-event-stream.tsx`

**Props**:
```typescript
interface LogEvent {
  id: string;
  timestamp: number;              // milliseconds since epoch
  level: 'error' | 'warning' | 'info' | 'debug';
  source: string;                 // e.g., 'kubelet', 'api-server'
  message: string;
  podName: string;
  namespace: string;
}

interface LogStreamProps {
  events?: LogEvent[];
  title?: string;
}
```

**Usage**:
```typescript
<LogEventStream
  events={[
    {
      id: 'log-1',
      timestamp: Date.now(),
      level: 'error',
      source: 'controller-manager',
      message: 'Failed to create pod replica',
      podName: 'deployment-abc123',
      namespace: 'default'
    },
    // ... more events
  ]}
/>
```

**Backend Integration**:
- Endpoint: `GET /api/logs` (with filters) or `WS /api/logs/stream`
- Sources: Kubernetes events, container logs, application logs
- Filters: By level, pod, namespace, time range
- Update Frequency: Real-time streaming

**Search Features**:
- Pod name search
- Message content search
- Source filtering
- Level filtering

---

### 6. PodDependencyInsight

**File**: `components/pod-dependency-insight.tsx`

**Props**:
```typescript
interface Dependency {
  id: string;
  source: string;                          // Pod name
  target: string;                          // Pod name
  connectionType: 'http' | 'grpc' | 'database' | 'cache' | 'message-queue';
  latency: number;                         // milliseconds
  errorRate: number;                       // percentage (0-100)
  throughput: number;                      // requests/sec
}

interface PodDependencyInsightProps {
  dependencies?: Dependency[];
  title?: string;
}
```

**Usage**:
```typescript
<PodDependencyInsight
  dependencies={[
    {
      id: 'dep-1',
      source: 'api-gateway',
      target: 'api-service',
      connectionType: 'http',
      latency: 12.5,
      errorRate: 0.2,
      throughput: 850
    },
    // ... more dependencies
  ]}
/>
```

**Backend Integration**:
- Endpoint: `GET /api/dependencies`
- Discovery Methods:
  - Network traffic analysis (eBPF, Cilium, or Linkerd)
  - DNS query logging
  - Service mesh metrics (if using Istio/Linkerd)
  - Container network interface monitoring
- Metrics per connection:
  - Latency (p50, p95, p99)
  - Error rate (failed requests %)
  - Throughput (req/sec)
- Update Frequency: Every 1-2 minutes

---

## Data Flow Architecture

```
┌─────────────────────────────────────────────────────────┐
│           Kubernetes Cluster                             │
│  ┌───────────────────────────────────────────────────┐  │
│  │  Metrics         Events         Logs              │  │
│  │  • kubelet       • API events   • Pod logs        │  │
│  │  • cAdvisor      • Restarts     • App logs        │  │
│  │  • Custom        • Node events  • System logs     │  │
│  └───────────────────────────────────────────────────┘  │
└──────────────────────┬──────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
        ▼              ▼              ▼
   Collectors    Aggregators    Analyzers
   (Real-time)   (Historical)   (AI/ML)
        │              │              │
        └──────────────┼──────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
        ▼              ▼              ▼
   ┌─────────────────────────────────────┐
   │      Backend API Services           │
   │  • /api/metrics                     │
   │  • /api/events                      │
   │  • /api/correlations                │
   │  • /api/forecast                    │
   │  • /api/dependencies                │
   │  • /api/logs                        │
   └──────────────────┬──────────────────┘
                      │
        ┌─────────────┼─────────────┐
        │             │             │
        ▼             ▼             ▼
    Frontend      WebSocket      Cache
    Components    Stream         (Redis)
```

---

## API Response Format Examples

### Metrics Response
```json
{
  "timestamp": 1234567890000,
  "metrics": {
    "cpu": { "value": 45.2, "unit": "%" },
    "memory": { "value": 62.1, "unit": "%" },
    "network": { "value": 125.5, "unit": "Mbps" },
    "disk": { "value": 78.3, "unit": "GB/s" }
  }
}
```

### Correlation Response
```json
{
  "pods": ["pod-1", "pod-2", "pod-3"],
  "correlation": [
    [1.0, 0.85, 0.3],
    [0.85, 1.0, 0.4],
    [0.3, 0.4, 1.0]
  ],
  "timestamp": 1234567890000
}
```

### Dependencies Response
```json
[
  {
    "id": "dep-1",
    "source": "api-gateway",
    "target": "api-service",
    "connectionType": "http",
    "latency": 12.5,
    "errorRate": 0.2,
    "throughput": 850
  }
]
```

---

## Integration Checklist

- [ ] Set up API endpoints for each component
- [ ] Implement data collection pipelines
- [ ] Create type definitions matching component props
- [ ] Add error handling and loading states
- [ ] Implement WebSocket for real-time data
- [ ] Add data caching with Redis
- [ ] Set up request retry logic
- [ ] Implement rate limiting
- [ ] Add authentication/authorization
- [ ] Set up monitoring and alerting
- [ ] Performance test with large datasets

---

## CSS Classes Available

All components use custom CSS classes defined in `styles/globals.css`:

```css
/* Glass effect */
.glass
.glass-primary
.glass-success
.glass-warning
.glass-danger

/* Glow effects */
.glow-red
.glow-blue
.glow-green
.glow-yellow
.glow-purple

/* Animations */
.animate-pulse-glow
.animate-float
.animate-shimmer
.animate-radar
.animate-data-flow

/* Status indicators */
.status-running
.status-pending
.status-failed
.status-unknown

/* Badges */
.badge-success
.badge-warning
.badge-danger
.badge-info

/* Progress */
.progress-bar
.progress-fill
.progress-fill-success
.progress-fill-warning
.progress-fill-danger
.progress-fill-info
```

---

**Version**: 1.0
**Last Updated**: 2024
**Status**: Ready for Backend Integration
