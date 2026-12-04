# Sistema ANA — mobile · Lançador

Proposta de interface **para celular** do assistente de IA do TJMA. Uma de cinco versões
mobile, cada uma com esqueleto, tipografia, cores e cena 3D próprios, em repositórios separados.

- Site: https://quindell777.github.io/tjma-ana-mobile-lancador/
- Esqueleto: tela de apps com widgets e dock; ferramentas abrem como apps; martelo 3D em traço de quadrinho
- Visual: Archivo largo + JetBrains Mono · amarelo e preto · contornos e sombras duras
- Código da versão: `src/mobile/m5-lancador` · cena 3D: `src/mobile/scenes/GavelScene.tsx`

Todas as ferramentas têm tela própria e funcionam localmente: Assistente, Minutadora, Multi-Agent,
Synapses, Analisador em Lotes, Anonimizações, Meus prompts, Prompts do TJMA, Painel de indicadores,
Alertas, Credenciais e Meu status.

```bash
npm install
npm run dev
```

O login é fictício (qualquer usuário e senha) e o Assistente responde sempre "Teste concluído.".
No computador, o app aparece numa coluna de celular centralizada.
