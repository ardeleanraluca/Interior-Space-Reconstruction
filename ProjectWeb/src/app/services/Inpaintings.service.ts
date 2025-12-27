import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpResponse} from '@angular/common/http';
import {Observable} from 'rxjs';
import {InpaintingModel} from "../models/InpaintingModel";
import {ImageService} from "./image.service";

const LOCAL_API = 'http://localhost:5000';

@Injectable({
  providedIn: 'root',
})
export class InpaintingsService {
  constructor(private http: HttpClient, private imageService: ImageService) {
  }

  save_textInpainting(textInpainting: InpaintingModel): Observable<any> {
    const formData = new FormData();
    const data: InpaintingModel = {
      prompt: textInpainting.prompt,
      initial_image_prompt: textInpainting.initial_image_prompt,
      strength: +textInpainting.strength!,
      user_id: textInpainting.user_id,
      text_inpainting_model: textInpainting.text_inpainting_model!
    }

    formData.append('data', JSON.stringify(data));
    formData.append('initial_image', this.imageService.fromBase64ToFile(textInpainting.initial_image as string));
    formData.append('kept_object_mask', this.imageService.fromBase64ToFile(textInpainting.kept_object_mask as string));
    formData.append('result_image1', this.imageService.fromBase64ToFile(textInpainting.result_image1 as string));
    formData.append('result_image2', this.imageService.fromBase64ToFile(textInpainting.result_image2 as string));

    return this.http.post(
      LOCAL_API + '/textInpainting/add',
      formData
    );
  }

  save_imageInpainting(imageInpainting: InpaintingModel): Observable<any> {
    const formData = new FormData();
    const data: InpaintingModel = {
      prompt: imageInpainting.prompt,
      initial_image_prompt: imageInpainting.initial_image_prompt,
      strength: +imageInpainting.strength!,
      user_id: imageInpainting.user_id,
    }

    formData.append('data', JSON.stringify(data));
    formData.append('initial_image', this.imageService.fromBase64ToFile(imageInpainting.initial_image as string));
    formData.append('source_image', this.imageService.fromBase64ToFile(imageInpainting.source_image as string));
    formData.append('kept_object_mask', this.imageService.fromBase64ToFile(imageInpainting.kept_object_mask as string));
    formData.append('removed_object_mask', this.imageService.fromBase64ToFile(imageInpainting.removed_object_mask as string));
    formData.append('extracted_background', this.imageService.fromBase64ToFile(imageInpainting.extracted_background as string));
    formData.append('extracted_object', this.imageService.fromBase64ToFile(imageInpainting.extracted_object as string));
    formData.append('result_image1', this.imageService.fromBase64ToFile(imageInpainting.result_image1 as string));
    formData.append('result_image2', this.imageService.fromBase64ToFile(imageInpainting.result_image2 as string));

    return this.http.post(
      LOCAL_API + '/imageInpainting/add',
      formData
    );
  }

  get_all_textInpaintings_for_collection(): Observable<any> {
    return this.http.get(
      LOCAL_API + '/textInpainting/all-for-collection'
    );
  }

  get_all_textInpaintings_for_collection_by_userId(id: string): Observable<any> {
    return this.http.get(
      LOCAL_API + `/textInpainting/all-for-collection/${id}`
    );
  }

  get_all_imageInpaintings_for_collection(): Observable<any> {
    return this.http.get(
      LOCAL_API + '/imageInpainting/all-for-collection'
    );
  }

  get_all_imageInpaintings_for_collection_by_userId(id: string): Observable<any> {
    return this.http.get(
      LOCAL_API + `/imageInpainting/all-for-collection/${id}`
    );
  }


  get_textInpainting_by_id(id: string): Observable<any> {
    return this.http.get(
      LOCAL_API + `/textInpainting/${id}`
    );
  }

  get_imageInpainting_by_id(id: string): Observable<any> {
    return this.http.get(
      LOCAL_API + `/imageInpainting/${id}`
    );
  }
}
