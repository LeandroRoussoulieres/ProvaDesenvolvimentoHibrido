# Catalogo - Prova A2 de Desenvolvimento Hibrido

App Expo herdado de outra equipe. Ele lista produtos da API https://dummyjson.com/products,
mostra o detalhe de cada produto com avaliacoes salvas no Firebase (Firestore) e permite favoritar.
A equipe saiu e o app nao roda mais.

## Aluno

- Nome: Leandro Roussoulieres Ribeiro
- Matricula: 1250114110

## Como rodar

```bash
npm install
npx expo start
```

Depois abra no navegador (tecla `w`), no emulador Android (tecla `a`) ou no Expo Go pelo QR Code.

## Questao 1 - Defeitos que impediam o app de funcionar

| Arquivo | O que estava errado | Como corrigi |

Arquivo: App.js    	
        O que estava errado: Importava ProdutoScreen, arquivo que não existe no projeto.	
        Como corrigi: Corrigi a importação para DetalheScreen, utilizando o caminho correto.

Arquivo: App.js	
        O que estava errado:	A rota de detalhes utilizava o componente incorreto.
        Como corrigi: Atualizei o componente da rota Detalhe para DetalheScreen.

Arquivo: App.js	
        O que estava errado:	O contexto de favoritos não estava disponibilizado para as telas.	
        Como corrigi:   Importei FavoritosProvider e envolvi o NavigationContainer com ele.

Arquivo: ListaScreen.js 
        O que estava errado: A navegação enviava o parâmetro id, mas a tela de detalhes esperava produtoId.
        Como corrigi: Corrigi o parâmetro enviado na navegação para produtoId.

## Questao 2 - Avaliacoes no Firebase

- ID do meu projeto Firebase: catalogo-prova-a2-550c6

## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
Arquivo: src/services/sessao.js
    Problema: Token armazenado no AsyncStorage, que utiliza Local Storage na Web.
    Risco: Exposição do token e do e-mail a scripts maliciosos e possibilidade de roubo da sessão.
    Como corrigi: Utilizei SecureStore no Android/iOS e armazenamento apenas em memória na Web, removendo o token antigo do Local Storage.

Arquivo: src/screens/DetalheScreen.js
    Problema: setInterval não era encerrado ao sair da tela.
    Risco: Acúmulo de temporizadores e requisições HTTP desnecessárias.
    Como corrigi: Armazenei o identificador do intervalo e implementei clearInterval na função de limpeza do useEffect.
