# Baixa as 9 fotos da galeria do site atual para img\galeria\. Rode na raiz do projeto: powershell -File ferramentas\baixar-fotos.ps1
New-Item -ItemType Directory -Force -Path img\galeria | Out-Null
Invoke-WebRequest -Uri "https://clinicalincoln.com.br/wp-content/uploads/2023/04/eem8hxy.jpg" -OutFile "img\galeria\eem8hxy.jpg"
Invoke-WebRequest -Uri "https://clinicalincoln.com.br/wp-content/uploads/2023/04/subtg0x.jpg" -OutFile "img\galeria\subtg0x.jpg"
Invoke-WebRequest -Uri "https://clinicalincoln.com.br/wp-content/uploads/2023/04/p3p94o4.jpg" -OutFile "img\galeria\p3p94o4.jpg"
Invoke-WebRequest -Uri "https://clinicalincoln.com.br/wp-content/uploads/2023/04/olcio.jpg" -OutFile "img\galeria\olcio.jpg"
Invoke-WebRequest -Uri "https://clinicalincoln.com.br/wp-content/uploads/2023/04/jz1rfc2.jpg" -OutFile "img\galeria\jz1rfc2.jpg"
Invoke-WebRequest -Uri "https://clinicalincoln.com.br/wp-content/uploads/2023/04/22jg60e.jpg" -OutFile "img\galeria\22jg60e.jpg"
Invoke-WebRequest -Uri "https://clinicalincoln.com.br/wp-content/uploads/2023/04/cum4bum.jpg" -OutFile "img\galeria\cum4bum.jpg"
Invoke-WebRequest -Uri "https://clinicalincoln.com.br/wp-content/uploads/2023/04/d8neo26.jpg" -OutFile "img\galeria\d8neo26.jpg"
Invoke-WebRequest -Uri "https://clinicalincoln.com.br/wp-content/uploads/2023/04/0ygltq1.jpg" -OutFile "img\galeria\0ygltq1.jpg"
Write-Host "Pronto: fotos em img\galeria\"
