import base64
import io
import os
import subprocess

import cv2
import numpy as np
import torch
from PIL import Image, ImageOps
from diffusers import AutoPipelineForInpainting, AutoPipelineForText2Image, StableDiffusionXLImg2ImgPipeline
from diffusers import StableDiffusionInpaintPipeline
from diffusers.image_processor import IPAdapterMaskProcessor
from transformers import CLIPVisionModelWithProjection

from dtos.generate_dto import GenerateDTO
from dtos.image_inpainting_dto import ImageInpaintingDTO
from dtos.text_inpainting_dto import TextInpaintingDTO

refiner = StableDiffusionXLImg2ImgPipeline.from_pretrained(
    "stabilityai/stable-diffusion-xl-refiner-1.0", torch_dtype=torch.float16, use_safetensors=True, variant="fp16"
).to("cuda")

generator = torch.Generator("cuda")

autopipeline_for_generate = AutoPipelineForText2Image.from_pretrained(
    "stabilityai/stable-diffusion-xl-base-1.0", torch_dtype=torch.float16, variant="fp16", use_safetensors=True
)
autopipeline_for_generate.to("cuda")
autopipeline_for_generate.load_lora_weights("SDXL.safetensors")

pipeline_for_textInpaint_SDXL_background = AutoPipelineForInpainting.from_pretrained(
    "diffusers/stable-diffusion-xl-1.0-inpainting-0.1", torch_dtype=torch.float16, variant="fp16"
)

pipeline_for_textInpaint_SDXL_background.load_lora_weights("SDXL.safetensors")

pipeline_for_textInpaintBackground_SDv2 = StableDiffusionInpaintPipeline.from_pretrained(
    "stabilityai/stable-diffusion-2-inpainting",
    torch_dtype=torch.float16,
)

image_encoder = CLIPVisionModelWithProjection.from_pretrained(
    "h94/IP-Adapter",
    subfolder="models/image_encoder",
    torch_dtype=torch.float16
)

pipelineImageInpainting = AutoPipelineForText2Image.from_pretrained(
    "stabilityai/stable-diffusion-xl-base-1.0",
    torch_dtype=torch.float16,
    image_encoder=image_encoder
).to("cuda")

negative_prompt = "unrealistis, low resolution, ugly,painted,unfinished objects, cartoon,Oil painting, drawing,b&w"
positive_prompt = "realistic, ultra hd, high resolution, 8k, "


def base64_to_cv2_image(base64_string):
    if ',' in base64_string:
        base64_string = base64_string.split(',')[1]
    img_data = base64.b64decode(base64_string)
    np_arr = np.frombuffer(img_data, np.uint8)
    img = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)
    return img


def extract_object_from_image(image, mask):
    input_image = base64_to_cv2_image(image)

    input_image_alphachann = np.full((input_image.shape[0], input_image.shape[1]), 255, dtype=np.uint8)
    alpha_image = np.dstack((input_image, input_image_alphachann))
    alpha_image = cv2.resize(alpha_image, (1024, 1024))

    mask_rgba = base64_to_cv2_image(mask)
    mask_rgba = cv2.resize(mask_rgba, (1024, 1024))
    mask_rgba_alpha = np.full((mask_rgba.shape[0], mask_rgba.shape[1]), 255, dtype=np.uint8)
    mask_rgba = np.dstack((mask_rgba, mask_rgba_alpha))

    mask_rgba[:, :, 3] = np.where(mask_rgba[:, :, 0] > 0, 255, 0)

    output_image = np.zeros((alpha_image.shape[0], alpha_image.shape[1], 4), dtype=np.uint8)
    output_image[:, :, :] = [0, 0, 0, 0]

    output_image[:, :, :3] = np.where(mask_rgba[:, :, 0][:, :, np.newaxis] == 255, input_image, output_image[:, :, :3])
    output_image[:, :, 3] = np.where(mask_rgba[:, :, 0] == 255, 255, 0)

    output_path = "extracted_object.png"
    cv2.imwrite(output_path, output_image)


class InpaintingService:
    @staticmethod
    def textInpaintBackground(textInpainting: TextInpaintingDTO):
        init_image_data = base64.b64decode(textInpainting.initial_image.split(',')[1])
        init_image = io.BytesIO(init_image_data)
        init_image = Image.open(init_image)

        mask_image_data = base64.b64decode(textInpainting.kept_object_mask.split(',')[1])
        mask_image = io.BytesIO(mask_image_data)
        mask_image = Image.open(mask_image)
        mask_image = ImageOps.invert(mask_image.convert("RGB"))

        init_image = init_image.resize((1024, 1024))
        mask_image = mask_image.resize((1024, 1024))

        if (textInpainting.text_inpainting_model == 0):
            pipeline_for_textInpaint_SDXL_background.enable_model_cpu_offload()
            images = pipeline_for_textInpaint_SDXL_background(
                prompt=textInpainting.prompt,
                image=init_image,
                num_images_per_prompt=2,
                mask_image=mask_image,
                guidance_scale=8.0,
                num_inference_steps=30,
                strength=textInpainting.strength,
                generator=torch.Generator("cuda"),
            ).images
        else:
            pipeline_for_textInpaintBackground_SDv2.enable_model_cpu_offload()
            images = pipeline_for_textInpaintBackground_SDv2(
                prompt=textInpainting.prompt,
                image=init_image,
                mask_image=mask_image,
                strength=textInpainting.strength,
                width=1024,
                height=1024,
                generator=generator,
                num_images_per_prompt=2).images

        base64_strs = []
        for image in images:
            byte_arr = io.BytesIO()
            image.save(byte_arr, format='JPEG')
            byte_data = byte_arr.getvalue()
            base64_str = base64.b64encode(byte_data).decode('utf-8')
            base64_strs.append(base64_str)

        return base64_strs

    @staticmethod
    def photoInpaintBackground(imageInpainting: ImageInpaintingDTO):
        extract_object_from_image(imageInpainting.initial_image, imageInpainting.kept_object_mask)

        new_image_data = base64.b64decode(imageInpainting.source_image.split(',')[1])
        new_image = io.BytesIO(new_image_data)
        new_image = Image.open(new_image)
        new_image = new_image.resize((1024, 1024))
        new_image.save('libraries/colab_libs/lama/data_for_prediction/new_background.jpg')

        mask_new_image_object_data = base64.b64decode(imageInpainting.removed_object_mask.split(',')[1])
        mask_new_image_object = io.BytesIO(mask_new_image_object_data)
        mask_new_image_object = Image.open(mask_new_image_object)
        mask_new_image_object = mask_new_image_object.resize((1024, 1024))
        mask_new_image_object.convert('RGB').save(
            'libraries/colab_libs/lama/data_for_prediction/new_background_mask.png')

        path = "libraries/colab_libs/lama"
        os.chdir(path)

        command = "PYTHONPATH=. TORCH_HOME=$(pwd) python3 bin/predict.py model.path=$(pwd)/big-lama indir=$(pwd)/data_for_prediction outdir=/ralard dataset.img_suffix=.jpg > /dev/null"

        result = subprocess.run(command, shell=True, executable='/bin/bash', stdout=subprocess.PIPE,
                                stderr=subprocess.PIPE)

        print("STDOUT:", result.stdout.decode('utf-8'))
        print("STDERR:", result.stderr.decode('utf-8'))

        path = "/ralard"

        os.chdir(path)
        torch.cuda.empty_cache()

        mask_new_image_background = ImageOps.invert(mask_new_image_object.convert("RGB"))

        processor = IPAdapterMaskProcessor()
        masks = processor.preprocess(
            [mask_new_image_object, mask_new_image_background])  # object_to_be_removed_mask si new_background_mask

        kept_object = Image.open("extracted_object.png")
        background = Image.open("new_background_mask.png")

        refinedBackgroundImage = refiner(prompt='', image=background, generator=generator).images[0]
        torch.cuda.empty_cache()

        ip_images = [[kept_object], [refinedBackgroundImage]]

        torch.cuda.empty_cache()
        pipelineImageInpainting.load_ip_adapter("h94/IP-Adapter", subfolder="sdxl_models",
                                                weight_name=["ip-adapter-plus_sdxl_vit-h.safetensors"] * 2)
        pipelineImageInpainting.set_ip_adapter_scale([imageInpainting.strength, imageInpainting.strength])
        torch.cuda.empty_cache()

        torch.cuda.empty_cache()
        images = pipelineImageInpainting(
            prompt=positive_prompt + imageInpainting.prompt,
            ip_adapter_image=ip_images,
            negative_prompt=negative_prompt,
            num_inference_steps=50,
            num_images_per_prompt=2,
            generator=generator,
            cross_attention_kwargs={"ip_adapter_masks": masks}
        ).images
        torch.cuda.empty_cache()

        refinedResultImages = []
        for image in images:
            refinedResultImage = refiner(prompt=imageInpainting.prompt, image=image, generator=generator).images[
                0].resize((1024, 1024))
            torch.cuda.empty_cache()

            byte_arr = io.BytesIO()
            refinedResultImage.save(byte_arr, format='JPEG')
            byte_data = byte_arr.getvalue()
            base64_str = base64.b64encode(byte_data).decode('utf-8')

            refinedResultImages.append(base64_str)

        for image in [kept_object, refinedBackgroundImage]:
            byte_arr = io.BytesIO()
            image.save(byte_arr, format='PNG')
            byte_data = byte_arr.getvalue()
            base64_str = base64.b64encode(byte_data).decode('utf-8')

            refinedResultImages.append(base64_str)

        return refinedResultImages

    @staticmethod
    def generateImages(generateDTO: GenerateDTO):
        if generateDTO.seed is None:
            images = autopipeline_for_generate(
                prompt=generateDTO.prompt,
                num_inference_steps=generateDTO.steps,
                strength=generateDTO.strength,
                apply_watermark=False,
                num_images_per_prompt=generateDTO.number_of_images,
                seed=generateDTO.seed,
                negative_prompt=negative_prompt).images
        else:
            images = autopipeline_for_generate(
                prompt=generateDTO.prompt,
                num_inference_steps=generateDTO.steps,
                strength=generateDTO.strength,
                apply_watermark=False,
                num_images_per_prompt=generateDTO.number_of_images,
                seed=generateDTO.seed,
                negative_prompt=negative_prompt).images

        refinedResultImages = []
        for image in images:
            refinedResultImage = refiner(prompt=generateDTO.prompt, image=image, generator=generator).images[0].resize(
                (1024, 1024))
            torch.cuda.empty_cache()

            byte_arr = io.BytesIO()
            refinedResultImage.save(byte_arr, format='JPEG')
            byte_data = byte_arr.getvalue()
            base64_str = base64.b64encode(byte_data).decode('utf-8')

            refinedResultImages.append(base64_str)

        return refinedResultImages
