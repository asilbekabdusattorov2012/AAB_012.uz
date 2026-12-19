$ErrorActionPreference = "Stop"
$src = Split-Path -Parent $MyInvocation.MyCommand.Path
$deployDir = Join-Path $env:TEMP "asl-dev-portfolio-deploy"
$domain = "asl-dev-portfolio.surge.sh"

if (Test-Path $deployDir) { Remove-Item $deployDir -Recurse -Force }
New-Item -ItemType Directory -Path $deployDir -Force | Out-Null

foreach ($file in @("index.html", "style.css", "script.js", "config.js")) {
  Copy-Item (Join-Path $src $file) -Destination $deployDir -Force
}

Write-Host "Deploying to https://$domain ..." -ForegroundColor Cyan
npx --yes surge $deployDir $domain
