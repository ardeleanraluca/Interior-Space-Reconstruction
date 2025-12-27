# Interior Diffusion Models: Interior Space Reconstruction Preserving Key Objects

## Project Requirements
The goal of this project was to develop a system that integrates generative artificial intelligence to assist and inspire interior design tasks. The focus is primarily on automating the modification of a room while preserving a specific key object and replacing other aspects of the room. The system supports guidance via both textual descriptions and images for the replacement process.

## Proposed Solution
The solution leverages diffusion models for both image generation and the Inpainting step (Figure 1).  

- **Image Generation**: The Stable Diffusion XL (SDXL) model [1] was fine-tuned to specialize in generating interior design images using a custom dataset.  
- **Inpainting**: Both SDXL and a pre-trained Stable Diffusion 2.0 model (SDv2) [2] were used for selective image modification.  

The Inpainting process allows keeping a key object intact while modifying the background. This can be initiated from either an uploaded image or a generated one. Two approaches based on IPAdapter [3] were implemented:

1. **Background Replacement with Uploaded Image**: Uses IPAdapter with two masks—object and background.  
2. **Background Replacement via Text Description**: Supports both the fine-tuned SDXL and the pre-trained SDv2 models for generating the desired background.  

The dataset for SDXL fine-tuning was created via web scraping, collecting interior images and corresponding details to generate image-prompt pairs.

## Personal Contributions
- Collected and curated dataset using web scraping to extract interior images and details, generating final image-prompt pairs.  
- Fine-tuned SDXL using LoRA with the created dataset.  
- Experimented with various Inpainting methods using IPAdapter.  
- Implemented a two-mask Inpainting method segmenting the image into object and background.  
- Designed and implemented the system’s processing workflow.  
- Evaluated the fine-tuned model and Inpainting results using multiple metrics.  
- Developed a web application enabling intuitive background modification operations.

## References
1. D. Podell, Z. English, K. Lacey, A. Blattmann, T. Dockhorn, J. Müller, J. Penna, and R. Rombach, “SDXL: improving latent diffusion models for high-resolution image synthesis,” CoRR, vol. abs/2307.01952, 2023. [Online]. Available: [https://doi.org/10.48550/arXiv.2307.01952](https://doi.org/10.48550/arXiv.2307.01952)  
2. R. Rombach, A. Blattmann, D. Lorenz, P. Esser, B. Ommer: High-Resolution Image Synthesis with Latent Diffusion Models. CoRR abs/2112.10752 (2021)  
3. H. Ye, J. Zhang, S. Liu, X. Han, and W. Yang, “IP-Adapter: Text compatible image prompt adapter for text-to-image diffusion models,” [https://arxiv.org/abs/2308.06721](https://arxiv.org/abs/2308.06721)
