import { NextRequest, NextResponse } from 'next/server';
import { PinataSDK } from "pinata";

// Configuration Pinata côté serveur avec variables d'environnement
if (!process.env.NEXT_PUBLIC_PINATA_JWT || !process.env.NEXT_PUBLIC_PINATA_GATEWAY) {
  throw new Error('Missing required Pinata environment variables');
}

const pinata = new PinataSDK({
  pinataJwt: process.env.NEXT_PUBLIC_PINATA_JWT,
  pinataGateway: process.env.NEXT_PUBLIC_PINATA_GATEWAY,
});

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const metadata = formData.get('metadata') as string;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Upload de l'image
    console.log('Uploading image to IPFS...');
    const imageUpload = await pinata.upload.public.file(file);
    const imageUrl = `https://ipfs.io/ipfs/${imageUpload.cid}`;
    console.log('Image uploaded:', imageUrl);

    // Si des métadonnées sont fournies, les uploader aussi
    if (metadata) {
      const parsedMetadata = JSON.parse(metadata);
      parsedMetadata.image = imageUrl;

      // Créer le fichier JSON des métadonnées
      const metadataBlob = new Blob([JSON.stringify(parsedMetadata, null, 2)], {
        type: 'application/json'
      });
      
      const metadataFile = new File([metadataBlob], 'metadata.json', {
        type: 'application/json'
      });

      console.log('Uploading metadata to IPFS...');
      const metadataUpload = await pinata.upload.public.file(metadataFile);
      const metadataUrl = `https://ipfs.io/ipfs/${metadataUpload.cid}`;
      console.log('Metadata uploaded:', metadataUrl);

      return NextResponse.json({
        imageUrl,
        metadataUrl,
        metadata: parsedMetadata
      });
    }

    return NextResponse.json({ imageUrl });

  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Upload failed', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
} 