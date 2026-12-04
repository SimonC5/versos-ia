$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$sandbox = Join-Path $env:TEMP ('versos-ia-publicacion-' + [guid]::NewGuid().ToString('N'))
$locationPushed = $false

try {
  New-Item -ItemType Directory -Path $sandbox | Out-Null
  Copy-Item -Path @(
    (Join-Path $root 'package.json'),
    (Join-Path $root 'README.md'),
    (Join-Path $root 'PROMPT.md'),
    (Join-Path $root '.env.example'),
    (Join-Path $root '.gitignore')
  ) -Destination $sandbox
  Copy-Item -Path (Join-Path $root 'src') -Destination $sandbox -Recurse
  Set-Content -Path (Join-Path $sandbox '.env') -Value 'TEXTO_API_KEY=FAKE_EVIDENCE_VALUE'

  Push-Location $sandbox
  $locationPushed = $true
  Write-Output '--- npm publish --dry-run con .gitignore ---'
  npm publish --dry-run
  if ($LASTEXITCODE -ne 0) {
    throw 'Falló npm publish --dry-run con .gitignore.'
  }

  Move-Item -Path '.gitignore' -Destination '.gitignore.disabled'
  Write-Output '--- npm publish --dry-run sin .gitignore ---'
  npm publish --dry-run
  if ($LASTEXITCODE -ne 0) {
    throw 'Falló npm publish --dry-run sin .gitignore.'
  }
} finally {
  if ($locationPushed) {
    Pop-Location
  }
  if (Test-Path $sandbox) {
    Remove-Item -Path $sandbox -Recurse -Force
  }
}