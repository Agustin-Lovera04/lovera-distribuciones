# Correr en PowerShell, parado en la carpeta del repo
cd public\products
Get-ChildItem -Filter 'CorralejoA*ejo.jpg' | Rename-Item -NewName 'CorralejoAnejo.jpg'
Get-ChildItem -Filter 'Santa T. Gran Reserva 5 a*os.jpg' | Rename-Item -NewName 'Santa-T-Gran-Reserva-5-anos.jpg'
Get-ChildItem -Filter 'Do*aPaulaMalbec.png' | Rename-Item -NewName 'DonaPaulaMalbec.png'
Get-ChildItem -Filter 'Do*aPaulaParcelMalbec.png' | Rename-Item -NewName 'DonaPaulaParcelMalbec.png'
Get-ChildItem -Filter 'Do*aPaulaParcelIndios.png' | Rename-Item -NewName 'DonaPaulaParcelIndios.png'
Get-ChildItem -Filter 'Do*aPaulaAltaluviaMalbec.jpg' | Rename-Item -NewName 'DonaPaulaAltaluviaMalbec.jpg'
Get-ChildItem -Filter 'Do*aPaulaAltaluviaChardonnay.jpg' | Rename-Item -NewName 'DonaPaulaAltaluviaChardonnay.jpg'
Get-ChildItem -Filter 'Do*aPaulaSauvageBlanc.png' | Rename-Item -NewName 'DonaPaulaSauvageBlanc.png'
Get-ChildItem -Filter 'S*rum Rellenador NIVEA Cellular Expert Filler 30 ml.png' | Rename-Item -NewName 'Serum-Rellenador-NIVEA-Cellular-Expert-Filler-30-ml.png'
Get-ChildItem -Filter 'NIVEA Crema Anti-Arrugas de D*a 45+ Reafirmante.png' | Rename-Item -NewName 'NIVEA-Crema-Anti-Arrugas-de-Dia-45-Reafirmante.png'
Get-ChildItem -Filter 'NIVEA Rose Care Agua Micelar Bif*sica 400 ml.png' | Rename-Item -NewName 'NIVEA-Rose-Care-Agua-Micelar-Bifasica-400-ml.png'
Get-ChildItem -Filter 'Facial Desmaquillante de ojos bif*sico.png' | Rename-Item -NewName 'Facial-Desmaquillante-de-ojos-bifasico.png'
Get-ChildItem -Filter 'Luminus 630 Serum Post Acn* 30 ml.png' | Rename-Item -NewName 'Luminus-630-Serum-Post-Acne-30-ml.png'
Get-ChildItem -Filter 'JAB*N L*QUIDO *NTIMO CUIDADO SUAVE.png' | Rename-Item -NewName 'JABON-LIQUIDO-INTIMO-CUIDADO-SUAVE.png'
Get-ChildItem -Filter 'Mr Musculo Ba*o Total DoyPack x450 cc.png' | Rename-Item -NewName 'Mr-Musculo-Bano-Total-DoyPack-x450-cc.png'
cd ..\..
