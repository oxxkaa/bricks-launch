'use client';

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X, ChevronDown, Loader2, Upload } from "lucide-react";
import { createTokenOnIPFS } from "@/lib/ipfs";
import { CONTRACTS, FACTORY_ABI, isValidFactoryAddress } from "@/lib/contracts";
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther } from "viem";

interface CreateTokenModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateTokenModal({ isOpen, onClose }: CreateTokenModalProps) {
  const [tokenName, setTokenName] = useState("");
  const [tokenSymbol, setTokenSymbol] = useState("");
  const [tokenImage, setTokenImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [ethAmount, setEthAmount] = useState("0");
  const [socialsOpen, setSocialsOpen] = useState(false);
  const [twitter, setTwitter] = useState("");
  const [telegram, setTelegram] = useState("");
  const [website, setWebsite] = useState("");
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployStatus, setDeployStatus] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { address, isConnected } = useAccount();
  
  // Hooks pour les transactions wagmi
  const { 
    writeContract: writeDeployBricks, 
    data: deployHash, 
    isPending: isDeployPending, 
    error: deployError 
  } = useWriteContract();
  
  const { 
    isLoading: isDeployLoading, 
    isSuccess: isDeploySuccess 
  } = useWaitForTransactionReceipt({
    hash: deployHash,
  });

  // Écouter les changements de statut des transactions
  useEffect(() => {
    if (isDeploySuccess) {
      setDeployStatus("Token created successfully!");
      console.log("Token deployed successfully!");
      
      // Reset form après succès
      setTimeout(() => {
        handleResetForm();
        onClose();
      }, 3000);
    }
  }, [isDeploySuccess, onClose]);

  // Gérer les erreurs de déploiement
  useEffect(() => {
    if (deployError) {
      console.error("Deploy error:", deployError);
      
      const errorMessage = deployError.message.toLowerCase();
      if (errorMessage.includes('user rejected') || 
          errorMessage.includes('user denied') || 
          errorMessage.includes('cancelled') ||
          errorMessage.includes('rejected')) {
        setDeployStatus("Transaction cancelled by user");
      } else {
        setDeployStatus(`Deployment failed: ${deployError.message}`);
      }
      setIsDeploying(false);
      
      // Effacer le message d'erreur après 5 secondes
      setTimeout(() => {
        setDeployStatus("");
      }, 5000);
    }
  }, [deployError]);

  const handleResetForm = () => {
    setTokenName("");
    setTokenSymbol("");
    setTokenImage(null);
    setImagePreview(null);
    setEthAmount("0");
    setTwitter("");
    setTelegram("");
    setWebsite("");
    setDeployStatus("");
    setIsDeploying(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelection(file);
    }
  };

  const handleFileSelection = (file: File) => {
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/jpg')) {
      setTokenImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setDeployStatus("Please select an image in JPEG or PNG format");
      setTimeout(() => setDeployStatus(""), 3000);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelection(file);
    }
  };

  const handleDeploy = async () => {
    if (!tokenName || !tokenSymbol || !tokenImage) {
      setDeployStatus("Name, symbol and image are required");
      return;
    }

    if (!isConnected || !address) {
      setDeployStatus("Please connect your wallet");
      return;
    }

    if (!isValidFactoryAddress()) {
      setDeployStatus("Factory contract address not configured. Please set NEXT_PUBLIC_FACTORY_ADDRESS in .env.local");
      return;
    }

    setIsDeploying(true);
    setDeployStatus("");

    try {
      setDeployStatus("Uploading to IPFS...");
      
      // Upload de l'image et des métadonnées sur IPFS
      const result = await createTokenOnIPFS({
        tokenName,
        tokenSymbol,
        tokenImage,
        twitter,
        telegram,
        website
      });

      setDeployStatus("Deploying token on blockchain...");
      console.log("IPFS upload successful, metadata URL:", result.metadataUrl);

      // Convertir le montant ETH en wei
      const ethAmountInWei = parseEther(ethAmount || "0");

      // Déployer le token avec la fonction deployBricks
      writeDeployBricks({
        address: CONTRACTS.FACTORY as `0x${string}`,
        abi: FACTORY_ABI,
        functionName: 'deployBricks',
        args: [tokenName, tokenSymbol, result.metadataUrl],
        value: ethAmountInWei,
      });

    } catch (error) {
      console.error("Deployment error:", error);
      setDeployStatus(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setIsDeploying(false);
    }
  };

  const isFormValid = tokenName.trim() !== "" && tokenSymbol.trim() !== "" && tokenImage !== null;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <Card className="bg-stone-800 border-stone-600">
          <CardHeader className="relative">
            <Button
              onClick={onClose}
              variant="ghost"
              size="sm"
              className="absolute right-4 top-4 text-stone-400 hover:text-amber-200"
            >
              <X className="w-5 h-5" />
            </Button>
            <CardTitle className="text-2xl font-bold text-amber-200 text-center">
              Create Your Token
            </CardTitle>
            <p className="text-stone-400 text-center">
              Launch your token on BricksFi in minutes
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Token Image */}
            <div>
              <Label className="text-amber-200 mb-2 block">
                Token Image (JPEG/PNG)
              </Label>
              
              {/* Hidden file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept=".jpeg,.jpg,.png"
                onChange={handleImageChange}
                className="hidden"
              />
              
              {/* Drag and Drop Zone */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all duration-200 hover:border-amber-400 hover:bg-amber-400/5 ${
                  isDragOver
                    ? 'border-amber-400 bg-amber-400/10'
                    : 'border-stone-600 bg-stone-700/50'
                }`}
              >
                {imagePreview ? (
                  <div className="relative inline-block">
                    <img
                      src={imagePreview}
                      alt="Token preview"
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setTokenImage(null);
                        setImagePreview(null);
                      }}
                      className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs transition-colors"
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <div>
                    <Upload className="w-8 h-8 text-stone-400 mx-auto mb-2" />
                    <p className="text-stone-400 mb-2">
                      {isDragOver ? (
                        "Drop image here"
                      ) : (
                        <>
                          Drag and drop an image here
                          <br />
                          <span className="text-xs text-stone-500">or click to select</span>
                        </>
                      )}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Token Name & Symbol */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name" className="text-amber-200 mb-2 block">
                  Token Name *
                </Label>
                <Input
                  id="name"
                  value={tokenName}
                  onChange={(e) => setTokenName(e.target.value)}
                  placeholder="e.g., BricksCoin"
                  className="bg-stone-700 border-stone-600 text-amber-200 focus:ring-amber-400 focus:border-amber-400"
                  required
                />
              </div>
              <div>
                <Label htmlFor="symbol" className="text-amber-200 mb-2 block">
                  Token Symbol *
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400">$</span>
                  <Input
                    id="symbol"
                    value={tokenSymbol}
                    onChange={(e) => setTokenSymbol(e.target.value.toUpperCase())}
                    placeholder="BRICK"
                    className="pl-8 bg-stone-700 border-stone-600 text-amber-200 focus:ring-amber-400 focus:border-amber-400"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Socials */}
            <div>
              <button
                type="button"
                onClick={() => setSocialsOpen(!socialsOpen)}
                className="flex items-center justify-between w-full text-left text-amber-200 font-semibold mb-2"
              >
                Social Networks (Optional)
                <ChevronDown className={`h-4 w-4 transition-transform ${socialsOpen ? 'rotate-180' : ''}`} />
              </button>
              {socialsOpen && (
                <div className="space-y-3">
                  <Input
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://your-website.com"
                    className="bg-stone-700 border-stone-600 text-amber-200 focus:ring-amber-400 focus:border-amber-400"
                  />
                  <Input
                    value={twitter}
                    onChange={(e) => setTwitter(e.target.value)}
                    placeholder="@your_twitter"
                    className="bg-stone-700 border-stone-600 text-amber-200 focus:ring-amber-400 focus:border-amber-400"
                  />
                  <Input
                    value={telegram}
                    onChange={(e) => setTelegram(e.target.value)}
                    placeholder="@your_telegram"
                    className="bg-stone-700 border-stone-600 text-amber-200 focus:ring-amber-400 focus:border-amber-400"
                  />
                </div>
              )}
            </div>

            {/* ETH Amount */}
            <div>
              <Label htmlFor="ethAmount" className="text-amber-200 mb-2 block">
                ETH Amount to Send (Optional)
              </Label>
              <div className="relative">
                <Input
                  id="ethAmount"
                  type="number"
                  value={ethAmount}
                  onChange={(e) => {
                    const value = e.target.value;
                    const numValue = parseFloat(value);
                    
                    if (value === '' || value === '0' || (numValue >= 0 && numValue <= 10)) {
                      setEthAmount(value);
                    }
                  }}
                  min="0"
                  max="10"
                  step="0.01"
                  placeholder="0.00"
                  className="pr-16 bg-stone-700 border-stone-600 text-amber-200 focus:ring-amber-400 focus:border-amber-400 no-spinners"
                />
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-amber-400 font-medium">
                  ETH
                </span>
              </div>

            </div>



            {/* Deploy Button */}
            <Button
              onClick={handleDeploy}
              disabled={!isFormValid || isDeploying || isDeployPending || isDeployLoading}
              className={`w-full py-3 font-semibold transition-all duration-300 ${
                isFormValid && !isDeploying && !isDeployPending && !isDeployLoading
                  ? 'bg-amber-200 hover:bg-amber-300 text-stone-900'
                  : 'bg-stone-700 text-stone-500 cursor-not-allowed'
              }`}
            >
              {(isDeploying || isDeployPending || isDeployLoading) ? (
                <div className="flex items-center justify-center space-x-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>
                    {isDeployPending || isDeployLoading ? 'Deploying...' : 'Processing...'}
                  </span>
                </div>
              ) : (
                'Create Token'
              )}
            </Button>

            {/* Status Messages */}
            {deployStatus && (
              <p className={`text-sm text-center ${
                deployStatus.includes('Erreur') || deployStatus.includes('Échec') ? 'text-red-400' : 
                deployStatus.includes('succès') ? 'text-green-400' : 'text-amber-400'
              }`}>
                {deployStatus}
              </p>
            )}

            {/* Transaction Status Messages */}
            {isDeployPending && (
              <p className="text-sm text-center text-amber-400">
                Waiting for deployment confirmation...
              </p>
            )}
            {isDeployLoading && (
              <p className="text-sm text-center text-amber-400">
                Deployment transaction processing...
              </p>
            )}

            {!isFormValid && !deployStatus && (
              <p className="text-red-400 text-sm text-center">
                Name, symbol and image are required
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Custom styles to hide number input spinners */}
      <style jsx>{`
        :global(.no-spinners::-webkit-outer-spin-button),
        :global(.no-spinners::-webkit-inner-spin-button) {
          -webkit-appearance: none;
          margin: 0;
        }
        :global(.no-spinners[type=number]) {
          -moz-appearance: textfield;
        }
      `}</style>
    </div>
  );
}