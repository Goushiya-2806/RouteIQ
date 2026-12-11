# Adds one warehouse (depot) through the REAL API if you do not have any yet.
# Needs the ADMIN account. Run while the backend is running:
#   powershell -ExecutionPolicy Bypass -File .\scripts\seed-depot.ps1
param(
  [string]$ApiUrl = "http://localhost:8080",
  [string]$Email = "admin@routeiq.com",
  [string]$Password = "Password@123"
)

$loginBody = @{ email = $Email; password = $Password } | ConvertTo-Json
$login = Invoke-RestMethod -Method Post -Uri "$ApiUrl/api/auth/login" -ContentType "application/json" -Body $loginBody
$headers = @{ Authorization = "Bearer $($login.token)" }

$existing = @(Invoke-RestMethod -Uri "$ApiUrl/api/depots" -Headers $headers)
if ($existing.Count -gt 0) {
  Write-Host "A depot already exists ($($existing[0].name)). Nothing to do."
  exit 0
}

$depot = @{ name = "Hyderabad Central Depot"; address = "Nampally, Hyderabad"; latitude = 17.3926; longitude = 78.4686 }
$created = Invoke-RestMethod -Method Post -Uri "$ApiUrl/api/depots" -Headers $headers -ContentType "application/json" -Body ($depot | ConvertTo-Json)
Write-Host ("Created depot #{0} - {1}" -f $created.id, $created.name)
