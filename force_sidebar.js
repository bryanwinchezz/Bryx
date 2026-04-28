const { Jimp } = require('jimp');
const path = require('path');
const fs = require('fs');

async function forceUpdateSidebar() {
    try {
        // Garantir que deletamos o arquivo antigo antes de criar o novo
        const bmpPath = path.join(__dirname, 'installerSidebar.bmp');
        if (fs.existsSync(bmpPath)) {
            fs.unlinkSync(bmpPath);
        }

        const logo = await Jimp.read(path.join(__dirname, 'icon.png'));
        
        // Fundo escuro (cor baseada na imagem que você enviou)
        const sidebar = new Jimp({ width: 164, height: 314, color: 0x1d1a24FF });
        
        // Redimensionar logo com qualidade
        logo.resize({ w: 130 }); // Um pouco menor para dar margem
        
        // Centralizar
        const x = (164 - logo.bitmap.width) / 2;
        const y = (314 - logo.bitmap.height) / 2;
        
        sidebar.composite(logo, x, y);
        
        await sidebar.write(bmpPath);
                   
        console.log('Sucesso: installerSidebar.bmp regerado do zero.');
    } catch (err) {
        console.error('Erro ao forçar atualização da sidebar:', err);
    }
}

forceUpdateSidebar();
