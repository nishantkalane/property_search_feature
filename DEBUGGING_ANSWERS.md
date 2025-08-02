# Debugging & Logging Challenge Answers

## Server Log Analysis

### Q1: What are the primary issues causing the timeouts?
1. MongoDB connection pool exhaustion (current size: 50, waitQueueSize: 150)
2. Slow MongoDB queries (connection timeout error)
3. Google Maps API quota being exceeded, resulting in 429 Too Many Requests errors
4. Low cache hit ratio (12% vs expected >80%), causing unnecessary API calls

### Q2: Why might the cache hit ratio be so low?
1. Cache TTL (time-to-live) might be set too low, causing frequent cache invalidation
2. Cache keys might not be properly structured to maximize hit opportunities
3. Cache implementation might not be storing common search patterns
4. Possible cache evictions due to memory pressure
5. New deployment or recent cache flush might have cleared all cached data

### Q3: What's the issue with the Google Maps integration?
1. API quota exceeded (429 Too Many Requests)
2. Unhandled error in GoogleMapsService.searchNearbyPlaces where it's trying to access coordinates of an undefined property
3. Lack of proper error handling and fallback mechanisms for API failures

## API Call Trace Analysis

### Q1: What's the bottleneck in this request?
The MongoDB.find operation is taking 2500ms, which is excessively long for a database query. This is the primary bottleneck in the request flow.

### Q2: Why did the Google Maps call fail?
The Google Maps call failed with a request timeout after 2800ms. This could be due to:
1. Slow response from Google Maps API
2. Network latency issues
3. Google Maps API being rate-limited

### Q3: How would you optimize this request flow?
1. Optimize the MongoDB query with proper indexing and query structure
2. Implement effective caching for search results to reduce database load
3. Add retry logic with exponential backoff for Google Maps API calls
4. Implement a circuit breaker pattern for external API calls
5. Consider asynchronous processing for amenity searches
6. Precompute common search results and store them in cache

## Network Log Investigation

### Q1: What does the timing breakdown tell you about the first request?
The timing breakdown shows:
- Total time: 3542ms
- Wait time: 3200ms (90% of total time)
- DNS, connect, SSL, receive: 342ms combined

This indicates that the server is taking a very long time to process the request (3200ms wait time), which is the primary performance bottleneck, not network latency.

### Q2: What's the issue with the Google Maps request?
The Google Maps request is receiving a 429 status code (Too Many Requests), indicating that the application has exceeded its API quota or rate limits.

### Q3: How long before the API can be called again?
The Retry-After header is set to 86400 seconds, which is 24 hours. This means the application cannot make further requests to this API until the quota resets in 24 hours.

## Unix Command Knowledge Test

### 1. Find all error logs in the last hour
```bash
grep -i "error\|exception\|fail" /var/log/application.log | grep -i "$(date -d '1 hour ago' +'%Y-%m-%d %H:')"
```

### 2. Monitor real-time API calls to Google Maps
```bash
tail -f /var/log/application.log | grep "maps.googleapis.com"
```

### 3. Count unique IP addresses making requests
```bash
grep "GET /api/properties/search" /var/log/access.log | awk '{print $1}' | sort | uniq -c | sort -nr
```

### 4. Find top 10 slowest API endpoints
```bash
grep -i "response time" /var/log/application.log | sort -k5 -nr | head -10
```

### 5. Check MongoDB connection count
```bash
mongo --eval "db.serverStatus().connections"
```

### 6. Monitor system resources during high load
```bash
vmstat 5 | awk '{now=strftime("%Y-%m-%d %H:%M:%S "); print now $0}'
```

### 7. Extract all 5xx errors from last 24 hours
```bash
grep -E "5[0-9]{2}" /var/log/access.log | grep -i "$(date -d '24 hours ago' +'%d/%b/%Y:')"
```

### 8. Debug Node.js memory usage
```bash
ps -eo pid,ppid,cmd,%mem,%cpu --sort=-%mem | grep node | head -10
```

## Application Performance Monitoring (APM)

### Q1: What are the three most critical issues to address?
1. MongoDB connection pool exhaustion (48/50 active connections, slow queries)
2. Google Maps API quota exceeded (30% of errors)
3. Low database index hit ratio (45%)

### Q2: What's likely causing the low index hit ratio?
1. Missing indexes for common query patterns
2. Inefficient queries that don't utilize existing indexes
3. Indexes on fields that are rarely used in queries
4. Queries that use operators that can't utilize indexes effectively

### Q3: How would you investigate the slow queries?
1. Enable MongoDB profiling to capture slow queries: `db.setProfilingLevel(2, 200)` (log queries taking >200ms)
2. Analyze query patterns using MongoDB's explain plan: `db.collection.find().explain("executionStats")`
3. Check for missing indexes that could benefit frequent queries
4. Examine query patterns for non-optimal conditions that prevent index usage
5. Monitor MongoDB logs for slow query reports

## Log Aggregation Query Challenge

### 1. All timeout errors in the last hour
```elasticsearch
GET /logs-*/_search
{
  "query": {
    "bool": {
      "must": [
        {
          "match": {
            "message": "timeout"
          }
        },
        {
          "range": {
            "@timestamp": {
              "gte": "now-1h",
              "lte": "now"
            }
          }
        }
      ]
    }
  },
  "sort": [
    {
      "@timestamp": {
        "order": "desc"
      }
    }
  ]
}
```

### 2. Average response time by endpoint
```elasticsearch
GET /logs-*/_search
{
  "size": 0,
  "aggs": {
    "endpoints": {
      "terms": {
        "field": "request.url.keyword",
        "size": 20
      },
      "aggs": {
        "avg_response_time": {
          "avg": {
            "field": "response.time_ms"
          }
        }
      }
    }
  }
}
```

### 3. Error rate by service over time
```elasticsearch
GET /logs-*/_search
{
  "size": 0,
  "aggs": {
    "error_over_time": {
      "date_histogram": {
        "field": "@timestamp",
        "calendar_interval": "1h"
      },
      "aggs": {
        "services": {
          "terms": {
            "field": "service.name.keyword",
            "size": 10
          },
          "aggs": {
            "error_count": {
              "filter": {
                "match": {
                  "level": "ERROR"
                }
              }
            },
            "total_count": {
              "value_count": {
                "field": "_id"
              }
            },
            "error_rate": {
              "bucket_script": {
                "buckets_path": {
                  "errorCount": "error_count._count",
                  "totalCount": "total_count.value"
                },
                "script": "params.errorCount / params.totalCount * 100"
              }
            }
          }
        }
      }
    }
  }
}
```

## Production Debugging Scenario

### Debugging Checklist
1. Check system resources (CPU, memory, disk I/O) to identify resource constraints
2. Monitor database connection pool and query performance
3. Analyze application logs for error patterns and frequency
4. Check external API call patterns and response times
5. Verify cache hit ratios and effectiveness
6. Check for recent code deployments or configuration changes
7. Look for traffic patterns or unusual user behavior
8. Examine network performance and latency between services
