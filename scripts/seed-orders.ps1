# Adds 16 sample delivery orders around Hyderabad through the REAL API (so they are saved in your database).
# Run it once while the backend is running:   .\scripts\seed-orders.ps1
# Running it twice adds the orders twice.
param(
  [string]$ApiUrl = "http://localhost:8080",
  [string]$Email = "admin@routeiq.com",
  [string]$Password = "Password@123"
)

$loginBody = @{ email = $Email; password = $Password } | ConvertTo-Json
$login = Invoke-RestMethod -Method Post -Uri "$ApiUrl/api/auth/login" -ContentType "application/json" -Body $loginBody
$headers = @{ Authorization = "Bearer $($login.token)" }

$orders = @(
  @{ deliveryAddress = "Madhapur, Hyderabad";        latitude = 17.4483; longitude = 78.3915; weightKg = 12; priority = 0 },
  @{ deliveryAddress = "Gachibowli, Hyderabad";      latitude = 17.4401; longitude = 78.3489; weightKg = 8;  priority = 0 },
  @{ deliveryAddress = "Hitech City, Hyderabad";     latitude = 17.4435; longitude = 78.3772; weightKg = 20; priority = 1 },
  @{ deliveryAddress = "Kondapur, Hyderabad";        latitude = 17.4615; longitude = 78.3648; weightKg = 5;  priority = 0 },
  @{ deliveryAddress = "Kukatpally, Hyderabad";      latitude = 17.4948; longitude = 78.3996; weightKg = 15; priority = 0 },
  @{ deliveryAddress = "Miyapur, Hyderabad";         latitude = 17.4967; longitude = 78.3590; weightKg = 9;  priority = 0 },
  @{ deliveryAddress = "Jubilee Hills, Hyderabad";   latitude = 17.4326; longitude = 78.4071; weightKg = 11; priority = 1 },
  @{ deliveryAddress = "Banjara Hills, Hyderabad";   latitude = 17.4156; longitude = 78.4347; weightKg = 7;  priority = 0 },
  @{ deliveryAddress = "Ameerpet, Hyderabad";        latitude = 17.4375; longitude = 78.4483; weightKg = 6;  priority = 0 },
  @{ deliveryAddress = "Begumpet, Hyderabad";        latitude = 17.4440; longitude = 78.4670; weightKg = 14; priority = 0 },
  @{ deliveryAddress = "Secunderabad, Hyderabad";    latitude = 17.4399; longitude = 78.4983; weightKg = 18; priority = 0 },
  @{ deliveryAddress = "Mehdipatnam, Hyderabad";     latitude = 17.3950; longitude = 78.4410; weightKg = 10; priority = 0 },
  @{ deliveryAddress = "Charminar, Hyderabad";       latitude = 17.3616; longitude = 78.4747; weightKg = 4;  priority = 1 },
  @{ deliveryAddress = "Dilsukhnagar, Hyderabad";    latitude = 17.3688; longitude = 78.5247; weightKg = 13; priority = 0 },
  @{ deliveryAddress = "LB Nagar, Hyderabad";        latitude = 17.3457; longitude = 78.5522; weightKg = 9;  priority = 0 },
  @{ deliveryAddress = "Uppal, Hyderabad";           latitude = 17.4058; longitude = 78.5591; weightKg = 16; priority = 0 }
)

foreach ($o in $orders) {
  $created = Invoke-RestMethod -Method Post -Uri "$ApiUrl/api/orders" -Headers $headers -ContentType "application/json" -Body ($o | ConvertTo-Json)
  Write-Host ("Created order #{0} - {1}" -f $created.id, $o.deliveryAddress)
}
Write-Host "Done. Refresh the dashboard."
