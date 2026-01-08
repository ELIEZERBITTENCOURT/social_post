# Feed Social

Uma aplicação web moderna de feed de posts estilo rede social, desenvolvida com HTML5, CSS3 e JavaScript puro.


## Sobre o Projeto

Feed Social é uma aplicação web interativa que permite aos usuários criar posts, curtir, comentar e interagir com conteúdo, simulando a experiência de uma rede social moderna.

## Funcionalidades

- **Criar Posts** - Publique seus pensamentos e ideias
- **Sistema de Curtidas** - Curta posts que você gosta
- **Comentários** - Comente em posts e inicie conversas
- **Excluir Posts** - Remova posts com confirmação elegante via modal
- **Timestamps Dinâmicos** - Veja quando cada post e comentário foi criado
- **Design Moderno** - Interface com gradientes, animações e efeitos visuais
- **Responsivo** - Funciona perfeitamente em desktop e dispositivos móveis

## Como Usar

### Instalação

1. Clone este repositório ou baixe o arquivo HTML

2. Abra o arquivo `index.html` em seu navegador preferido

**Pronto!** Não é necessário instalação de dependências ou configuração de servidor.

### Uso Básico

1. **Criar um Post:**
   - Digite seu texto na área "Criar Post"
   - Clique em "Publicar" ou use `Ctrl+Enter` (Windows/Linux) ou `Cmd+Enter` (Mac)

2. **Curtir um Post:**
   - Clique no botão "Curtir" abaixo do post

3. **Comentar:**
   - Clique no botão "Comentar"
   - Digite seu comentário no campo que aparece
   - Pressione `Enter` ou clique em "Enviar"

4. **Excluir um Post:**
   - Clique no botão "Excluir"
   - Confirme a ação no modal que aparece

## Design e Estilo

O projeto utiliza uma paleta de cores moderna com:
- Gradiente principal: Roxo (#667eea) → Violeta (#764ba2)
- Background cards: Branco com sombras sutis
- Comentários: Fundo cinza claro (#f8f9fa)
- Botão excluir: Gradiente vermelho (#ff6b6b → #ee5a6f)

### Animações

- Fade in ao carregar posts
- Slide up nos novos posts
- Efeitos hover nos botões
- Modal com backdrop blur

## Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização moderna com flexbox, gradientes e animações
- **JavaScript (Vanilla)** - Lógica e interatividade sem dependências

## Estrutura de Dados

### Post
```javascript
{
  id: timestamp,
  content: "Texto do post",
  author: "Usuário",
  timestamp: Date,
  likes: 0
}
```

### Comentário
```javascript
{
  id: timestamp,
  text: "Texto do comentário",
  author: "Usuário",
  timestamp: Date
}
```

## Atalhos de Teclado

| Atalho | Ação |
|--------|------|
| `Ctrl+Enter` / `Cmd+Enter` | Publicar post |
| `Enter` (no campo de comentário) | Enviar comentário |
| `ESC` | Fechar modal de exclusão |

## Melhorias Futuras

Possíveis implementações para versões futuras:

- Sistema de autenticação de usuários
- Edição de posts e comentários
- Upload de imagens
- Respostas a comentários (threads)
- Compartilhamento de posts
- Busca e filtros
- Perfis de usuários
- Persistência de dados (localStorage ou backend)
- Notificações em tempo real
- Modo escuro
- Emojis e GIFs

## Contribuindo

Contribuições são sempre bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abrir um Pull Request

## Licença

Este projeto é livre para uso educacional e pessoal.

**Versão:** 1.0.0  
**Última atualização:** Janeiro 2026