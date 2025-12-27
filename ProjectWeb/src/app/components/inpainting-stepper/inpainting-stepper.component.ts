import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {MatButton, MatIconButton} from "@angular/material/button";
import {MatError, MatFormField, MatHint, MatLabel, MatSuffix} from "@angular/material/form-field";
import {MatIcon} from "@angular/material/icon";
import {MatInput} from "@angular/material/input";
import {MatTooltip} from "@angular/material/tooltip";
import {NgClass, NgIf} from "@angular/common";
import {Router, RouterLink} from "@angular/router";
import {
  MatStep,
  MatStepLabel,
  MatStepper,
  MatStepperIcon,
  MatStepperNext,
  MatStepperPrevious
} from "@angular/material/stepper";
import {FormBuilder, ReactiveFormsModule, Validators} from "@angular/forms";
import {ImageService} from "../../services/image.service";
import {CdkTextareaAutosize} from "@angular/cdk/text-field";
import {ChatLabelComponent} from "../chat-label/chat-label.component";
import {InpaintingsService} from "../../services/Inpaintings.service";
import {provideNativeDateAdapter} from "@angular/material/core";
import {InpaintingModel} from "../../models/InpaintingModel";
import {ChatAssistantComponent} from "../chat-assistant/chat-assistant.component";
import {GeneratorService} from "../../services/Generator.service";
import {JwtService} from "../../services/jwt.service";
import {DotAnimationComponent} from "../dot-animation/dot-animation.component";
import {TextInpaintingModel} from "../../helpers/TextInpaintingModel";
import {DownloadableImageComponent} from "../downloadable-image/downloadable-image.component";

@Component({
  selector: 'app-inpainting-stepper',
  standalone: true,
  imports: [
    RouterLink,
    MatFormField,
    MatInput,
    MatIcon,
    MatHint,
    MatLabel,
    MatButton,
    MatSuffix,
    NgIf,
    NgClass,
    MatTooltip,
    MatStepLabel,
    MatStep,
    ReactiveFormsModule,
    MatStepperPrevious,
    MatStepperNext,
    MatStepper,
    CdkTextareaAutosize,
    MatStepperIcon,
    ChatLabelComponent,
    ChatAssistantComponent,
    DotAnimationComponent,
    MatError,
    MatIconButton,
    DownloadableImageComponent
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './inpainting-stepper.component.html',
  styleUrl: './inpainting-stepper.component.css'
})
export class InpaintingStepperComponent implements OnInit {
  showChat: boolean = false;
  sliderValue: number = 10;
  sliderValueStep3: number = 10;
  imageData: any;
  imageDataStep3: any;
  currentStep: number = 0;
  uploadNewPhoto: boolean = false;
  shouldReinitCanvasStep3: boolean = false;
  shouldKeepStep3: boolean = false;
  step2UploadOptionText: string = 'Upload Photo';
  strengthValue = 0.8;
  strengthValueTextInpainting = 0.99;

  @ViewChild('canvasEl', {static: true}) canvasEl: ElementRef<HTMLCanvasElement>;
  @ViewChild('highlightCanvas', {static: true}) highlightCanvas: ElementRef<HTMLCanvasElement>;

  @ViewChild('stepper') stepper: MatStepper;
  @ViewChild('fileInputStep2') fileInputStep2: ElementRef<HTMLInputElement>;

  img: any;
  canvas: HTMLCanvasElement;
  hCanvas: HTMLCanvasElement;
  highlightCtx: CanvasRenderingContext2D;
  ctx: CanvasRenderingContext2D;

  imgStep3: any;
  canvasStep3: HTMLCanvasElement;
  hCanvasStep3: HTMLCanvasElement;
  highlightCtxStep3: CanvasRenderingContext2D;
  ctxStep3: CanvasRenderingContext2D;

  isDrawing: boolean = false;
  lastX: number | undefined;
  lastY: number | undefined;


  options: string[] = ['uploadStepper', 'generateStepper'];
  selectedId: string = '';

  modelOptions: string[] = ['model1', 'model2'];
  selectedModelId: TextInpaintingModel = TextInpaintingModel.SDXL;

  secondFormGroup = this._formBuilder.group({
    option: [this.selectedId, Validators.required],
    image: [' ', Validators.required]
  });

  resultIsLoading: boolean = false;

  thirdFormGroup = this._formBuilder.group({
    container1: this._formBuilder.group({
      prompt1: [{value: '', disabled: this.resultIsLoading}, Validators.required],
    }),
    container2: this._formBuilder.group({
      prompt2: [{value: '', disabled: this.resultIsLoading}, Validators.required],
      model: [TextInpaintingModel.SDXL, Validators.required]
    }),
  });


  result1: string = '';
  result2: string = ''

  constructor(private _formBuilder: FormBuilder,
              private router: Router,
              private jtw: JwtService,
              private InpaintService: InpaintingsService,
              private GeneratorService: GeneratorService,
              private imageService: ImageService) {
  }

  ngOnInit(): void {
    this.canvas = this.canvasEl.nativeElement;
    this.ctx = this.canvas.getContext('2d')!;
    this.hCanvas = this.highlightCanvas.nativeElement;
    this.highlightCtx = this.hCanvas.getContext('2d')!;

    this.imageData = this.imageService.getImageData();
    const img = new Image();
    img.onload = () => {
      this.img = img;
      this.canvas.width = 650;
      this.canvas.height = 650;
      this.hCanvas.width = 650;
      this.hCanvas.height = 650;

      this.highlightCtx.fillStyle = 'black';
      this.highlightCtx.fillRect(0, 0, 650, 650);
    };
    img.src = this.imageData;
  }

  receiveShouldDisplayChat(value: boolean) {
    this.showChat = value;
  }

  onMouseDown(event: MouseEvent) {
    this.isDrawing = true;
    this.lastX = event.offsetX;
    this.lastY = event.offsetY;
  }

  onMouseMove(event: MouseEvent) {
    if (!this.isDrawing || this.resultIsLoading) return;
    if (this.currentStep != 2 && this.sliderValue == 0) return;
    if (this.currentStep == 2 && this.sliderValueStep3 == 0) return;

    const x = event.offsetX;
    const y = event.offsetY;
    if (this.currentStep !== 2) {
      this.draw(this.ctx, x, y, this.sliderValue);
      this.draw(this.highlightCtx, x, y, this.sliderValue, true);
    } else {
      this.draw(this.ctxStep3, x, y, this.sliderValueStep3);
      this.draw(this.highlightCtxStep3, x, y, this.sliderValueStep3, true);
    }

    this.lastX = x;
    this.lastY = y;

  }

  draw(canvas: CanvasRenderingContext2D, x: number, y: number, sliderValue: number, forMask: boolean = false) {
    canvas.lineCap = 'round';
    canvas.lineJoin = "round";
    canvas.strokeStyle = forMask ? 'white' : '#ffd758';
    canvas.beginPath();
    canvas.lineWidth = sliderValue * 3;
    canvas.moveTo(this.lastX!, this.lastY!);
    canvas.lineTo(x, y);
    canvas.stroke();
  }


  onMouseUp(event: MouseEvent) {
    this.isDrawing = false;
    this.lastX = undefined;
    this.lastY = undefined;
  }

  cleanCanvas(id: number) {
    if (id == 1) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.highlightCtx.fillStyle = 'black';
      this.highlightCtx.fillRect(0, 0, 650, 650);
      this.sliderValue = 10;
    } else if (id == 2) {
      this.ctxStep3.clearRect(0, 0, this.canvasStep3.width, this.canvasStep3.height);
      this.highlightCtxStep3.fillStyle = 'black';
      this.highlightCtxStep3.fillRect(0, 0, 650, 650);
      this.sliderValueStep3 = 10;
    }
  }

  isCanvasEmpty(canvasId: number): boolean {
    if (canvasId == 1) {
      const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height).data;
      return !imageData.some((value, index) => index % 4 === 3 && value !== 0)
    } else if (canvasId == 2) {
      if (!this.ctxStep3)
        return true;

      const imageData = this.ctxStep3.getImageData(0, 0, this.canvasStep3.width, this.canvasStep3.height).data;
      return !imageData.some((value, index) => index % 4 === 3 && value !== 0)
    }

    return false;

  }

  updateValue(event: any) {
    if (this.currentStep == 2)
      this.sliderValueStep3 = event.target.value!
    else
      this.sliderValue = event.target.value!;
  }

  onClickOption(id: string) {
    if (this.resultIsLoading) {
      this.options.forEach((option: string) => {
        if (option != id) {
          const divElem = document.getElementById(option);
          if (divElem) {
            divElem.style.cursor = "default";
          }
        }
      })
      return;
    }

    const divElement = document.getElementById(id);
    if (divElement) {
      if (this.selectedId == id) {
        this.selectedId = '';
        divElement.style.border = "none";
        divElement.style.boxShadow = 'none';
      } else {
        this.selectedId = id;
        divElement.style.border = "4px solid #ffd758";
        divElement.style.boxShadow = '0px 0px 10px #ffd758';
      }
    }

    this.options.forEach((option: string) => {
      if (option != id) {
        const divElem = document.getElementById(option);
        if (divElem) {
          divElem.style.border = "none";
          divElem.style.boxShadow = 'none';
        }
      }
    })

    if (id == 'generateStepper') {
      this.thirdFormGroup.patchValue({container2: {prompt2: '', model: TextInpaintingModel.SDXL}})
      this.thirdFormGroup.patchValue({container1: {prompt1: ' '}})
    } else if (id == 'uploadStepper') {
      this.thirdFormGroup.patchValue({container1: {prompt1: ''}})
      this.thirdFormGroup.patchValue({container2: {prompt2: ' ', model: TextInpaintingModel.SDXL}})
    }
    this.secondFormGroup.patchValue({image: id == 'generateStepper' ? 'valid' : ''})
    this.secondFormGroup.patchValue({option: this.selectedId});


  }


  onClickModelOption(model: TextInpaintingModel) {
    if (this.resultIsLoading)
      return;

    this.selectedModelId = model;
    this.thirdFormGroup.patchValue({container2: {model: this.selectedModelId}});

  }

  onFileSelected(event: any) {
    if (event.target.files) {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        const imageURL = reader.result as string;
        this.imageService.setImageDataStep3(imageURL);
        this.shouldReinitCanvasStep3 = true;
        this.secondFormGroup.patchValue({image: imageURL});
        this.stepper.next();
      }
      reader.readAsDataURL(file)
    }

  }


  fromStep2goToNextStep() {
    if (this.selectedId == '' && !this.uploadNewPhoto) {
      return
    }

    if (this.selectedId == '' && this.uploadNewPhoto) {
      this.stepper.next();
      return;
    }

    if (this.selectedId == 'uploadStepper') {
      this.fileInputStep2.nativeElement.click();
      return;
    }

    this.stepper.next();

  }

  onStepSelectionChange(event: any) {
    const selectedIndex = event.selectedIndex;
    this.currentStep = selectedIndex;

    if (selectedIndex == 1 && this.imageDataStep3 != undefined && this.selectedId != 'generateStepper') {
      this.shouldKeepStep3 = true;
      this.step2UploadOptionText = 'Upload a new photo';
      this.selectedId = '';
      this.uploadNewPhoto = true;
      const divElement = document.getElementById('uploadStepper')!;
      divElement.style.border = "none";
      this.secondFormGroup.patchValue({option: 'valid'})
      return;
    }

    if (selectedIndex == 1 && this.selectedId == 'generateStepper') {
      this.step2UploadOptionText = 'Upload Photo';
      return;
    }

    if (this.selectedId != 'generateStepper' && selectedIndex == 2 && (this.imageDataStep3 == undefined || this.shouldReinitCanvasStep3)) {
      this.shouldReinitCanvasStep3 = false;

      this.imageDataStep3 = this.imageService.getImageDataStep3();

      const canvasElStep3 = new ElementRef(document.getElementById('canvasElStep3') as HTMLCanvasElement);
      const highlightCanvasStep3 = new ElementRef(document.getElementById('highlightCanvasStep3') as HTMLCanvasElement);

      this.canvasStep3 = canvasElStep3.nativeElement;
      this.ctxStep3 = this.canvasStep3.getContext('2d')!;
      this.hCanvasStep3 = highlightCanvasStep3.nativeElement;
      this.highlightCtxStep3 = this.hCanvasStep3.getContext('2d')!;

      const imgStep3 = new Image();
      imgStep3.onload = () => {
        this.imgStep3 = imgStep3;
        this.canvasStep3.width = 550;
        this.canvasStep3.height = 550;
        this.hCanvasStep3.width = 550;
        this.hCanvasStep3.height = 550;

        this.highlightCtxStep3.fillStyle = 'black';
        this.highlightCtxStep3.fillRect(0, 0, 650, 650);
      };
      imgStep3.src = this.imageDataStep3;
    }
  }

  setIsLoading(value: boolean) {
    this.resultIsLoading = value;
    if (value) {
      this.thirdFormGroup.get('container2.prompt2')!.disable();
      this.thirdFormGroup.get('container1.prompt1')!.disable();
    } else {
      this.thirdFormGroup.get('container2.prompt2')!.enable();
      this.thirdFormGroup.get('container1.prompt1')!.enable();
    }
  }

  onInpainting() {
    if (this.thirdFormGroup.invalid) {
      return;
    }

    this.showChat = false;
    this.setIsLoading(true)

    this.result1 = ''
    this.result2 = ''

    if (this.selectedId == 'generateStepper') {

      const prompt2Value = this.thirdFormGroup.get('container2.prompt2')!.value!;

      let inpaintModel: InpaintingModel = {
        initial_image_prompt: this.imageService.getPromptImageData(),
        initial_image: this.imageData,
        kept_object_mask: this.hCanvas.toDataURL(),
        prompt: prompt2Value,
        strength: +this.strengthValueTextInpainting,
        text_inpainting_model: TextInpaintingModel[this.selectedModelId]
      }

      this.GeneratorService.inpaintWithText(inpaintModel).pipe().subscribe(response => {
        this.setIsLoading(false)
        this.result1 = 'data:image/jpeg;base64,' + response['images'][0];
        this.result2 = 'data:image/jpeg;base64,' + response['images'][1];

        inpaintModel = {
          ...inpaintModel,
          result_image1: this.result1,
          result_image2: this.result2,
          user_id: this.jtw.getUserFromCookie()!.id
        }

        this.InpaintService.save_textInpainting(inpaintModel).pipe().subscribe(response => {

        }, error => {
          this.setIsLoading(false);
        })

      }, error => {
        this.setIsLoading(false);
      })
      this.stepper.next();
      return;
    }

    const prompt1Value = this.thirdFormGroup.get('container1.prompt1')!.value!;

    let inpaintModel: InpaintingModel = {
      initial_image_prompt: this.imageService.getPromptImageData(),
      initial_image: this.imageData,
      kept_object_mask: this.hCanvas.toDataURL(),
      prompt: prompt1Value,
      removed_object_mask: this.hCanvasStep3.toDataURL(),
      source_image: this.imageDataStep3,
      strength: this.strengthValue
    }

    this.GeneratorService.inpaintWithImage(inpaintModel).pipe().subscribe(response => {
      this.setIsLoading(false)
      this.result1 = 'data:image/jpeg;base64,' + response['images'][0];
      this.result2 = 'data:image/jpeg;base64,' + response['images'][1];

      inpaintModel = {
        ...inpaintModel,
        result_image1: this.result1,
        result_image2: this.result2,
        extracted_object: 'data:image/jpeg;base64,' + response['images'][2],
        extracted_background: 'data:image/jpeg;base64,' + response['images'][3],
        user_id: this.jtw.getUserFromCookie()!.id
      }

      this.InpaintService.save_imageInpainting(inpaintModel).pipe().subscribe(response => {

      }, error => {
        this.setIsLoading(false);
      })

    }, error => {
      this.setIsLoading(false);
    })

    this.stepper.next();

  }

  onRestartInpainting() {
    this.router.navigate(['init-image'])
  }

  protected readonly Number = Number;
}
