# Casa de Elo - Agendamento

Ferramenta criada por [Atauã Pinali Doederlein](#atauã-pinali-doederlein-desenvolvedor) para a Casa de Elo Espaço de Yoga, responsável [Eloir Rocha](#eloir-rocha-proprietário-da-casa-de-elo-espaço-de-yoga).

## Site
Produção:

Homologação: [https://agendamento-delta.vercel.app/](https://agendamento-delta.vercel.app/)
## Repositório: [**https://gitlab.com/casa-de-elo/agendamento**](https://gitlab.com/casa-de-elo/agendamento)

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
    git clone git@gitlab.com:casa-de-elo/agendamento.git

    # HTTPS:
    git clone https://gitlab.com/casa-de-elo/agendamento.git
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

## DOTENV
https://vault.dotenv.org/ui/ui1/project/NGCxGm/environment/82C6oq

[Instruções](https://www.dotenv.org/docs/quickstart)

1. Conectar ao dotenv.org com o comando:
```bash
npx dotenv-vault@latest new vlt_b2e5aa3a44ac0fb297fa59cbf6c02d288300fee7e17ae28f00666c861dbfc93c
```
Você irá se logar na ferramenta, se tiver acesso autorizado por um administrador. Isso criará o arquivo **.env.me** localmente. Não altere esse arquivo. Esse arquivo não deve ser comitado, assim como os demais **.env.**

2. baixe os arquivos de ambiente com o comando respectivo:
```bash
#versão para desenvolvimento
npx dotenv-vault@latest pull

#versão para homologação
npx dotenv-vault@latest pull staging

#versão para produção
npx dotenv-vault@latest pull production
```

3. Se fizer alguma alteração nos arquivos, atualize-os no repositório:
```bash
#versão para desenvolvimento
npx dotenv-vault@latest push

#versão para homologação
npx dotenv-vault@latest push staging

#versão para produção
npx dotenv-vault@latest push production
```
# Contato

## Atauã Pinali Doederlein (desenvolvedor)
[![LinkedIn](https://img.shields.io/badge/linkedin-%230077B5.svg?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ataua-doederlein/)
[![Gmail](https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:ataua.doederlein@gmail.com)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/+55419%20&88652148)



:telephone_receiver: +55 41 98865-2148


## Eloir Rocha (proprietário da Casa de Elo Espaço de Yoga)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/5541996253935)

:envelope_with_arrow: ...

:telephone_receiver: +55 41 99625-3935

:house_with_garden: Rua Estanislau Marks, 175 - Mossugue - Curitiba / PR

<figure style="text-align:center">
<img src='./public/assets/images/namaste.jpg' style="width: clamp(320px, 80%, 900px)"/>
</figure>

teste
