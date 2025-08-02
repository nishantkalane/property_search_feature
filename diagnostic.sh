#!/bin/bash
# diagnostic.sh - Collect system diagnostics for BhuExpert application

echo "=== System Resources ==="
# Check CPU, memory, and disk usage
top -b -n 1 | head -n 20
free -h
df -h

echo "=== Database Connections ==="
# Check MongoDB connections and status
echo "MongoDB connections:"
mongo --eval "db.serverStatus().connections"
echo "MongoDB current operations:"
mongo --eval "db.currentOp()"
echo "MongoDB statistics:"
mongo --eval "db.stats()"

echo "=== Recent Errors ==="
# Extract errors from application logs
echo "Last 20 error logs:"
grep -i "error\|exception\|fail" /var/log/application.log | tail -n 20

echo "=== API Response Times ==="
# Check slow API calls
echo "Slow API calls (>1s):"
grep -i "response time" /var/log/application.log | awk '{ if ($5 > 1000) print $0 }' | tail -n 20

echo "=== Redis Status ==="
# Check Redis memory usage and stats
redis-cli info | grep -E "used_memory|connected_clients|keyspace_hits|keyspace_misses|rejected_connections"
echo "Redis slow log:"
redis-cli slowlog get 10

echo "=== Process List ==="
# List running Node.js processes
ps aux | grep node

echo "=== Google Maps API Usage ==="
# Check Google Maps API usage
echo "Google Maps API calls today:"
grep -i "maps.googleapis.com" /var/log/application.log | grep $(date +%Y-%m-%d) | wc -l
echo "Recent Google Maps API errors:"
grep -i "maps.googleapis.com" /var/log/application.log | grep -i "error\|failed\|429" | tail -n 10

echo "=== Cache Hit Ratio ==="
# Calculate cache hit ratio
hits=$(grep -i "cache hit" /var/log/application.log | wc -l)
misses=$(grep -i "cache miss" /var/log/application.log | wc -l)
total=$((hits + misses))
if [ $total -gt 0 ]; then
  ratio=$((100 * hits / total))
  echo "Cache hit ratio: $ratio% ($hits hits, $misses misses)"
else
  echo "No cache data found"
fi
