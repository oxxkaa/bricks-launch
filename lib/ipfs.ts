// Interface pour les métadonnées du token
interface TokenMetadata {
  name: string;
  symbol: string;
  description?: string;
  image: string;
  showName: boolean;
  twitter?: string;
  website?: string;
  telegram?: string;
}

// Interface pour les données du formulaire
interface TokenFormData {
  tokenName: string;
  tokenSymbol: string;
  tokenImage: File;
  twitter?: string;
  website?: string;
  telegram?: string;
}

// Fonction principale pour créer un token complet
export async function createTokenOnIPFS(formData: TokenFormData): Promise<{
  imageUrl: string;
  metadataUrl: string;
  metadata: TokenMetadata;
}> {
  try {
    // Préparer les métadonnées
    const metadata: TokenMetadata = {
      name: formData.tokenName,
      symbol: formData.tokenSymbol,
      description: "", // Vide pour l'instant comme dans l'exemple
      image: "", // Sera rempli par l'API
      showName: true,
      twitter: formData.twitter || "",
      website: formData.website || "",
      telegram: formData.telegram || "",
    };

    // Créer FormData pour l'API
    const uploadFormData = new FormData();
    uploadFormData.append('file', formData.tokenImage);
    uploadFormData.append('metadata', JSON.stringify(metadata));

    // Appeler l'API route
    const response = await fetch('/api/ipfs-upload', {
      method: 'POST',
      body: uploadFormData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Upload failed');
    }

    const result = await response.json();
    
    return {
      imageUrl: result.imageUrl,
      metadataUrl: result.metadataUrl,
      metadata: result.metadata
    };
  } catch (error) {
    console.error("Error creating token on IPFS:", error);
    throw error;
  }
} 