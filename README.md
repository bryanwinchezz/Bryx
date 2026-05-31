# 🌐 Bryx

**Bryx** é um navegador desktop flexível e personalizado, desenvolvido com HTML e JavaScript usando **Electron** — permitindo criar uma experiência de navegação única com sidebar, ícone próprio e configurações customizadas.

## 📋 Sobre o Projeto

O **Bryx** é um navegador web construído sobre o Electron, o framework que permite criar aplicações desktop multiplataforma com tecnologias web. Com o Bryx, você tem um navegador totalmente personalizado — com seu próprio ícone, sidebar forçada, manifesto e comportamento sob controle do desenvolvedor.

## 🖥️ Tecnologias Utilizadas

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Electron](https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

- **Electron** — framework para aplicativo desktop cross-platform
- **JavaScript** — lógica principal e processo main do Electron
- **HTML5** — interface do navegador
- **Node.js** — ambiente de execução e dependências

## 📁 Estrutura do Projeto

```
Bryx/
├── index.html              # Interface principal do navegador
├── main.js                 # Processo principal do Electron
├── force_sidebar.js        # Script para sidebar persistente
├── icon.ico                # Ícone do app (Windows)
├── icon.png                # Ícone do app (Linux/Mac)
├── installerSidebar.bmp    # Asset do instalador
├── package.json            # Configurações e dependências
├── package-lock.json       # Lock de dependências
└── .gitignore              # Arquivos ignorados
```

## ✨ Funcionalidades

- Navegador desktop completo baseado em Electron
- Sidebar persistente e customizável
- Ícone e identidade visual próprios
- Interface HTML totalmente personalizável
- Compatível com Windows, macOS e Linux

## 🚀 Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (versão 14+)

### Instalação e execução

```bash
# Clone o repositório
git clone https://github.com/bryanwinchezz/Bryx.git

# Acesse a pasta
cd Bryx

# Instale as dependências
npm install

# Inicie o navegador
npm start
```

### Build para distribuição

```bash
# Gera executável para sua plataforma
npm run build
```

## 👨‍💻 Autor

**bryanwinchezz (Kauan Bryan)**

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bryanwinchezz)
[![LinkedIn](https://img.shields.io/static/v1?message=LinkedIn&logo=linkedin&label=&color=0077B5&logoColor=white&labelColor=&style=for-the-badge)](https://www.linkedin.com/in/kauan-bryan-silveira-silva-416102350)

---

> Navegador desktop personalizado — seu browser, suas regras.
