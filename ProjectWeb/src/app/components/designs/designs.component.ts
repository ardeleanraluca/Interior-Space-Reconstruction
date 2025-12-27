import {Component, OnInit} from '@angular/core';
import {ImageService} from "../../services/image.service";
import {InpaintingsService} from "../../services/Inpaintings.service";
import {InpaintingModel} from "../../models/InpaintingModel";
import {NgForOf, NgIf, NgOptimizedImage} from "@angular/common";
import {MatIcon} from "@angular/material/icon";
import {forkJoin} from "rxjs";
import {ActivatedRoute, Router} from "@angular/router";
import {DotAnimationComponent} from "../dot-animation/dot-animation.component";
import {JwtService} from "../../services/jwt.service";

@Component({
  selector: 'app-designs',
  standalone: true,
  imports: [
    NgForOf,
    NgOptimizedImage,
    MatIcon,
    NgIf,
    DotAnimationComponent
  ],
  templateUrl: './designs.component.html',
  styleUrl: './designs.component.css'
})

export class DesignsComponent implements OnInit {

  inpaintings: InpaintingModel[] = []
  isLoading = true;
  url: string = '';

  constructor(private imageService: ImageService,
              private router: Router,
              private jwt: JwtService,
              private activatedRoute: ActivatedRoute,
              private inpaintService: InpaintingsService) {
  }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      const url = this.activatedRoute.snapshot.url.map(segment => segment.path).join('/');

      this.url = url

      if (url == 'my-designs') {
        this.fetch_my_designes()
      } else if (url == 'designs') {
        this.fetch_all_designes()
      }
    });

  }

  fetch_all_designes() {
    forkJoin([
      this.inpaintService.get_all_textInpaintings_for_collection(),
      this.inpaintService.get_all_imageInpaintings_for_collection()
    ]).subscribe(
      ([textInpaintingsResult, imageInpaintingsResult]) => {
        const textInpaintings = textInpaintingsResult.map((item: InpaintingModel) => {
          item.initial_image = 'data:image/png;base64,' + item.initial_image;
          item.result_image1 = 'data:image/png;base64,' + item.result_image1;
          item.result_image2 = 'data:image/png;base64,' + item.result_image2;
          item.isTextInpaint = true
          return item;
        });

        const imageInpaintings = imageInpaintingsResult.map((item: InpaintingModel) => {
          item.initial_image = 'data:image/png;base64,' + item.initial_image;
          item.result_image1 = 'data:image/png;base64,' + item.result_image1;
          item.result_image2 = 'data:image/png;base64,' + item.result_image2;
          item.isTextInpaint = false
          return item;
        });
        this.isLoading = false;
        this.inpaintings = textInpaintings.concat(imageInpaintings)
        this.inpaintings.sort((a: InpaintingModel, b: InpaintingModel) => new Date(b.created_at!).getTime() - new Date(a.created_at!).getTime());

      },
      error => {
        this.isLoading = false;
      }
    );
  }

  fetch_my_designes() {
    const userId = this.jwt.getUserFromCookie()?.id
    if (!userId)
      return;

    forkJoin([
      this.inpaintService.get_all_textInpaintings_for_collection_by_userId(userId),
      this.inpaintService.get_all_imageInpaintings_for_collection_by_userId(userId)
    ]).subscribe(
      ([textInpaintingsResult, imageInpaintingsResult]) => {
        const textInpaintings = textInpaintingsResult.map((item: InpaintingModel) => {
          item.initial_image = 'data:image/png;base64,' + item.initial_image;
          item.result_image1 = 'data:image/png;base64,' + item.result_image1;
          item.result_image2 = 'data:image/png;base64,' + item.result_image2;
          item.isTextInpaint = true;
          return item;
        });

        const imageInpaintings = imageInpaintingsResult.map((item: InpaintingModel) => {
          item.initial_image = 'data:image/png;base64,' + item.initial_image;
          item.result_image1 = 'data:image/png;base64,' + item.result_image1;
          item.result_image2 = 'data:image/png;base64,' + item.result_image2;
          item.isTextInpaint = false
          return item;
        });

        this.isLoading = false;
        this.inpaintings = textInpaintings.concat(imageInpaintings)
        this.inpaintings.sort((a: InpaintingModel, b: InpaintingModel) => new Date(b.created_at!).getTime() - new Date(a.created_at!).getTime());
      },
      error => {
        this.isLoading = false;
      }
    );
  }

  viewDetails(id: string, isTextInpainting: boolean) {
    if (isTextInpainting)
      this.router.navigate(['/text-inpainting/details', id])
    else
      this.router.navigate(['/image-inpainting/details', id])
  }
}
