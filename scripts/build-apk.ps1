# TradeMentor — Build Android APK (requires Android Studio + JDK 17)
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)

Write-Host "==> Installing mobile dependencies..." -ForegroundColor Cyan
Set-Location (Join-Path $root "mobile")
if (-not (Test-Path "node_modules")) { npm install }

Write-Host "==> Building static web app for mobile..." -ForegroundColor Cyan
$env:BUILD_MOBILE = "1"
Set-Location (Join-Path $root "frontend")
npm run build

Write-Host "==> Syncing Capacitor Android project..." -ForegroundColor Cyan
Set-Location (Join-Path $root "mobile")
npx cap sync android

$gradle = Join-Path $root "mobile\android"
if (Test-Path $gradle) {
  Write-Host "==> Building debug APK with Gradle..." -ForegroundColor Cyan
  Set-Location $gradle
  if (Test-Path ".\gradlew.bat") {
    .\gradlew.bat assembleDebug
    $apk = Get-ChildItem -Recurse -Filter "app-debug.apk" | Select-Object -First 1
    if ($apk) {
      $dest = Join-Path $root "dist\TradeMentor-debug.apk"
      New-Item -ItemType Directory -Force -Path (Split-Path $dest) | Out-Null
      Copy-Item $apk.FullName $dest -Force
      Write-Host "APK ready: $dest" -ForegroundColor Green
    }
  } else {
    Write-Host "Open Android Studio: npm run open:android (from mobile folder)" -ForegroundColor Yellow
  }
} else {
  Write-Host "Adding Android platform..." -ForegroundColor Yellow
  npx cap add android
  Write-Host "Re-run this script after Android platform is added." -ForegroundColor Yellow
}
