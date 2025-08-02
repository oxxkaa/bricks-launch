# Configuration du Déploiement BricksFi

## Variables d'environnement requises

Créez un fichier `.env.local` à la racine du projet avec les variables suivantes :

```env
# Configuration IPFS avec Pinata
NEXT_PUBLIC_PINATA_JWT=your_pinata_jwt_token_here
NEXT_PUBLIC_PINATA_GATEWAY=your_pinata_gateway_url_here

# Configuration des contrats (Base network)
NEXT_PUBLIC_FACTORY_ADDRESS=0x1234567890123456789012345678901234567890

# Configuration Wallet Connect
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id_here
```

## Étapes pour déployer le contrat Factory

1. **Déployez le contrat Factory** sur Base network en utilisant le fichier `Bricks.sol`
2. **Copiez l'adresse du contrat déployé** 
3. **Ajoutez l'adresse** dans `.env.local` sous `NEXT_PUBLIC_FACTORY_ADDRESS`

## Exemple d'adresse valide

```
NEXT_PUBLIC_FACTORY_ADDRESS=0x742d35Cc6634C0532925a3b8D56A9d4d9C8A2fB1
```

⚠️ **Important** : L'adresse doit être une adresse Ethereum valide de 42 caractères commençant par `0x`.

## Vérification

Une fois configuré, l'interface vérifiera automatiquement que l'adresse est valide avant d'autoriser le déploiement de tokens.