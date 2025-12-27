import {AfterViewInit, Component, OnInit} from '@angular/core';
import {ImageService} from "../../services/image.service";
import {MatTooltip} from "@angular/material/tooltip";
import {DownloadableImageComponent} from "../downloadable-image/downloadable-image.component";
import {NgClass, NgIf} from "@angular/common";
import {ActivatedRoute} from "@angular/router";
import {InpaintingModel} from "../../models/InpaintingModel";
import {InpaintingsService} from "../../services/Inpaintings.service";
import {DotAnimationComponent} from "../dot-animation/dot-animation.component";

@Component({
  selector: 'app-design-details',
  standalone: true,
  imports: [
    MatTooltip,
    DownloadableImageComponent,
    NgIf,
    NgClass,
    DotAnimationComponent
  ],
  templateUrl: './design-details.component.html',
  styleUrl: './design-details.component.css'
})
export class DesignDetailsComponent implements OnInit, AfterViewInit {
  image: string = '';
  image2: string | null = null;
  imageValueInit = 0;
  imageValueFirstCard = 0;
  imageValueSecondCard = 0;
  inpaintingDetails: InpaintingModel;
  base64 = 'data:image/jpeg;base64,'
  isLoading: boolean = true;

  constructor(private imageService: ImageService,
              private inpaintingsService: InpaintingsService,
              private activatedRoute: ActivatedRoute,) {
  }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      const id: string = params['id'];
      const url = this.activatedRoute.snapshot.url.map(segment => segment.path).join('/');

      if (url.includes('text-inpainting')) {
        this.get_textInpaiting_details(id)
      } else if (url.includes('image-inpainting')) {
        this.get_imageInpaiting_details(id)
      }

    });
  }

  ngAfterViewInit(): void {
    this.isLoading = false;
  }

  get_textInpaiting_details(id: string) {
    this.inpaintingsService.get_textInpainting_by_id(id).pipe().subscribe(result => {
      this.inpaintingDetails = result;
      this.inpaintingDetails.isTextInpaint = true;
    })
  }

  get_imageInpaiting_details(id: string) {
    this.inpaintingsService.get_imageInpainting_by_id(id).pipe().subscribe(result => {
      this.inpaintingDetails = result;
      this.inpaintingDetails.isTextInpaint = false;
    })
  }

  getChangedImage(imageValue: number, card_number: number) {
    if (card_number == 0)
      this.imageValueInit = imageValue;
    else if (card_number == 1)
      this.imageValueFirstCard = imageValue
    else if (card_number == 2)
      this.imageValueSecondCard = imageValue
  }
}
