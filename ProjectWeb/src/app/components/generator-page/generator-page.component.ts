import {Component, ElementRef, OnChanges, OnInit, SimpleChanges, ViewChild} from '@angular/core';
import {NgClass, NgForOf, NgIf} from "@angular/common";
import {MatFormField, MatHint, MatLabel, MatSuffix} from "@angular/material/form-field";
import {MatIcon} from "@angular/material/icon";
import {MatInput} from "@angular/material/input";
import {Router, RouterLink} from "@angular/router";
import {MatButton} from "@angular/material/button";
import {MatTooltip} from "@angular/material/tooltip";
import {ImageService} from "../../services/image.service";
import {ChatLabelComponent} from "../chat-label/chat-label.component";
import {ChatAssistantComponent} from "../chat-assistant/chat-assistant.component";
import {DownloadableImageComponent} from "../downloadable-image/downloadable-image.component";
import {MatDialog} from "@angular/material/dialog";
import {GeneratorMessage} from "../../models/GeneratorMessage";
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {GeneratorService} from "../../services/Generator.service";
import {GeneratorMessagesService} from "../../services/generatorMessages.service";
import {CdkTextareaAutosize} from "@angular/cdk/text-field";
import {GeneratorParametersComponent} from "../generator-parameters/generator-parameters.component";
import {GeneratorParameters} from "../../models/Parameters";
import {DotAnimationComponent} from "../dot-animation/dot-animation.component";

@Component({
  selector: 'app-generator-page',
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
    ChatLabelComponent,
    ChatAssistantComponent,
    DownloadableImageComponent,
    NgForOf,
    ReactiveFormsModule,
    CdkTextareaAutosize,
    GeneratorParametersComponent,
    FormsModule,
    DotAnimationComponent
  ],
  templateUrl: './generator-page.component.html',
  styleUrl: './generator-page.component.css'
})
export class GeneratorPageComponent implements OnInit {
  showParameters: boolean = false;
  showChat: boolean = false;
  image: string = '';
  isLoading: boolean = false;

  prompt: string = '';
  parameters: GeneratorParameters;

  messages: GeneratorMessage[] = []
  @ViewChild('messagesContainer') containerRef: ElementRef;

  constructor(private imageService: ImageService,
              private generatorService: GeneratorService,
              private generatorStorage: GeneratorMessagesService,
              private router: Router) {
  }

  ngOnInit() {
    this.initValues();

    this.generatorStorage.messages$.subscribe(
      messages => {
        this.messages = messages;

        if (this.messages == undefined || this.messages.length == 0)
          return;

        if (!this.messages[this.messages.length - 1].images || this.messages[this.messages.length - 1].images?.length === 0) {
          this.isLoading = true;
        } else {
          this.isLoading = false;
        }
      }
    );

    setTimeout(() => {
      this.containerRef.nativeElement.scrollTop = this.containerRef.nativeElement.scrollHeight;
    }, 1)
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

  onClickChat() {
    this.showParameters = false;
    this.showChat = !this.showChat

  }

  onClickParam() {
    this.showChat = false;
    this.showParameters = !this.showParameters
  }

  receiveShouldDisplayChat(value: boolean) {
    this.showChat = value;
  }

  receiveShouldDisplayParameters(value: boolean) {
    this.showParameters = value;
  }

  startInpaint(image: string, prompt: string) {
    this.imageService.setImageData(image);
    this.imageService.setPromptImageData(prompt);
    this.router.navigate(['/inpainting'], {state: {fromAllowedPage: true}});
  }

  updateReceivedParameter(parameters: GeneratorParameters) {
    this.parameters = parameters;
  }


  populateValues(message: GeneratorMessage) {
    this.prompt = message.prompt!;
    this.parameters = {
      negative_prompt: message.negative_prompt!,
      number_of_images: message.number_of_images!,
      strength: message.strength!,
      steps: message.steps!,
      seed: message.seed || ''
    }
  }

  sendMessage(event: any) {
    event.preventDefault();

    if (this.isLoading) {
      return;
    }

    let message: GeneratorMessage = {
      isGenerator: false,
      prompt: this.prompt,
      negative_prompt: this.parameters.negative_prompt || 'unrealistis, low resolution, ugly,painted,unfinished objects, cartoon,Oil painting, drawing,b&w',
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
    this.prompt = '';
    this.isLoading = true;

    setTimeout(() => {
      this.containerRef.nativeElement.scrollTop = this.containerRef.nativeElement.scrollHeight;
    }, 0)

    let generator_response: GeneratorMessage = {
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

      this.isLoading = false;
      setTimeout(() => {
        this.containerRef.nativeElement.scrollTop = this.containerRef.nativeElement.scrollHeight;
      }, 1)
    })
  }
}
