# Academia - Gestão de aulas

Esta ferramenta foi inicialmente criada por [Atauã Pinali Doederlein](#atauã-pinali-doederlein-desenvolvedor) para a Casa de Elo Espaço de Yoga, responsável Eloir Rocha. O site atual encontra-se em [https://agendamento-yoga.vercel.app/](https://agendamento-yoga.vercel.app/)

A demanda inicial era:
- Há vários espaços; em cada um, há vária salas
- É possível que sejam criados novos espaços no futuro
- Os espaços podem ser reservados por diferentes instrutores
- Há instrutores usuais, mas há eventuais que podem alugar o espaço para um evento esporádico
- Deve ser possível fazer o controle de alunos por evento

> O site foi posto em produção, e após um período de manutenção, foi considerado entregue / finalizado, sendo que sua atualização foi transferida para outro desenvolvedor. O código que aqui segue representa o estado em que se encontrava até o momento em que foi mantido pelo Atauã, desenvolvedor inicial.

## Site
Produção:
Homologação: [todo](todo)
## Repositório: [**https://github.com/ataua/academia**](https://github.com/ataua/academia)

Obs.: a branch <code>**main**</code> não aceita **push direto**, apenas **merge request**; deve-se utilizar o [GitFlow](https://www.atlassian.com/br/git/tutorials/comparing-workflows/gitflow-workflow), jogando as atualizações na branch **dev**; da branch **dev** é feito o push a partir da branch **homolog** e a partir dessa, solicitar o *merge request* para a **main**.
A branch **homolog** gera automaticamente a versão de homologação.
<pre>
hotfix/..      dev          homolog                main
feature/..      |              |                     |
bugfix/..       |              |                     |
    |  -------> |   ------->   |    -------------->  |
    |   merge   |    merge     |     pull request    |
</pre>
1. Clone:
    ```bash
    # SSH:
    git clone git@github.com:ataua/academia.git

    # HTTPS:
    git clone https://github.com/ataua/academia.git
    ```
2. instalação:
    ```bash
    npm install
    ```
3. rodano localmente:
    ```bash
    npm run dev
    ```

## DB
[Diagrama](https://dbdiagram.io/d/casadeelo%2Fagendamento-6506356c02bd1c4a5eb4ef8c)

## Backlog
[Trello](https://trello.com/b/dLoOnOSu/Agendamento)

# Contato

## Atauã Pinali Doederlein (desenvolvedor)
[![LinkedIn](https://img.shields.io/badge/linkedin-%230077B5.svg?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ataua-doederlein/)
[![Gmail](https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:ataua.doederlein@gmail.com)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/+55419%20&88652148)

:telephone_receiver: +55 41 98865-2148

<figure style="text-align:center">
<img src='./public/assets/images/namaste.jpg' style="width: clamp(320px, 80%, 900px)"/>
</figure>
