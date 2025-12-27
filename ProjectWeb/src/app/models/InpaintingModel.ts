import {TextInpaintingModel} from "../helpers/TextInpaintingModel";

export interface InpaintingModel {
  id?: string,
  initial_image?: string | File,
  source_image?: string | File,
  kept_object_mask?: string | File,
  prompt?: string,
  initial_image_prompt?: string,
  removed_object_mask?: string | File
  removed_background_mask?: string | File
  replaceable_background_mask?: string | File
  extracted_background?: string | File
  extracted_object?: string | File
  strength?: number,
  result_image1?: string | File,
  result_image2?: string | File,
  user_id?: string,
  isTextInpaint?: boolean
  text_inpainting_model?: TextInpaintingModel | string
  created_at?: Date
}
