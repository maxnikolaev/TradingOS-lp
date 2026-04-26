$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$envFile = Join-Path $root ".env"

if (Test-Path -LiteralPath $envFile) {
  Get-Content -LiteralPath $envFile | ForEach-Object {
    if ($_ -match '^\s*#' -or $_ -match '^\s*$') { return }
    $parts = $_.Split('=', 2)
    if ($parts.Count -eq 2) {
      $name = $parts[0].Trim()
      $value = $parts[1].Trim()
      if ($name -and $value) {
        [System.Environment]::SetEnvironmentVariable($name, $value, "Process")
      }
    }
  }
}

if (-not $env:TWENTY_FIRST_API_KEY -and -not $env:API_KEY) {
  Write-Error "Missing API key. Set TWENTY_FIRST_API_KEY in .env (see .env.example)."
  exit 1
}

if (-not $env:API_KEY -and $env:TWENTY_FIRST_API_KEY) {
  [System.Environment]::SetEnvironmentVariable("API_KEY", $env:TWENTY_FIRST_API_KEY, "Process")
}

npx -y @21st-dev/magic@latest

