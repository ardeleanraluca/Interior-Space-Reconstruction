import {Component, EventEmitter, OnChanges, Output, SimpleChanges} from '@angular/core';
import {Router, RouterLink} from "@angular/router";
import {MatFormField, MatHint, MatLabel, MatSuffix} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {MatIcon} from "@angular/material/icon";
import {MatButton} from "@angular/material/button";
import {NgClass, NgIf} from "@angular/common";
import {MatTooltip} from "@angular/material/tooltip";
import {ImageService} from "../../services/image.service";
import {CdkTextareaAutosize} from "@angular/cdk/text-field";
import {MatToolbar} from "@angular/material/toolbar";
import {ChatLabelComponent} from "../chat-label/chat-label.component";
import {ChatAssistantComponent} from "../chat-assistant/chat-assistant.component";
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {GeneratorMessagesService} from "../../services/generatorMessages.service";
import {GeneratorService} from "../../services/Generator.service";
import {GeneratorParametersComponent} from "../generator-parameters/generator-parameters.component";
import {GeneratorParameters} from "../../models/Parameters";
import {GeneratorMessage} from "../../models/GeneratorMessage";
import {DomSanitizer} from "@angular/platform-browser";

@Component({
  selector: 'app-init-image',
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
    CdkTextareaAutosize,
    MatToolbar,
    ChatLabelComponent,
    ChatAssistantComponent,
    ReactiveFormsModule,
    GeneratorParametersComponent,
    FormsModule
  ],
  templateUrl: './init-image.component.html',
  styleUrl: './init-image.component.css'
})
export class InitImageComponent {

  showChat: boolean = false;
  showParameters: boolean = false;
  options: string[] = ['upload', 'generate', 'view'];
  selectedId: string = '';

  prompt: string = '';
  parameters: GeneratorParameters;

  @Output() shouldDisplayChatLabelEvent = new EventEmitter<boolean>();

  constructor(private router: Router,
              private generatorStorage: GeneratorMessagesService,
              private generatorService: GeneratorService,
              private imageService: ImageService,) {
    this.initValues();
  }

  initValues() {
    this.prompt = '';
    this.parameters = {
      negative_prompt: 'unrealistis, low resolution, ugly,painted,unfinished objects, cartoon,Oil painting, drawing,b&w',
      number_of_images: 2,
      strength: 0.8,
      steps: 50,
      seed: ''
    }
  }

  receiveShouldDisplayChat(value: boolean) {
    this.showChat = value;
  }

  receiveShouldDisplayParameters(value: boolean) {
    this.showParameters = value;
  }

  updateReceivedParameter(parameters: GeneratorParameters) {
    this.parameters = parameters;
  }

  onClickParameters() {
    if (this.selectedId != 'generate') {
      return;
    }

    this.showChat = false;
    this.showParameters = !this.showParameters;
  }

  onClickChat() {
    if (this.selectedId != 'generate') {
      return;
    }
    this.showParameters = false;
    this.showChat = !this.showChat;
  }

  onClickGenerateOption(option: string) {
    const divElement = document.getElementById('generate');
    if (option == 'upload' && divElement) {
      this.selectedId = '';
      divElement.style.border = "none";
      divElement.style.boxShadow = 'none';
      return;
    }


    if (divElement) {
      if (this.selectedId == 'generate') {
        this.selectedId = '';
        divElement.style.border = "none";
        divElement.style.boxShadow = 'none';
      } else {
        this.selectedId = 'generate';
        divElement.style.border = "4px solid #ffd758";
        divElement.style.boxShadow = '0px 0px 10px #ffd758';
      }
    }
  }

  navigateToDesigns() {
    this.router.navigate(['/designs'])
  }

  onFileSelected(event: any) {

    if (event.target.files) {
      const file = event.target.files[0];

      // const base64Img = await this.imageService.fromFileToBase64(file);
      // this.imageService.setImageData(file);
      // await this.router.navigate(['/inpainting'], {state: {fromAllowedPage: true}});

      const reader = new FileReader();
      reader.onload = () => {
        const imageURL = reader.result as string;
        this.imageService.setImageData(imageURL);
        this.router.navigate(['/inpainting'], {state: {fromAllowedPage: true}});
      }
      reader.readAsDataURL(file)
    }

  }


  sendMessage(event: any) {
    event.preventDefault();

    if (this.prompt.trim() != '') {

      let message: GeneratorMessage = {
        isGenerator: false,
        prompt: this.prompt,
        negative_prompt: this.parameters.negative_prompt,
        strength: +this.parameters.strength,
        steps: +this.parameters.steps,
        number_of_images: +this.parameters.number_of_images
      }


      if (this.parameters.seed != '')
        message = {
          ...message,
          seed: this.parameters.seed
        }

      this.generatorStorage.addMessage(message)
      this.initValues()

      let generator_response = {
        isGenerator: true,
        images: []
      }
      this.generatorStorage.addMessage(generator_response)

      this.generatorService.generate_images(message).pipe().subscribe(response => {
        const generated_images = response['images'].map((img: string) => 'data:image/jpeg;base64,' + img);
        const messageGenerator = {
          ...message,
          isGenerator: true,
          images: generated_images
        }
        this.generatorStorage.removeLast()
        this.generatorStorage.addMessage(messageGenerator)
      })

      this.selectedId = '';
      this.router.navigate(['/generator'])

    }
  }

  protected readonly event = event;
}
