& {
    $ErrorActionPreference = 'Stop'
    $ProgressPreference = 'SilentlyContinue'
    $version = '@version@'
    $from = if ($env:DISCORDB_FROM) { $env:DISCORDB_FROM } else { "https://github.com/AnThophicous/discordb/releases/download/v$version" }
    $to = if ($env:DISCORDB_TO) { $env:DISCORDB_TO } else { Join-Path $env:LOCALAPPDATA 'discordb\bin' }
    if (-not [Environment]::Is64BitOperatingSystem) { throw 'discordb needs a 64-bit Windows.' }

    $name = "discordb-$version-windows-x64-baseline"
    $work = Join-Path ([IO.Path]::GetTempPath()) ([Guid]::NewGuid().ToString())
    New-Item -ItemType Directory -Path $work | Out-Null
    try {
        [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
        Write-Host "Downloading discordb $version"
        $zip = Join-Path $work "$name.zip"
        $sums = Join-Path $work 'sums.txt'
        Invoke-WebRequest -UseBasicParsing "$from/$name.zip" -OutFile $zip
        Invoke-WebRequest -UseBasicParsing "$from/SHA256SUMS.txt" -OutFile $sums
        $line = Get-Content $sums | Where-Object { $_ -match "[ *]$([Regex]::Escape("$name.zip"))$" } | Select-Object -First 1
        if (-not $line -or (Get-FileHash $zip -Algorithm SHA256).Hash -ne ($line -split ' ')[0]) {
            throw 'The file arrived different from the one that was published, so it was not installed.'
        }
        Expand-Archive $zip -DestinationPath $work
        New-Item -ItemType Directory -Force -Path $to | Out-Null
        $program = Join-Path $to 'discordb.exe'
        $old = Join-Path $to 'discordb.old.exe'
        if (Test-Path $old) { Remove-Item $old -ErrorAction SilentlyContinue }
        if (Test-Path $program) { Move-Item -Force $program $old }
        Copy-Item (Join-Path $work "$name\discordb.exe") $program
        & $program --version | Out-Null
        if ($LASTEXITCODE -ne 0) { throw "It was installed in $to, but it does not start here." }
    } finally {
        Remove-Item -Recurse -Force $work
    }

    $mine = [Environment]::GetEnvironmentVariable('Path', 'User')
    if (-not (($mine -split ';') -contains $to)) {
        [Environment]::SetEnvironmentVariable('Path', (@($mine, $to) | Where-Object { $_ }) -join ';', 'User')
    }
    if (-not (($env:Path -split ';') -contains $to)) { $env:Path = "$env:Path;$to" }
    Write-Host "Installed in $program"
    Write-Host 'Now: discordb new "My bot"'
}
