# Test script
$urls = @(
  "http://localhost:8080/",
  "http://localhost:8080/css/styles.css",
  "http://localhost:8080/js/config.js",
  "http://localhost:8080/js/data.js",
  "http://localhost:8080/js/slider.js",
  "http://localhost:8080/js/configurator.js",
  "http://localhost:8080/js/app.js"
)

foreach ($u in $urls) {
  try {
    $res = Invoke-WebRequest -Uri $u -UseBasicParsing -TimeoutSec 5
    Write-Host "[OK] $u - Status: $($res.StatusCode) - Length: $($res.RawContentLength) bytes - Type: $($res.Headers['Content-Type'])"
  } catch {
    Write-Host "[ERR] $u - Error: $_"
  }
}
