# My React App 2 - Estetica Beauty

Projeto React com TypeScript para o site de beleza e bem-estar "Maddie Tavares Beauty Artist".

## 🚀 Tecnologias Utilizadas

- **React 19** com TypeScript
- **Create React App** (CRA) com suporte a TypeScript
- **CSS-in-JS** (Inline Styles) para componentes
- **Carrossel Responsivo** com efeito de deslizamento suave

## 📁 Estrutura do Projeto

```
src/
├── pages/
│   └── Inicio/                    # Página inicial
│       ├── components/            # Componentes da página Inicio
│       │   ├── Carrosel.tsx       # Carrossel com efeito deslizante
│       │   ├── Navbar.tsx         # Navegação
│       │   ├── Slogan.tsx         # CTA com forma SVG
│       │   ├── inicioSobre.tsx    # Seção "Sobre"
│       │   ├── inicio_NossosServicos.tsx  # Seção "Serviços"
│       │   ├── testemunho.tsx     # Seção "Depoimentos"
│       │   └── CarroselCTA.tsx    # CTA para carrossel
│       └── index.tsx              # Página Inicio (agregador)
├── App.tsx                        # Componente raiz
├── index.tsx                      # Ponto de entrada
├── assets.d.ts                    # Declarações de tipos para assets
├── assets/                        # Imagens e recursos
├── App.css                        # Estilos globais
├── index.css                      # Estilos base
└── reportWebVitals.ts             # Métricas de performance

```

## 🎯 Recursos Principais

### Carrossel Deslizante
- Efeito smooth usando `transform: translateX()` e `transition: transform 0.5s ease`
- Navegação com botões (anterior/próximo) e pontos (dots)
- Auto-play com intervalo de 3 segundos
- Responsivo em todos os tamanhos de tela

### Componentes TypeScript
- Todos os componentes convertidos para TypeScript (.tsx)
- Props tipadas com interfaces TypeScript
- CSS inline (sem dependência de arquivos CSS externos)

### Design Responsivo
- Mobile-first approach
- Suporte para desktop, tablet e mobile
- SVG shape responsivo na seção Slogan

## 📦 Instalação e Configuração

### Pré-requisitos
- Node.js v14+ 
- npm ou yarn

### Passos

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/my-react-app2.git
   cd my-react-app2
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm start
   ```
   A aplicação abrirá em `http://localhost:3000` (ou na próxima porta disponível).

4. **Build para produção:**
   ```bash
   npm run build
   ```

## 🔀 Fluxo de Trabalho com Git e Branches

Este projeto é desenvolvido por **3 programadores**. Para garantir organização e evitar conflitos, siga este fluxo:

### Estrutura de Branches

```
main (ou master)
├── feature/homepage
├── feature/servicos
├── feature/sobre
├── feature/contacto
└── bugfix/carrossel-mobile
```

### Convenção de Nomes

- **feature/nome**: Para novas funcionalidades
  - Ex: `feature/pagina-servicos`, `feature/modal-agendamento`
  
- **bugfix/nome**: Para correção de bugs
  - Ex: `bugfix/erro-carrossel`, `bugfix/responsive-navbar`
  
- **hotfix/nome**: Para correções urgentes em produção
  - Ex: `hotfix/seguranca-login`

### Passo a Passo para Desenvolver

#### 1. Atualizar o repositório local
```bash
git fetch origin
git checkout main
git pull origin main
```

#### 2. Criar um novo branch
```bash
# Novo branch a partir de 'main'
git checkout -b feature/sua-funcionalidade

# Ou usando switch (Git 2.23+)
git switch -c feature/sua-funcionalidade
```

#### 3. Fazer commits regularmente
```bash
# Revisar as mudanças
git status

# Adicionar mudanças
git add .

# Criar commit com mensagem clara
git commit -m "feat: adicionar componente XYZ"
# ou
git commit -m "fix: corrigir erro no carrossel"
```

#### 4. Push para o repositório remoto
```bash
git push origin feature/sua-funcionalidade
```

#### 5. Criar Pull Request (PR)
- Acesse o GitHub
- Selecione seu branch
- Clique em "Compare & Pull Request"
- Descreva as mudanças
- Aguarde revisão e aprovação de outro desenvolvedor

#### 6. Merge (após aprovação)
```bash
# No GitHub: Clique em "Merge Pull Request"
# Ou localmente:
git switch main
git pull origin main
git merge feature/sua-funcionalidade
git push origin main
```

#### 7. Atualizar branch local após merge
```bash
git fetch origin
git branch -d feature/sua-funcionalidade
```

## 🛡️ Proteção da Branch `main`

**Importante**: A branch `main` deve estar protegida. Recomenda-se:

1. **Require pull request reviews before merging**: No mínimo 1 aprovação
2. **Require status checks to pass**: Build e testes devem passar
3. **Dismiss stale pull request approvals when new commits are pushed**: Revisar a cada mudança
4. **Require branches to be up to date before merging**: Evitar conflitos

### Configurar proteção no GitHub

1. Acesse **Settings** → **Branches**
2. Clique em "Add rule"
3. Branch name pattern: `main`
4. Marque:
   - ✅ Require a pull request before merging
   - ✅ Require approvals (mínimo 1)
   - ✅ Require status checks to pass before merging
   - ✅ Require branches to be up to date before merging

## 📝 Guia de Commits

Use mensagens de commit claras e concisas:

```
feat: descreve a nova funcionalidade
fix: corrige um bug específico
refactor: reorganiza código sem alterar funcionalidade
style: mudanças de formatação ou estilo (sem alterar lógica)
docs: atualiza documentação
test: adiciona ou modifica testes
chore: tarefas de manutenção (deps, config, etc)
```

Exemplo:
```bash
git commit -m "feat: adicionar validação de email no formulário de contacto"
git commit -m "fix: corrigir altura do carrossel em mobile"
git commit -m "docs: atualizar README com instruções de setup"
```

## 🚢 Deploy

### Vercel (Recomendado)
1. Conecte o repositório GitHub ao Vercel
2. Configure a branch `main` para deploy automático
3. Cada push para `main` dispara um novo build

### GitHub Pages
```bash
npm run build
npm install -g gh-pages
gh-pages -d build
```

### Alternativas
- Netlify
- AWS Amplify
- Firebase Hosting

## 🐛 Troubleshooting

### Porta 3000 já está em uso
```bash
# O React sugerirá usar outra porta. Aceite (yes)
# Ou mate o processo:
# Windows: lsof -i :3000 (WSL) ou netstat -ano | findstr :3000
# Mac/Linux: lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

### Erros de TypeScript
- Verifique se todos os tipos estão declarados
- Use `npm run build` para validar antes de commit

### Conflitos de Merge
```bash
# Abra os arquivos com conflito
# Resolva manualmente as diferenças
git add .
git commit -m "resolve: conflitos de merge em feature/X"
git push origin feature/sua-funcionalidade
```

## 📞 Contato e Suporte

- **Líder/Master**: [Nome do Responsável]
- **Email**: seu-email@example.com
- **Issues**: Abra uma issue no GitHub para bugs ou sugestões

## 📄 Licença

Este projeto é de uso privado para o time de desenvolvimento.

---

**Última atualização**: 12 de novembro de 2025
