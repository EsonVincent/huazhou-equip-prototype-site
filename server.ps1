# Simple HTTP Server
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:8000/")
$listener.Start()

Write-Host "Server running at: http://localhost:8000"
Write-Host "Press Ctrl+C to stop"

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $filePath = $request.Url.LocalPath
        if ($filePath -eq "/") {
            $filePath = "/index.html"
        }

        $localPath = Join-Path (Get-Location) $filePath.TrimStart("/")

        if (Test-Path $localPath -PathType Leaf) {
            $content = [System.IO.File]::ReadAllBytes($localPath)
            
            $mime = switch -Regex ($localPath) {
                "\.html$" { "text/html; charset=utf-8" }
                "\.css$"  { "text/css; charset=utf-8" }
                "\.js$"   { "application/javascript; charset=utf-8" }
                "\.png$"  { "image/png" }
                "\.jpg$"  { "image/jpeg" }
                "\.jpeg$" { "image/jpeg" }
                "\.svg$"  { "image/svg+xml" }
                "\.ico$"  { "image/x-icon" }
                "\.woff2$" { "font/woff2" }
                default   { "application/octet-stream" }
            }
            $response.ContentType = $mime
            
            $response.ContentLength64 = $content.Length
            $response.OutputStream.Write($content, 0, $content.Length)
        } else {
            $response.StatusCode = 404
            $content = [System.Text.Encoding]::UTF8.GetBytes("404 - File Not Found")
            $response.ContentLength64 = $content.Length
            $response.OutputStream.Write($content, 0, $content.Length)
        }

        $response.Close()
    }
} finally {
    $listener.Stop()
    $listener.Close()
}
